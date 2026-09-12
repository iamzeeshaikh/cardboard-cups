/**
 * Content-rule audit over every product: unique text, a numbered list, a table
 * and a bullet list in each description, multi-column specifications, ≥ 10
 * FAQs, US spelling, allowed internal links only. Exits 1 on any failure.
 */
import { readFile } from 'node:fs/promises';
import path from 'node:path';
const ROOT = path.resolve(import.meta.dirname, '..');
const products = JSON.parse(await readFile(path.join(ROOT, 'src/data/products.json'), 'utf8'));
const categories = JSON.parse(await readFile(path.join(ROOT, 'src/data/categories.json'), 'utf8'));
const facts = JSON.parse(await readFile(path.join(ROOT, 'src/data/content/products-facts.json'), 'utf8'));
const strip = (h) => h.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
const allowed = new Set([...products.map((p) => p.url), ...categories.map((c) => c.url), '/get-free-quote/', '/shop/', '/blog/',
  '/blog/cardboard-cup-sizes-and-uses/', '/blog/cardboard-cups-with-lids-for-takeaway-service/', '/blog/how-to-order-custom-printed-cups-wholesale/', '/blog/single-wall-and-corrugated-cardboard-cups-compared/', '/blog/what-is-the-cardboard-sleeve-on-a-coffee-cup-called/']);
const fails = [];
const sentences = new Map();
const british = /\b\w*(colour|customis|organis|enquir|catalogue|flavour|centre|optimis|recognis|utilis)\w*\b/i;
for (const p of products) {
  const d = p.description;
  const words = strip(d).split(' ').length;
  const f = (m) => fails.push(`${p.slug}: ${m}`);
  if (!/<ol[\s>]/.test(d)) f('no numbered list');
  if (!/<table[\s>]/.test(d)) f('no table');
  if (!/<ul[\s>]/.test(d)) f('no bullet list');
  if (words < 750) f(`only ${words} words`);
  if ((p.faqs ?? []).length < 10) f(`only ${p.faqs.length} FAQs`);
  if (!p.specifications || p.specifications.headers.length < 3) f('specifications lack multiple columns');
  else for (const r of p.specifications.rows) if (r.length !== p.specifications.headers.length) f('spec row column mismatch');
  if (!facts[p.slug]) f('no facts entry');
  for (const src of [d, ...p.faqs.map((q) => q.answer), ...p.shortDescription]) { const m = src.match(british); if (m) f(`British spelling "${m[0]}"`); }
  for (const href of [...d.matchAll(/href="([^"]+)"/g)].map((m) => m[1])) {
    if (!allowed.has(href)) f(`link to unknown URL ${href}`);
    if (href === p.url) f('links to itself');
  }
  for (const s of strip(d).split(/(?<=[.!?])\s+/)) {
    if (s.split(' ').length < 8) continue;
    const k = s.toLowerCase();
    if (sentences.has(k) && sentences.get(k) !== p.slug) f(`sentence also in ${sentences.get(k)}: "${s.slice(0, 70)}"`);
    sentences.set(k, p.slug);
  }
  for (const r of p.related ?? []) if (!products.some((x) => x.slug === r)) f(`related "${r}" does not exist`);
  if (!categories.some((c) => c.products.includes(p.slug))) f('not listed in any category');
}
for (const c of categories) for (const s of c.products) if (!products.some((p) => p.slug === s)) fails.push(`category ${c.slug} lists missing product ${s}`);
console.log(`${products.length} products checked, ${fails.length} problems`);
for (const x of fails) console.log(' -', x);
process.exit(fails.length ? 1 : 0);
