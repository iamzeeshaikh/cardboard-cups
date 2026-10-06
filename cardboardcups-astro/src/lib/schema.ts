/**
 * JSON-LD builders.
 *
 * Every property here is backed by something a visitor can actually see or by a
 * documented site policy. Ratings: the old WordPress product pages and category
 * archives printed aggregateRating + review. Those are restored verbatim, only
 * on the paths that had them, from src/data/legacy-ratings.json (owner's
 * like-for-like rule, 2026-10-05/07). Paths without an entry get none.
 * The Offer carries the "Starting from $0.50" price shown on every
 * product page, the free-US-shipping promise from the product copy, and the
 * returns terms published on the Terms & Conditions page.
 */
import { SITE_URL, SITE_NAME, CONTACT, PRICE_FROM } from '../data/site';
import legacyRatings from '../data/legacy-ratings.json';

type LegacyRating = { aggregateRating: unknown; review: unknown };
const LEGACY = legacyRatings as unknown as {
  products: Record<string, LegacyRating>;
  listings: Record<string, { items: Record<string, Record<string, unknown>> }>;
};
const LEGACY_RATINGS = LEGACY.products;
const LEGACY_LISTINGS = LEGACY.listings;

const abs = (path: string) => new URL(path, SITE_URL).href;

export type Crumb = { label: string; href?: string };

export function organization() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    logo: {
      '@type': 'ImageObject',
      url: abs('/wp-content/uploads/2026/01/Group-1-e1769074957770.png'),
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: CONTACT.phone,
      email: CONTACT.email,
      contactType: 'sales',
      areaServed: ['US', 'GB', 'CA', 'AU', 'EU'],
      availableLanguage: 'English',
    },
    address: {
      '@type': 'PostalAddress',
      streetAddress: CONTACT.address.street,
      addressLocality: CONTACT.address.locality,
      addressRegion: CONTACT.address.region,
      postalCode: CONTACT.address.postalCode,
      addressCountry: CONTACT.address.countryCode,
    },
  };
}

export function website() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    publisher: { '@id': `${SITE_URL}/#organization` },
    inLanguage: 'en-US',
  };
}

export function breadcrumbs(items: Crumb[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.label,
      ...(item.href ? { item: abs(item.href) } : {}),
    })),
  };
}

/** Only ever called with FAQs that are rendered on the same page. */
export function faqPage(items: { question: string; answer: string }[]) {
  if (!items.length) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.answer.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim(),
      },
    })),
  };
}

type ProductInput = {
  name: string;
  url: string;
  sku: string;
  brand: string;
  description: string;
  images: { src: string }[];
  inStock: boolean;
};

export function product(p: ProductInput) {
  // Restored WordPress-era rating for this exact path, if the old page had one.
  const legacy = LEGACY_RATINGS[new URL(abs(p.url)).pathname];
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    '@id': `${abs(p.url)}#product`,
    name: p.name,
    url: abs(p.url),
    sku: p.sku,
    description: p.description,
    image: p.images.map((i) => abs(i.src)),
    brand: { '@type': 'Brand', name: p.brand },
    offers: {
      '@type': 'Offer',
      url: abs(p.url),
      // The site-wide entry price rendered on every product page.
      price: PRICE_FROM.value,
      priceCurrency: PRICE_FROM.currency,
      priceValidUntil: '2027-08-04',
      itemCondition: 'https://schema.org/NewCondition',
      availability: p.inStock
        ? 'https://schema.org/InStock'
        : 'https://schema.org/OutOfStock',
      seller: { '@id': `${SITE_URL}/#organization` },
      // "Free shipping across the USA" — stated in the product descriptions.
      shippingDetails: {
        '@type': 'OfferShippingDetails',
        shippingRate: {
          '@type': 'MonetaryAmount',
          value: 0,
          currency: PRICE_FROM.currency,
        },
        shippingDestination: {
          '@type': 'DefinedRegion',
          addressCountry: 'US',
        },
      },
      // Terms & Conditions: returns are not accepted once production begins.
      hasMerchantReturnPolicy: {
        '@type': 'MerchantReturnPolicy',
        applicableCountry: 'US',
        returnPolicyCategory: 'https://schema.org/MerchantReturnNotPermitted',
      },
    },
    ...(legacy ? { aggregateRating: legacy.aggregateRating, review: legacy.review } : {}),
  };
}

export function itemList(name: string, items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name,
    numberOfItems: items.length,
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      url: abs(it.url),
    })),
  };
}

/**
 * Generic page node. Content pages carried only a BreadcrumbList, so nothing
 * tied the URL to the site or the business. `type` narrows it where
 * schema.org has a better fit than plain WebPage.
 */
export function webPage(input: {
  path: string;
  name: string;
  description: string;
  type?: 'WebPage' | 'AboutPage' | 'ContactPage';
}) {
  return {
    '@context': 'https://schema.org',
    '@type': input.type ?? 'WebPage',
    '@id': `${abs(input.path)}#webpage`,
    url: abs(input.path),
    name: input.name,
    description: input.description,
    isPartOf: { '@id': `${SITE_URL}/#website` },
    about: { '@id': `${SITE_URL}/#organization` },
    inLanguage: 'en-US',
  };
}

/**
 * Category pages are a listing of products, so the page itself is a
 * CollectionPage whose mainEntity is the ItemList built above. Emitting both
 * lets Google tie the list to the page instead of treating it as a floating
 * list with no owner.
 */
export function collectionPage(input: {
  name: string;
  url: string;
  description: string;
  items: { name: string; url: string }[];
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${abs(input.url)}#collection`,
    name: input.name,
    url: abs(input.url),
    description: input.description,
    isPartOf: { '@id': `${SITE_URL}/#website` },
    mainEntity: {
      '@type': 'ItemList',
      name: input.name,
      numberOfItems: input.items.length,
      itemListElement: input.items.map((it, i) => {
        // Rated Product item the old WordPress archive listed for this product.
        const legacy = LEGACY_LISTINGS[new URL(abs(input.url)).pathname]?.items[new URL(abs(it.url)).pathname];
        return {
          '@type': 'ListItem',
          position: i + 1,
          name: it.name,
          url: abs(it.url),
          ...(legacy ? { item: legacy } : {}),
        };
      }),
    },
  };
}

/**
 * Article schema for the blog. Every field maps to something rendered on the
 * post: headline and description from the frontmatter, image from the hero,
 * date from the published line. The site has no per-author bylines, so the
 * organisation is both author and publisher.
 */
export function blogPosting(post: {
  title: string;
  description: string;
  url: string;
  image: string;
  date: string;
}) {
  const published = `${post.date}T12:00:00Z`;
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${abs(post.url)}#article`,
    headline: post.title,
    description: post.description,
    url: abs(post.url),
    image: abs(post.image),
    datePublished: published,
    dateModified: published,
    inLanguage: 'en-US',
    author: { '@id': `${SITE_URL}/#organization` },
    publisher: { '@id': `${SITE_URL}/#organization` },
    isPartOf: { '@id': `${SITE_URL}/#website` },
    mainEntityOfPage: { '@type': 'WebPage', '@id': abs(post.url) },
  };
}
