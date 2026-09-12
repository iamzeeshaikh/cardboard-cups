/**
 * Sitewide constants recovered from the WordPress export and the live site.
 * Contact details come from the live footer / Terms page — nothing here is invented.
 */

export const SITE_URL = 'https://cardboardcups.com';
export const SITE_NAME = 'Cardboard Cups';

export const CONTACT = {
  phone: '(503) 461-4788',
  phoneHref: 'tel:+15034614788',
  email: 'info@cardboardcups.com',
  address: {
    street: '303 W 137th Street, #5A',
    locality: 'New York',
    region: 'NY',
    postalCode: '10030',
    country: 'United States',
    countryCode: 'US',
  },
  addressLines: ['303 W 137th Street, #5A', 'New York, NY 10030 United States'],
};

/**
 * Social profiles. The WordPress build linked facebook.com / twitter.com /
 * youtube.com roots, which are dead links and would also poison an
 * Organization.sameAs. Left empty until real profile URLs are supplied; the
 * footer renders nothing while this is empty.
 */
export const SOCIAL: { name: string; href: string }[] = [];

/**
 * Utility bar above the header. The old scrolling "New Year Sale 2026 / 75% off"
 * marquee was stale and read as an empty strip most of the time; this is a
 * static strip of the commitments the site already makes on every product page.
 */
export const TOPBAR = {
  items: [
    { label: 'Free delivery across the USA' },
    { label: 'Custom printing from 100 units' },
    { label: 'Quotes answered within 24 hours' },
  ],
  hours: 'Mon–Fri, 9am–6pm ET',
};

export const WHATSAPP_HREF =
  'https://api.whatsapp.com/send/?phone=15034614788&text=Hi+Cardboard+Cups%21+I+need+more+info+about+Cardboard+Cups+https%3A%2F%2Fcardboardcups.com%2F&type=phone_number&app_absent=0';

/**
 * Entry price shown on product pages. It is a site-wide "from" price, not a
 * per-product one, and the single source for both the visible figure and the
 * Product JSON-LD offer so the two can never drift apart.
 * `value`/`currency` are the machine-readable form used by Product JSON-LD;
 * the shipping and returns terms backing the schema offer come from the
 * product copy (free US shipping) and the Terms & Conditions returns section.
 */
export const PRICE_FROM = {
  label: 'Starting from',
  amount: '$0.30',
  value: '0.30',
  currency: 'USD',
};

export const LOGO = {
  src: '/wp-content/uploads/2026/01/Group-1-e1769074957770.png',
  alt: 'Cardboard Cups',
  width: 239,
  height: 106,
};

export type NavItem = {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
};

/** Header menu, matching the WordPress nav_menu order exactly. */
export const NAV: NavItem[] = [
  { label: 'Home', href: '/' },
  {
    label: 'Cup Types',
    href: '/product-category/cup-types/',
    children: [
      { label: 'Cardboard Cups For Hot Drinks', href: '/product/cardboard-cups-for-hot-drinks/' },
      { label: 'Disposable Cardboard Cups', href: '/product/disposable-cardboard-cups/' },
      { label: 'Cardboard Cups For Food', href: '/product/cardboard-cups-for-food/' },
      { label: 'Cardboard Soup Cups', href: '/product/cardboard-soup-cups/' },
      { label: 'Cardboard Milkshake Cups', href: '/product/cardboard-milkshake-cups/' },
      { label: 'Cardboard Coffee Cups', href: '/product/cardboard-coffee-cups/' },
      { label: 'Cardboard Tea Cups', href: '/product/cardboard-tea-cups/' },
      { label: 'Cardboard Coffee Cups With Lids', href: '/product/cardboard-coffee-cups-with-lids/' },
      { label: 'Cardboard Mugs', href: '/product/cardboard-mugs/' },
      { label: 'Corrugated Paper Cups', href: '/product/corrugated-paper-cups/' },
      { label: 'White Cardboard Cups', href: '/product/white-cardboard-cups/' },
      { label: 'Christmas Cardboard Cups', href: '/product/christmas-cardboard-cups/' },
      { label: 'Small Cardboard Cups', href: '/product/small-cardboard-cups/' },
    ],
  },
  {
    label: 'Baking Cups',
    href: '/product-category/baking-cups/',
    children: [
      { label: 'Cardboard Baking Cups', href: '/product/cardboard-baking-cups/' },
      { label: 'Cardboard Cupcake Cups', href: '/product/cardboard-cupcake-cups/' },
      { label: 'Cardboard Muffin Cups', href: '/product/cardboard-muffin-cups/' },
    ],
  },
  {
    label: 'Cup Sleeves',
    href: '/product-category/cup-sleeves/',
    children: [
      { label: 'Cardboard Coffee Sleeves', href: '/product/cardboard-coffee-sleeves/' },
      { label: 'Cardboard Cup Sleeves', href: '/product/cardboard-cup-sleeves/' },
    ],
  },
  { label: 'Blog', href: '/blog/' },
  { label: 'About', href: '/about-us/' },
  { label: 'Contact', href: '/contact-us/' },
];

/** Category cards for the mega menu — one image per category column. */
export const NAV_FEATURE: Record<string, { image: string; alt: string; blurb: string }> = {
  '/product-category/cup-types/': {
    image: '/wp-content/uploads/2025/12/Cardboard-Coffee-Cups.jpg',
    alt: 'Kraft cardboard coffee cup with a black sip lid',
    blurb: 'Hot and cold drink cups, soup and food cups, from 4 oz to 20 oz.',
  },
  '/product-category/baking-cups/': {
    image: '/wp-content/uploads/2025/12/Muffin-Tray-Cupcake-Cups.jpg',
    alt: 'Colorful cardboard baking cups on a tray',
    blurb: 'Oven-safe muffin, cupcake and dessert cups for bakeries.',
  },
  '/product-category/cup-sleeves/': {
    image: '/wp-content/uploads/2025/12/Heat-Protection-Cup-Sleeve.jpg',
    alt: 'Printed kraft cup sleeve on a takeaway coffee cup',
    blurb: 'Corrugated heat sleeves, printed with your brand.',
  },
};

export const FOOTER = {
  tagline:
    'Plain and custom-printed cardboard cups, sleeves and baking cups for cafés, bakeries, caterers and distributors. Made to your specification, quoted within a day.',
  products: [
    { label: 'All Products', href: '/shop/' },
    { label: 'Cup Types', href: '/product-category/cup-types/' },
    { label: 'Cardboard Coffee Cups', href: '/product/cardboard-coffee-cups/' },
    { label: 'Coffee Cups With Lids', href: '/product/cardboard-coffee-cups-with-lids/' },
    { label: 'Corrugated Paper Cups', href: '/product/corrugated-paper-cups/' },
    { label: 'Cup Sleeves', href: '/product-category/cup-sleeves/' },
    { label: 'Baking Cups', href: '/product-category/baking-cups/' },
  ],
  company: [
    { label: 'About Us', href: '/about-us/' },
    { label: 'Blog & Guides', href: '/blog/' },
    { label: 'Get a Free Quote', href: '/get-free-quote/' },
    { label: 'Contact Us', href: '/contact-us/' },
  ],
  legal: [
    { label: 'Terms & Conditions', href: '/terms-conditions/' },
    { label: 'Privacy Policy', href: '/privacy-policy/' },
  ],
  /** The footer image strip, in the order the live footer renders it. */
  gallery: [
    '/wp-content/uploads/2025/12/Sweet-Treat-Baking-Cups.jpg',
    '/wp-content/uploads/2025/12/Paperboard-Baking-Cups.jpg',
    '/wp-content/uploads/2025/12/Muffin-Cup-Packaging.jpg',
    '/wp-content/uploads/2025/12/Cup-Sleeve-Packaging.jpg',
    '/wp-content/uploads/2025/12/Takeaway-Cup-Sleeve.jpg',
    '/wp-content/uploads/2025/12/Corrugated-Coffee-Cups.jpg',
  ],
  paymentImage: '/wp-content/uploads/2026/01/Payment-Methods.png',
  copyright: '© 2026 Cardboard Cups. All rights reserved.',
};

/** Quotation calls to action — this site takes enquiries, it has no checkout. */
export const CTA = {
  quote: { label: 'Get a Free Quote', href: '/get-free-quote/' },
  bulk: { label: 'Request Bulk Pricing', href: '/get-free-quote/' },
  custom: { label: 'Request a Custom Quote', href: '/get-free-quote/' },
};
