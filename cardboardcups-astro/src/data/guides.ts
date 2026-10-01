/**
 * Which buyer's guide belongs on which product and category page.
 *
 * The guides were in the sitemap for weeks and Google had still never fetched
 * them: nothing on the site linked to them except the blog index and one
 * homepage card. Each guide is now linked from the pages it actually helps a
 * buyer decide on — one guide per subject, never a blanket list.
 */
export const GUIDES: { slug: string; products: string[]; categories: string[] }[] = [
  {
    slug: 'what-is-the-cardboard-sleeve-on-a-coffee-cup-called',
    products: ['cardboard-coffee-sleeves', 'cardboard-cup-sleeves', 'cardboard-cups-for-hot-drinks'],
    categories: ['cup-sleeves'],
  },
  {
    slug: 'single-wall-and-corrugated-cardboard-cups-compared',
    products: ['corrugated-paper-cups', 'single-wall-cardboard-cups', 'double-wall-cardboard-cups'],
    categories: ['cup-types'],
  },
  {
    slug: 'how-to-order-custom-printed-cups-wholesale',
    products: ['custom-printed-cardboard-cups', 'kraft-cardboard-cups', 'black-cardboard-cups', 'colored-cardboard-cups', 'christmas-cardboard-cups'],
    categories: ['custom-printed-cups'],
  },
  {
    slug: 'cardboard-cup-sizes-and-uses',
    products: ['4-oz-cardboard-cups', '8-oz-cardboard-cups', '12-oz-cardboard-cups', '16-oz-cardboard-cups', '20-oz-cardboard-cups', 'small-cardboard-cups'],
    categories: ['cup-sizes'],
  },
  {
    slug: 'cardboard-cups-with-lids-for-takeaway-service',
    products: ['cardboard-coffee-cups-with-lids', 'cardboard-cup-lids', 'cardboard-soup-cups', 'cardboard-cup-carriers'],
    categories: ['food-cups'],
  },
  {
    slug: 'cardboard-vs-paper-cups',
    products: ['cardboard-coffee-cups', 'disposable-cardboard-cups', 'eco-friendly-cardboard-cups', 'white-cardboard-cups', 'cardboard-tea-cups'],
    categories: [],
  },
  {
    slug: 'are-cardboard-cups-recyclable-or-compostable',
    products: ['eco-friendly-cardboard-cups', 'kraft-cardboard-cups', 'cardboard-cold-drink-cups'],
    categories: [],
  },
  {
    slug: 'are-paper-cups-lined-with-plastic',
    products: ['cardboard-cups-for-hot-drinks', 'cardboard-hot-chocolate-cups', 'cardboard-cups-for-food'],
    categories: [],
  },
  {
    slug: 'can-cardboard-cups-go-in-the-microwave',
    products: ['cardboard-mugs', 'cardboard-cups-with-handles', 'cardboard-baking-cups', 'cardboard-snack-cups'],
    categories: ['baking-cups'],
  },
  {
    slug: 'how-cardboard-cups-are-made-and-printed',
    products: ['white-cardboard-cups', 'colored-cardboard-cups', 'single-wall-cardboard-cups'],
    categories: ['custom-printed-cups'],
  },
  {
    slug: 'how-many-cups-in-a-sleeve-and-case',
    products: ['disposable-cardboard-cups', '12-oz-cardboard-cups', '16-oz-cardboard-cups', 'cardboard-cup-sleeves'],
    categories: ['cup-sizes'],
  },
];

export const guidesForProduct = (slug: string) => GUIDES.filter((g) => g.products.includes(slug)).map((g) => g.slug);
export const guidesForCategory = (slug: string) => GUIDES.filter((g) => g.categories.includes(slug)).map((g) => g.slug);
