/**
 * Inquiry endpoint. Runs on the server only — SMTP credentials are read from
 * the environment and never reach the browser bundle.
 *
 * Protections: honeypot, per-IP rate limit, strict field validation,
 * allow-listed upload types with a magic-byte check, sanitised filenames,
 * and header-injection-safe mail composition.
 */
import type { APIRoute } from 'astro';
import nodemailer from 'nodemailer';

const LEAD_RECIPIENTS = ['shanimazhar82@gmail.com', 'dev@zeecustomboxes.com'] as const;

/* The lead-intake script files a message under this site only when the message
   itself names the site: a full "Submitted from: https://…" URL or the domain in
   the subject. A bare path such as "/product/x/" names no site at all and
   leaves the lead depending on the sender address alone. */
const SITE_ORIGIN = 'https://cardboardcups.com';
const SITE_HOST = 'cardboardcups.com';

export const prerender = false;

const MAX_UPLOAD = 8 * 1024 * 1024;
const RATE_LIMIT = { windowMs: 10 * 60 * 1000, max: 5 };

/** Extension -> allowed MIME types. Anything executable is absent by design. */
const ALLOWED_UPLOADS: Record<string, string[]> = {
  pdf: ['application/pdf'],
  png: ['image/png'],
  jpg: ['image/jpeg'],
  jpeg: ['image/jpeg'],
  webp: ['image/webp'],
  svg: ['image/svg+xml'],
  ai: ['application/pdf', 'application/postscript', 'application/illustrator'],
  eps: ['application/postscript', 'image/x-eps'],
};

/** Leading bytes we insist on, so a renamed .exe cannot pose as a PDF. */
const MAGIC: Record<string, number[][]> = {
  pdf: [[0x25, 0x50, 0x44, 0x46]],
  png: [[0x89, 0x50, 0x4e, 0x47]],
  jpg: [[0xff, 0xd8, 0xff]],
  jpeg: [[0xff, 0xd8, 0xff]],
  webp: [[0x52, 0x49, 0x46, 0x46]],
  ai: [[0x25, 0x50, 0x44, 0x46], [0x25, 0x21, 0x50, 0x53]],
  eps: [[0x25, 0x21, 0x50, 0x53], [0xc5, 0xd0, 0xd3, 0xc6]],
};

const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_LIMIT.windowMs);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) {
    for (const [key, times] of hits) {
      if (!times.some((t) => now - t < RATE_LIMIT.windowMs)) hits.delete(key);
    }
  }
  return recent.length > RATE_LIMIT.max;
}

/** Drop control characters; keep tabs/newlines and every printable character. */
const clean = (v: unknown, max: number) =>
  typeof v === 'string' ? v.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '').trim().slice(0, max) : '';

/** Strip CR/LF so a submitted value can never inject a mail header. */
const headerSafe = (v: string) => v.replace(/[\r\n]+/g, ' ').trim();

const escapeHtml = (v: string) =>
  v.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

function sanitiseFilename(name: string) {
  const base = name.split(/[\\/]/).pop() ?? 'upload';
  const ext = base.includes('.') ? base.split('.').pop()!.toLowerCase() : '';
  const stem = base.slice(0, base.length - (ext ? ext.length + 1 : 0));
  const safeStem = stem.replace(/[^a-zA-Z0-9._-]+/g, '-').replace(/^[.-]+/, '').slice(0, 80) || 'artwork';
  return { filename: ext ? `${safeStem}.${ext}` : safeStem, ext };
}

function startsWithAny(bytes: Uint8Array, patterns: number[][]) {
  return patterns.some((p) => p.every((b, i) => bytes[i] === b));
}

function env(key: string) {
  return process.env[key] ?? (import.meta.env as Record<string, string | undefined>)[key];
}

/** Only ever redirect to our own paths — never to a value a visitor controls. */
function safePath(value: string | undefined) {
  return value && /^\/[A-Za-z0-9\-._~/]*$/.test(value) && !value.startsWith('//')
    ? value
    : '/get-free-quote/';
}

type ReplyOpts = { back?: string; product?: string };

function reply(request: Request, ok: boolean, message: string, status: number, opts: ReplyOpts = {}) {
  const wantsJson = (request.headers.get('accept') ?? '').includes('application/json');
  const redirectTo = ok
    ? `/thank-you/${opts.product ? `?product=${encodeURIComponent(opts.product)}` : ''}`
    : `${safePath(opts.back)}?error=1`;

  if (wantsJson) {
    // `redirect` tells the client script where to send the visitor next.
    return new Response(JSON.stringify({ ok, message, redirect: ok ? redirectTo : undefined }), {
      status,
      headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
    });
  }
  return new Response(null, {
    status: 303,
    headers: { Location: redirectTo, 'cache-control': 'no-store' },
  });
}

export const POST: APIRoute = async ({ request, clientAddress }) => {
  const ip = request.headers.get('cf-connecting-ip') ?? request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? clientAddress ?? 'unknown';

  if (rateLimited(ip)) {
    return reply(request, false, 'Too many inquiries from this connection. Please try again shortly.', 429);
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return reply(request, false, 'That submission could not be read. Please try again.', 400);
  }

  // Honeypot — a filled hidden field suggests a bot. The lead is still
  // delivered, labelled "[Possible spam]", so a real enquiry is never lost.
  const spamReason = clean(form.get('company_url'), 200) ? 'honeypot filled' : '';
  if (spamReason) console.warn(`[quote] possible spam: ${spamReason}`);

  const back = safePath(clean(form.get('source'), 200));

  const name = clean(form.get('name'), 120);
  const email = clean(form.get('email'), 180);
  const phone = clean(form.get('phone'), 40);
  const productName = clean(form.get('product'), 160);
  const message = clean(form.get('message'), 4000);
  const source = clean(form.get('source'), 200);

  const errors: string[] = [];
  if (name.length < 2) errors.push('a name');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) errors.push('a valid email address');
  if (message.length < 10) errors.push('a message of at least 10 characters');
  if (errors.length) {
    return reply(request, false, `Please provide ${errors.join(', ')}.`, 400, { back });
  }

  const attachments: { filename: string; content: Buffer; contentType: string }[] = [];
  const upload = form.get('artwork');
  if (upload instanceof File && upload.size > 0) {
    if (upload.size > MAX_UPLOAD) {
      return reply(request, false, 'That artwork file is larger than 8 MB.', 413, { back });
    }
    const { filename, ext } = sanitiseFilename(upload.name);
    const allowedTypes = ALLOWED_UPLOADS[ext];
    if (!allowedTypes) {
      return reply(request, false, 'That file type is not accepted. Use PDF, PNG, JPG, WebP, AI, EPS or SVG.', 415, { back });
    }
    const buf = Buffer.from(await upload.arrayBuffer());
    const declared = (upload.type || '').toLowerCase();
    if (declared && !allowedTypes.includes(declared)) {
      return reply(request, false, 'That file did not match its type. Please re-export and try again.', 415, { back });
    }
    if (MAGIC[ext] && !startsWithAny(buf, MAGIC[ext])) {
      return reply(request, false, 'That file did not match its type. Please re-export and try again.', 415, { back });
    }
    if (ext === 'svg' && /<script|javascript:|on\w+\s*=/i.test(buf.toString('utf8', 0, 8192))) {
      return reply(request, false, 'That SVG contains scripting and was not accepted.', 415, { back });
    }
    attachments.push({ filename, content: buf, contentType: allowedTypes[0] });
  }

  const host = env('SMTP_HOST');
  const port = Number(env('SMTP_PORT') ?? 587);
  const user = env('SMTP_USER');
  const pass = env('SMTP_PASS');
  const fromEmail = env('SMTP_FROM_EMAIL') || user;
  const fromName = env('SMTP_FROM_NAME') ?? 'Cardboard Cups Website';

  // Never tell a visitor "sent" when nothing was sent: they would wait for a
  // reply that cannot come. The payload is logged so the lead can be recovered.
  const failMessage =
    'Sorry, your inquiry could not be sent just now. Please email info@cardboardcups.com and we will reply the same day.';
  if (!host || !user || !pass || !fromEmail) {
    console.error('[quote] SMTP environment is incomplete — inquiry NOT delivered', {
      name, email, phone, productName, source, message,
    });
    return reply(request, false, failMessage, 503, { back });
  }

  const rows: [string, string][] = [
    ['Name', name],
    ['Email', email],
    ['Phone', phone || '—'],
    ['Product', productName || '—'],
    ['Submitted from', `${SITE_ORIGIN}${source || '/'}`],
    ...(spamReason ? ([['Spam check', spamReason]] as [string, string][]) : []),
  ];

  try {
    const transport = nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: { user, pass },
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 15_000,
    });
    await transport.sendMail({
      from: { name: headerSafe(fromName), address: fromEmail },
      to: [...LEAD_RECIPIENTS],
      replyTo: { name: headerSafe(name), address: email },
      subject: headerSafe(
        (spamReason ? '[Possible spam] ' : '') +
        (productName ? `Quote request — ${productName} — ${SITE_HOST}` : `Website inquiry from ${name} — ${SITE_HOST}`),
      ),
      text: [...rows.map(([k, v]) => `${k}: ${v}`), '', 'Message:', message].join('\n'),
      html: [
        '<table cellpadding="6" style="font-family:system-ui,sans-serif;font-size:14px">',
        ...rows.map(([k, v]) => `<tr><th align="left">${escapeHtml(k)}</th><td>${escapeHtml(v)}</td></tr>`),
        `<tr><th align="left" valign="top">Message</th><td>${escapeHtml(message).replace(/\n/g, '<br>')}</td></tr>`,
        '</table>',
      ].join(''),
      attachments,
    });
  } catch (err) {
    // The payload is logged in full so a failed inquiry can be recovered from
    // the runtime logs, and the visitor is told to email instead.
    console.error('[quote] send failed — inquiry NOT delivered:', err instanceof Error ? err.message : String(err), {
      name, email, phone, productName, source, message,
    });
    return reply(request, false, failMessage, 503, { back });
  }

  console.log(`[quote] delivered${spamReason ? ' (possible spam)' : ''}`);

  return reply(request, true, 'Thank you — your inquiry has been sent. We reply within one business day.', 200, { product: productName });
};

export const GET: APIRoute = () =>
  new Response('Method Not Allowed', { status: 405, headers: { Allow: 'POST' } });
