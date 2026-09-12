/**
 * 410 Gone for the Japanese spam URLs (/detail/<id>) the hacked WordPress site
 * once served. Search Console still shows hundreds of them; a 404 is treated as
 * "maybe temporary" and re-crawled for months, a 410 drops them fastest.
 * Astro's own catch-all route, so it needs no platform rewrite.
 */
import type { APIRoute } from 'astro';

export const prerender = false;

const body =
  '<!doctype html><html lang="en"><head><meta charset="utf-8"><title>410 Gone</title><meta name="robots" content="noindex"></head>' +
  '<body><h1>410 Gone</h1><p>This page was removed permanently. <a href="/">Cardboard Cups home</a></p></body></html>';

const gone = () =>
  new Response(body, {
    status: 410,
    headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=86400' },
  });

export const GET: APIRoute = gone;
export const HEAD: APIRoute = gone;
