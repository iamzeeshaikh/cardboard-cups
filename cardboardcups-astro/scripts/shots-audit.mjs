import { chromium } from 'playwright';
const pages = { home:'/', product:'/product/cardboard-coffee-cups/', cat:'/product-category/cup-types/', shop:'/shop/', blog:'/blog/', post:'/blog/cardboard-cup-sizes-and-uses/', contact:'/contact-us/', quote:'/get-free-quote/', about:'/about-us/' };
const out = process.argv[2];
const b = await chromium.launch();
for (const [vp, w, h] of [['desktop', 1440, 900], ['mobile', 390, 844]]) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, colorScheme: 'light' });
  const p = await ctx.newPage();
  for (const [n, u] of Object.entries(pages)) {
    await p.goto('http://127.0.0.1:4401' + u, { waitUntil: 'load' });
    await p.evaluate(() => document.querySelectorAll('.reveal').forEach(e => e.classList.add('is-in')));
    await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 60)); } window.scrollTo(0, 0); });
    await p.evaluate(() => { document.querySelectorAll('img[loading="lazy"]').forEach(i => { i.loading = 'eager'; }); });
    await Promise.race([p.evaluate(() => Promise.all([...document.images].filter(i => !i.complete).map(i => new Promise(r => { i.onload = i.onerror = r; })))), new Promise(r => setTimeout(r, 4000))]);
    await p.waitForTimeout(300);
    const sw = await p.evaluate(() => document.documentElement.scrollWidth);
    if (sw > w) console.log('OVERFLOW', vp, n, sw);
    await p.screenshot({ path: `${out}/${n}-${vp}.png`, fullPage: true });
  }
  await ctx.close();
}
await b.close();
