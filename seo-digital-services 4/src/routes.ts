import { ActiveTab, CityTab } from './types';
import { CITY_SLUGS, cityPath } from './data/cities';

/** City tab id -> URL, e.g. city-dana-point -> /dana-point-seo */
export const CITY_TAB_PATHS = Object.fromEntries(
  CITY_SLUGS.map((slug) => [`city-${slug}`, cityPath(slug)]),
) as Record<CityTab, string>;

export const isCityTab = (tab: string): tab is CityTab =>
  tab.startsWith('city-') && tab in CITY_TAB_PATHS;

export const cityTab = (slug: (typeof CITY_SLUGS)[number]): CityTab => `city-${slug}`;

/**
 * Single source of truth for the tab <-> URL mapping.
 *
 * Lives in its own module so that App, Header and Footer can all share it
 * without circular imports. Anything that renders a nav link should build its
 * href from TAB_PATHS so the crawlable URL and the SPA transition can never
 * drift apart.
 */
export const TAB_PATHS: Record<ActiveTab, string> = {
  'preview': '/',
  'what-is-seo': '/what-is-seo',
  'services': '/services',
  'pricing': '/pricing',
  'seo-tools': '/seo-tools',
  'local-seo': '/local-seo-services',
  'link-building': '/link-building-services',
  'lead-generation': '/lead-generation-services',
  'contact': '/contact',
  'faq': '/faq',
  'privacy': '/privacy-policy',
  'terms': '/terms',
  'thank-you': '/thank-you',
  ...CITY_TAB_PATHS,
};

export const PATH_TABS: Record<string, ActiveTab> = {
  '/': 'preview',
  '/what-is-seo': 'what-is-seo',
  '/services': 'services',
  '/pricing': 'pricing',
  '/seo-tools': 'seo-tools',
  '/local-seo-services': 'local-seo',
  '/link-building-services': 'link-building',
  '/lead-generation-services': 'lead-generation',
  '/contact': 'contact',
  '/faq': 'faq',
  '/privacy-policy': 'privacy',
  '/terms': 'terms',
  '/thank-you': 'thank-you',
  ...Object.fromEntries(
    Object.entries(CITY_TAB_PATHS).map(([tab, path]) => [path, tab as ActiveTab]),
  ),
};

export const SITE_ORIGIN = 'https://www.pgblueprint.com';
