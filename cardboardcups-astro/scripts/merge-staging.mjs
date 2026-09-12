/**
 * Folds src/data/content/staging/<slug>.json (one-off content drops; the folder is not kept in git)
 * into products.json + products-facts.json, and categories-content-new.json
 * into categories-content.json. Idempotent: existing slugs are replaced.
 * Usage: node scripts/merge-staging.mjs ../../new_product_images.json
 */
import { readFile, writeFile, readdir } from 'node:fs/promises';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const imagesPath = path.resolve(process.argv[2]);
const images = JSON.parse(await readFile(imagesPath, 'utf8'));
const products = JSON.parse(await readFile(path.join(ROOT, 'src/data/products.json'), 'utf8'));
const facts = JSON.parse(await readFile(path.join(ROOT, 'src/data/content/products-facts.json'), 'utf8'));
const stagingDir = path.join(ROOT, 'src/data/content/staging');
const PREFIX = { 'cup-types': 'CT', 'cup-sizes': 'SZ', 'food-cups': 'FD', 'custom-printed-cups': 'PR', 'cup-sleeves': 'AC', 'baking-cups': 'BK' };

const files = (await readdir(stagingDir)).filter((f) => f.endsWith('.json')).sort();
let added = 0;
for (const f of files) {
  const s = JSON.parse(await readFile(path.join(stagingDir, f), 'utf8'));
  const slug = s.slug;
  const imgs = images[slug] ?? [];
  if (!imgs.length) throw new Error(`no images for ${slug}`);
  const alts = s.imageAlts ?? [];
  const existing = products.find((p) => p.slug === slug);
  const sameCat = products.filter((p) => p.category === s.category && p.slug !== slug);
  const sku = existing?.sku ?? `CC-${PREFIX[s.category] ?? 'XX'}-${String(sameCat.length + 1).padStart(3, '0')}`;
  const record = {
    name: s.name, slug, url: `/product/${slug}/`, sku, brand: 'Cardboard Cups', category: s.category, inStock: true,
    shortDescription: s.shortDescription, description: s.description, specifications: s.specifications, faqs: s.faqs,
    images: imgs.map((src, i) => ({ src, alt: alts[i] ?? s.name, title: alts[i] ?? s.name, available: true })),
    seo: { title: s.seo.title, description: s.seo.description, ogImage: imgs[0], focusKeyword: s.seo.focusKeyword },
    related: s.related,
  };
  if (existing) Object.assign(existing, record); else { products.push(record); added++; }
  facts[slug] = { answer: s.facts.answer, facts: s.facts.facts, highlights: s.facts.highlights, metaTitle: s.facts.metaTitle ?? s.seo.title, metaDescription: s.facts.metaDescription ?? s.seo.description };
}
// Description rewrites for existing products: only shortDescription + description change.
const rewriteDir = path.join(ROOT, 'src/data/content/staging-rewrite');
let rewritten = 0;
try {
  for (const f of (await readdir(rewriteDir)).filter((x) => x.endsWith('.json'))) {
    const r = JSON.parse(await readFile(path.join(rewriteDir, f), 'utf8'));
    const target = products.find((p) => p.slug === r.slug);
    if (!target) throw new Error(`rewrite for unknown product ${r.slug}`);
    target.shortDescription = r.shortDescription;
    target.description = r.description;
    rewritten++;
  }
} catch (e) { if (e.code !== 'ENOENT') throw e; }
console.log(`applied ${rewritten} description rewrites`);
await writeFile(path.join(ROOT, 'src/data/products.json'), JSON.stringify(products, null, 2) + '\n');
await writeFile(path.join(ROOT, 'src/data/content/products-facts.json'), JSON.stringify(facts, null, 2) + '\n');

const catNewPath = path.join(ROOT, 'src/data/content/categories-content-new.json');
try {
  const catNew = JSON.parse(await readFile(catNewPath, 'utf8'));
  const catPath = path.join(ROOT, 'src/data/content/categories-content.json');
  const cat = JSON.parse(await readFile(catPath, 'utf8'));
  Object.assign(cat, catNew);
  await writeFile(catPath, JSON.stringify(cat, null, 2) + '\n');
  console.log('categories merged:', Object.keys(catNew).join(', '));
} catch (e) { console.log('no categories-content-new.json yet'); }
console.log(`merged ${files.length} staged products (${added} new); products.json now has ${products.length}`);
