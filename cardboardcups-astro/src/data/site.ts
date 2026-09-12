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

/** Header menu. The logo links home, so "Home" is not repeated here. */
export const NAV: NavItem[] = [
  {
    label: 'Cup Types',
    href: '/product-category/cup-types/',
    children: [
      { label: 'Cardboard Coffee Cups', href: '/product/cardboard-coffee-cups/' },
      { label: 'Coffee Cups With Lids', href: '/product/cardboard-coffee-cups-with-lids/' },
      { label: 'Cardboard Cups For Hot Drinks', href: '/product/cardboard-cups-for-hot-drinks/' },
      { label: 'Double Wall Cardboard Cups', href: '/product/double-wall-cardboard-cups/' },
      { label: 'Single Wall Cardboard Cups', href: '/product/single-wall-cardboard-cups/' },
      { label: 'Corrugated Paper Cups', href: '/product/corrugated-paper-cups/' },
      { label: 'Cardboard Tea Cups', href: '/product/cardboard-tea-cups/' },
      { label: 'Cardboard Hot Chocolate Cups', href: '/product/cardboard-hot-chocolate-cups/' },
      { label: 'Cardboard Cold Drink Cups', href: '/product/cardboard-cold-drink-cups/' },
      { label: 'Cardboard Milkshake Cups', href: '/product/cardboard-milkshake-cups/' },
      { label: 'Disposable Cardboard Cups', href: '/product/disposable-cardboard-cups/' },
      { label: 'Small Cardboard Cups', href: '/product/small-cardboard-cups/' },
      { label: 'Cardboard Mugs', href: '/product/cardboard-mugs/' },
      { label: 'Cardboard Cups With Handles', href: '/product/cardboard-cups-with-handles/' },
      { label: 'White Cardboard Cups', href: '/product/white-cardboard-cups/' },
      { label: 'Eco-Friendly Cardboard Cups', href: '/product/eco-friendly-cardboard-cups/' },
      { label: 'Cardboard Cups For Food', href: '/product/cardboard-cups-for-food/' },
      { label: 'Cardboard Soup Cups', href: '/product/cardboard-soup-cups/' },
      { label: 'Christmas Cardboard Cups', href: '/product/christmas-cardboard-cups/' },
    ],
  },
  {
    label: 'Cup Sizes',
    href: '/product-category/cup-sizes/',
    children: [
      { label: '4 oz Cardboard Cups', href: '/product/4-oz-cardboard-cups/' },
      { label: '8 oz Cardboard Cups', href: '/product/8-oz-cardboard-cups/' },
      { label: '12 oz Cardboard Cups', href: '/product/12-oz-cardboard-cups/' },
      { label: '16 oz Cardboard Cups', href: '/product/16-oz-cardboard-cups/' },
      { label: '20 oz Cardboard Cups', href: '/product/20-oz-cardboard-cups/' },
    ],
  },
  {
    label: 'Printed Cups',
    href: '/product-category/custom-printed-cups/',
    children: [
      { label: 'Custom Printed Cardboard Cups', href: '/product/custom-printed-cardboard-cups/' },
      { label: 'Kraft Cardboard Cups', href: '/product/kraft-cardboard-cups/' },
      { label: 'Black Cardboard Cups', href: '/product/black-cardboard-cups/' },
      { label: 'Colored Cardboard Cups', href: '/product/colored-cardboard-cups/' },
    ],
  },
  {
    label: 'Food Cups',
    href: '/product-category/food-cups/',
    children: [
      { label: 'Cardboard Ice Cream Cups', href: '/product/cardboard-ice-cream-cups/' },
      { label: 'Ice Cream Cups With Lids', href: '/product/cardboard-ice-cream-cups-with-lids/' },
      { label: 'Cardboard Portion Cups', href: '/product/cardboard-portion-cups/' },
      { label: 'Cardboard Sauce Cups', href: '/product/cardboard-sauce-cups/' },
      { label: 'Cardboard Dessert Cups', href: '/product/cardboard-dessert-cups/' },
      { label: 'Cardboard Snack Cups', href: '/product/cardboard-snack-cups/' },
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
    label: 'Sleeves & Lids',
    href: '/product-category/cup-sleeves/',
    children: [
      { label: 'Cardboard Coffee Sleeves', href: '/product/cardboard-coffee-sleeves/' },
      { label: 'Cardboard Cup Sleeves', href: '/product/cardboard-cup-sleeves/' },
      { label: 'Cardboard Cup Lids', href: '/product/cardboard-cup-lids/' },
      { label: 'Cardboard Cup Carriers', href: '/product/cardboard-cup-carriers/' },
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
    blurb: 'Heat sleeves, sip lids and 2- or 4-cup carriers, quoted with your cups.',
  },
  '/product-category/cup-sizes/': {
    image: '/wp-content/uploads/2026/09/16-oz-cardboard-cups.jpg',
    alt: 'Cardboard cups lined up from small to large',
    blurb: 'Five standard capacities from 4 oz espresso to 20 oz cold drinks.',
  },
  '/product-category/custom-printed-cups/': {
    image: '/wp-content/uploads/2026/09/custom-printed-cardboard-cups.jpg',
    alt: 'Custom printed cardboard cups with brand artwork',
    blurb: 'Your logo or full-color artwork on white, kraft, black or colored board.',
  },
  '/product-category/food-cups/': {
    image: '/wp-content/uploads/2026/09/cardboard-snack-cups.jpg',
    alt: 'Kraft cardboard snack cups filled with fries and fruit',
    blurb: 'Ice cream, portion, sauce, dessert and snack cups on food-grade board.',
  },
};

export const FOOTER = {
  tagline:
    'Plain and custom-printed cardboard cups, sleeves and baking cups for cafés, bakeries, caterers and distributors. Made to your specification, quoted within a day.',
  products: [
    { label: 'All Products', href: '/shop/' },
    { label: 'Cup Types', href: '/product-category/cup-types/' },
    { label: 'Cup Sizes', href: '/product-category/cup-sizes/' },
    { label: 'Custom Printed Cups', href: '/product-category/custom-printed-cups/' },
    { label: 'Food Cups', href: '/product-category/food-cups/' },
    { label: 'Baking Cups', href: '/product-category/baking-cups/' },
    { label: 'Sleeves, Lids & Carriers', href: '/product-category/cup-sleeves/' },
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
