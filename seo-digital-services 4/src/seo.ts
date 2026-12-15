import { ActiveTab } from './types';
import { TAB_PATHS, SITE_ORIGIN } from './routes';
import { CITY_LIST } from './data/cities';

const CITY_TITLES = Object.fromEntries(CITY_LIST.map((c) => [`city-${c.slug}`, c.title]));
const CITY_DESCRIPTIONS = Object.fromEntries(CITY_LIST.map((c) => [`city-${c.slug}`, c.description]));

/**
 * Single source of truth for per-page SEO metadata.
 *
 * Used in two places:
 *  1. scripts/prerender.mjs writes these into the static HTML of every route at
 *     build time, so crawlers that do not run JavaScript still see unique
 *     titles, descriptions and canonicals.
 *  2. App.tsx re-applies them on client-side tab changes, so the head stays
 *     correct during SPA navigation.
 *
 * Keyword targets (US monthly searches, DataForSEO, Dec 2026) are noted per
 * page. Titles stay under ~60 characters, descriptions under ~160.
 */
export const PAGE_TITLES: Record<ActiveTab, string> = {
  // seo company orange county / orange county seo company / seo agency near me
  'preview': 'Orange County SEO Company & Web Design | PGBlueprint',
  // what is seo (27.1K)
  'what-is-seo': 'What Is SEO? How It Works for Local Business | PGBlueprint',
  // seo services (40.5K), seo services for small business
  'services': 'SEO Services for Small Business | Orange County | PGBlueprint',
  // seo pricing (2.4K), how much does seo cost
  'pricing': 'SEO Pricing & Packages: How Much SEO Costs | PGBlueprint',
  'seo-tools': 'SEO Tips, Tools & Best Practices | PGBlueprint',
  // local seo services (9.9K), google business profile optimization (6.6K)
  'local-seo': 'Local SEO Services & Google Business Profile | PGBlueprint',
  'link-building': 'Link Building Services & Quality Backlinks | PGBlueprint',
  'lead-generation': 'SEO Lead Generation for Local Businesses | PGBlueprint',
  // seo consultant
  'contact': 'Contact an Orange County SEO Consultant | PGBlueprint',
  'faq': 'SEO & Web Design FAQ | Orange County, CA | PGBlueprint',
  'privacy': 'Privacy Policy | PGBlueprint',
  'terms': 'Terms of Service | PGBlueprint',
  'thank-you': 'Thank You | PGBlueprint',
  // City pages: "seo company {city}", "{city} seo services", "web design {city}"
  ...(CITY_TITLES as Record<`city-${string}`, string>),
} as Record<ActiveTab, string>;

export const PAGE_DESCRIPTIONS: Record<ActiveTab, string> = {
  'preview': 'PGBlueprint is an SEO company and web design agency in Orange County, CA. Local SEO, Google Business Profile and websites that bring calls. (949) 878-1316.',
  'what-is-seo': 'What is SEO? A plain-English guide to search engine optimization: how Google ranks local businesses, what local SEO is, and why rankings keep paying off.',
  'services': 'SEO services for small businesses in Orange County: local SEO, Google Business Profile optimization, technical SEO, AI search visibility and website design.',
  'pricing': 'How much does SEO cost? Starter $997/mo + $1,000 setup, Growth $1,497/mo + $1,500 setup, or a custom plan. 6-month minimum. See what each package includes.',
  'seo-tools': 'Practical SEO tips, tools and best practices for local businesses: technical checks, Google Business Profile, content and AI search visibility.',
  'local-seo': 'Local SEO services that put your business in the Google Map Pack: Google Business Profile optimization, map-rank tracking, city pages and review replies.',
  'link-building': 'White-hat link building services: editorial backlinks, competitor gap analysis and transparent reporting, built to help a local business rank on page 1.',
  'lead-generation': 'SEO lead generation for local businesses: rankings that bring exclusive, trackable calls and form leads, with GA4 call and form tracking on every page.',
  'contact': 'Talk to an Orange County SEO consultant. Call PGBlueprint at (949) 878-1316, open 24/7, or request a free search visibility audit for your business.',
  'faq': 'Answers on SEO, local SEO, web design, pricing, contracts and payment from PGBlueprint, an SEO company based in Orange County, California.',
  'privacy': 'How PGBlueprint collects, uses and protects information submitted through pgblueprint.com, including contact forms, analytics and cookies.',
  'terms': 'Terms of service for pgblueprint.com and PGBlueprint SEO and web design services: packages, setup fees, minimum term, payment and use of the site.',
  'thank-you': 'Thanks for reaching out to PGBlueprint. We will be in touch shortly. Call (949) 878-1316 any time if it is urgent.',
  ...(CITY_DESCRIPTIONS as Record<`city-${string}`, string>),
} as Record<ActiveTab, string>;

/** Routes that are rendered but kept out of search and the sitemap. */
export const NOINDEX_TABS: ActiveTab[] = ['thank-you'];

/** Every route that gets its own prerendered HTML file. */
export const PRERENDER_ROUTES = (Object.keys(TAB_PATHS) as ActiveTab[]).map((tab) => ({
  tab,
  path: TAB_PATHS[tab],
  title: PAGE_TITLES[tab],
  description: PAGE_DESCRIPTIONS[tab],
  canonical: SITE_ORIGIN + TAB_PATHS[tab],
  noindex: NOINDEX_TABS.includes(tab),
}));
