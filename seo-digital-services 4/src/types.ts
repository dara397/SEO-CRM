import type { CitySlug } from './data/cities';

/** City pages use the tab id `city-<slug>`, e.g. `city-dana-point`. */
export type CityTab = `city-${CitySlug}`;

export type ActiveTab = CityTab | 'preview' | 'what-is-seo' | 'services' | 'pricing' | 'seo-tools' | 'local-seo' | 'link-building' | 'lead-generation' | 'contact' | 'faq' | 'privacy' | 'terms' | 'thank-you';

/**
 * A contextual in-body link from one page to another.
 *
 * Added because LandingPageData previously had no way to express an internal
 * link, which is why the three service landing pages were reachable only from
 * the footer. Footer links carry very little weight; a descriptive in-body
 * link from a topically related page carries real weight.
 */
export interface RelatedLink {
  tab: ActiveTab;
  label: string;
  blurb: string;
}

export interface LandingPageData {
  id: string;
  kicker: string;
  h1: string;
  intro: string;
  ctaLabel: string;
  ctaSubject: string;
  stats: { value: string; label: string }[];
  sections: { heading: string; paragraphs: string[] }[];
  deliverablesHeading: string;
  deliverables: string[];
  faqs: { q: string; a: string }[];
  bottomCtaHeading: string;
  /** Contextual links to sibling pages, rendered above the bottom CTA. */
  relatedLinks?: RelatedLink[];
}

export interface PackagePlan {
  id: string;
  name: string;
  price: number | string;
  setupFee: number | string;
  popular?: boolean;
  badge?: string;
  isCustomPrice?: boolean;
  /** One line on who the plan is for. */
  tagline: string;
  /** Headline figures shown above the list. */
  pages: string;
  auditFrequency: string;
  /** Optional lead-in above the list, e.g. "Everything in Starter, plus:" */
  includesLead?: string;
  includes: string[];
  reporting: string;
}

export interface ContactInquiry {
  fullName: string;
  email: string;
  phone: string;
  websiteUrl: string;
  selectedPlanOrAddon: string;
  message?: string;
}

export interface SeoTip {
  id: string;
  category: 'SEO Strategies' | 'SEO Tips' | 'SEO Tools' | 'Google Organic Health';
  title: string;
  summary: string;
  impact: 'Critical' | 'High' | 'Medium';
  steps: string[];
}

export interface AuditItem {
  id: string;
  title: string;
  category: string;
  status: 'passed' | 'warning' | 'info';
  score: number;
  recommendation: string;
}

export interface WhatIsSeoTopic {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  keywords: string[];
  benefits: string[];
  iconName: string;
}

export interface SeoServiceItem {
  id: string;
  title: string;
  category: string;
  searchVolume: string;
  keywordDifficulty: string;
  primaryKeywords: string[];
  summary: string;
  deliverables: string[];
  businessImpact: string;
  iconName: string;
}

export interface DashboardMetricHighlight {
  id: string;
  metricName: string;
  currentValue: string;
  change: string;
  importanceRating: 'Essential' | 'Critical Growth' | 'Core Health';
  explanation: string;
  howWeOptimize: string;
  keywords: string[];
}
