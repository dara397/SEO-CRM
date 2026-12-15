import React from 'react';
import { ArrowRight, ChevronRight, MapPin, MessageSquare, Phone } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { CITY_PAGES, CityPageData, cityPath } from '../data/cities';
import { ActiveTab } from '../types';
import { navLinkProps } from '../navLink';
import { SITE_ORIGIN, cityTab } from '../routes';

interface CityPageProps {
  data: CityPageData;
  onOpenReachOut: (subject?: string) => void;
  setActiveTab: (tab: ActiveTab) => void;
}

/**
 * A short, city-specific page. Copy lives in src/data/cities.ts.
 * Kept lean on purpose: one H1, an intro, one local paragraph, three service
 * links, 2-3 FAQs and links to nearby city pages.
 */
export const CityPage: React.FC<CityPageProps> = ({ data, onOpenReachOut, setActiveTab }) => {
  const url = SITE_ORIGIN + cityPath(data.slug);
  const subject = `${data.city} SEO Inquiry`;

  const serviceJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: `SEO and web design in ${data.city}, CA`,
    serviceType: ['Local SEO', 'Search engine optimization', 'Google Business Profile optimization', 'Website design'],
    url,
    provider: {
      '@type': 'ProfessionalService',
      '@id': `${SITE_ORIGIN}/#organization`,
      name: 'PGBlueprint',
      url: `${SITE_ORIGIN}/`,
      telephone: BUSINESS.telephoneDisplay,
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Laguna Niguel',
        addressRegion: 'CA',
        addressCountry: 'US',
      },
    },
    areaServed: {
      '@type': 'City',
      name: data.city,
      containedInPlace: { '@type': 'AdministrativeArea', name: 'Orange County, California' },
    },
  };

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: data.faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/` },
      { '@type': 'ListItem', position: 2, name: `${data.city} SEO`, item: url },
    ],
  };

  const services: { tab: ActiveTab; label: string; blurb: string }[] = [
    {
      tab: 'local-seo',
      label: 'Local SEO',
      blurb: `Google Business Profile, Google Maps rankings and reviews for ${data.city} searches.`,
    },
    {
      tab: 'services',
      label: 'SEO and web design',
      blurb: 'Technical SEO, AI search visibility and fast, mobile-first websites.',
    },
    {
      tab: 'pricing',
      label: 'SEO pricing',
      blurb: 'Starter $997/mo, Growth $1,497/mo. See what each plan includes.',
    },
  ];

  return (
    <div className="bg-[#f5fbfe]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />

      <nav aria-label="Breadcrumb" className="max-w-4xl mx-auto px-4 sm:px-6 pt-6">
        <ol className="flex flex-wrap items-center gap-1.5 text-xs text-stone-500">
          <li>
            <a {...navLinkProps('preview', setActiveTab)} className="hover:text-[#4f97c6] font-semibold">
              Home
            </a>
          </li>
          <li aria-hidden="true"><ChevronRight className="w-3 h-3 text-stone-300" /></li>
          <li className="text-stone-700 font-bold" aria-current="page">{data.city} SEO</li>
        </ol>
      </nav>

      {/* Hero */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 pt-14 pb-10 text-center">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-widest text-[#4f97c6] bg-[#e6f3fa] border border-[#cbe3f1] rounded-full px-4 py-1.5 mb-5">
          <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
          {data.city}, Orange County
        </span>
        <h1 className="text-4xl sm:text-5xl font-black text-stone-900 leading-tight mb-5">{data.h1}</h1>
        <p className="text-stone-600 text-lg leading-relaxed max-w-2xl mx-auto">{data.intro}</p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <a href={BUSINESS.telephoneHref} className="cta-navy font-black px-6 py-3 rounded-xl flex items-center gap-2">
            <Phone className="w-4 h-4" aria-hidden="true" />
            Call {BUSINESS.telephoneDisplay}
          </a>
          <button
            type="button"
            onClick={() => onOpenReachOut(subject)}
            className="cta-navy font-bold px-6 py-3 rounded-xl flex items-center gap-2"
          >
            <MessageSquare className="w-4 h-4" aria-hidden="true" />
            Free {data.city} SEO Audit
          </button>
        </div>
      </section>

      {/* Local detail */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 pb-12">
        <h2 className="text-2xl font-black text-stone-900 mb-3">Getting found on Google in {data.city}</h2>
        <p className="text-stone-600 leading-relaxed">{data.local}</p>
      </section>

      {/* Services */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 pb-12">
        <h2 className="text-2xl font-black text-stone-900 mb-5">SEO services for {data.city} businesses</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {services.map((s) => (
            <a
              key={s.tab}
              {...navLinkProps(s.tab, setActiveTab)}
              className="group bg-white border border-[#cbe3f1] hover:border-[#6aaed9] rounded-2xl p-5 transition-colors"
            >
              <span className="font-bold text-[#4f97c6] group-hover:underline flex items-center gap-1.5">
                {s.label}
                <ArrowRight className="w-3.5 h-3.5 shrink-0" />
              </span>
              <p className="mt-2 text-xs text-stone-600 leading-relaxed">{s.blurb}</p>
            </a>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 pb-12">
        <h2 className="text-2xl font-black text-stone-900 mb-5">{data.city} SEO questions</h2>
        <div className="space-y-4">
          {data.faqs.map((f) => (
            <div key={f.q} className="bg-white border border-[#cbe3f1] rounded-2xl p-6">
              <h3 className="font-bold text-stone-900 mb-2">{f.q}</h3>
              <p className="text-sm text-stone-600 leading-relaxed">{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Nearby city pages */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 pb-16">
        <h2 className="text-xl font-black text-stone-900 mb-4">Nearby areas we serve</h2>
        <ul className="flex flex-wrap gap-2">
          {data.nearby.map((slug) => (
            <li key={slug}>
              <a
                {...navLinkProps(cityTab(slug), setActiveTab)}
                className="inline-block bg-white border border-[#cbe3f1] hover:border-[#6aaed9] rounded-full px-4 py-2 text-sm font-bold text-[#0b1d3a] hover:underline"
              >
                {CITY_PAGES[slug].city} SEO
              </a>
            </li>
          ))}
        </ul>
      </section>

      {/* Bottom CTA */}
      <section className="bg-[#1b2730] py-14">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-2xl sm:text-3xl font-black text-white mb-3">
            Want more calls from {data.city} searches?
          </h2>
          <p className="text-stone-400 text-sm mb-6">
            Monthly pricing from $997/mo, setup from $1,000, 6-month minimum. Free initial audit.
            Based in Laguna Niguel, Orange County, California.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href={BUSINESS.telephoneHref}
              className="cta-navy font-black px-7 py-3 rounded-xl flex items-center gap-2 ring-1 ring-white/25"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              Call {BUSINESS.telephoneDisplay}
            </a>
            <button
              type="button"
              onClick={() => onOpenReachOut(subject)}
              className="cta-navy font-bold px-7 py-3 rounded-xl ring-1 ring-white/25"
            >
              Request Free Audit
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
