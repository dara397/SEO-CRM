import { PackagePlan } from '../types';

/**
 * Package contents.
 *
 * Starter lists only work PGBlueprint has already delivered for a live client
 * (a local service business in Orange County): the page count, the daily check,
 * the tracking and the launch checklist below are all in production there.
 * Keep it that way: if something on this list stops being true, take it off.
 *
 * Growth = everything in Starter plus the content and authority work.
 */
export const PACKAGE_PLANS: PackagePlan[] = [
  {
    id: 'starter',
    name: 'Starter',
    price: 997,
    setupFee: 1000,
    tagline: 'Local SEO for one location: built, tracked and checked every day.',
    pages: 'Up to 22',
    auditFrequency: 'Daily',
    includes: [
      'Website built or rebuilt to our 20-point launch standard',
      'Homepage, city pages and service pages, each with its own title, description and FAQ',
      'Daily site and ranking check, with a fix list every morning',
      'Google Business Profile management and review replies',
      'Google Maps rank scans across your service area',
      'AI search visibility checks (ChatGPT, Gemini, AI Overviews) plus an llms.txt file',
      'Schema markup, XML sitemap and robots.txt',
      'Google Search Console, Bing Webmaster Tools and IndexNow set up',
      'GA4 analytics with call-button and form-lead tracking',
      'Fast mobile pages: compressed images and a sticky call button',
    ],
    reporting: 'Live results dashboard + monthly strategy call',
  },
  {
    id: 'growth',
    name: 'Growth',
    price: 1497,
    setupFee: 1500,
    popular: true,
    badge: 'MOST POPULAR',
    tagline: 'For competitive markets and businesses covering more cities.',
    pages: 'Up to 40',
    auditFrequency: 'Daily',
    includesLead: 'Everything in Starter, plus:',
    includes: [
      'More city and service pages as you expand',
      '4 SEO blog articles a month',
      '5 high-authority backlinks a month',
      '150 local citation submissions',
      'Google review generation funnel',
      'Expanded keyword research and competitor tracking',
    ],
    reporting: 'Live dashboard + video report + strategy call',
  },
  {
    id: 'custom',
    name: 'Custom',
    price: 'Contact us',
    setupFee: 'Custom',
    isCustomPrice: true,
    badge: 'MULTI-LOCATION',
    tagline: 'Multiple locations, ecommerce or a national footprint.',
    pages: 'Custom',
    auditFrequency: 'Daily',
    includesLead: 'Everything in Growth, scoped to you:',
    includes: [
      'Page count, content and links sized to your market',
      'Multi-location Google Business Profile management',
      'Custom reporting for your team',
    ],
    reporting: 'Custom reporting',
  },
];
