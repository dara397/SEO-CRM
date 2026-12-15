import React from 'react';
import { CheckCircle2, ArrowRight, MessageSquare, ChevronRight, Phone } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { ActiveTab, LandingPageData } from '../types';
import { navLinkProps } from '../navLink';
import { TAB_PATHS, SITE_ORIGIN } from '../routes';

interface LandingPageProps {
  data: LandingPageData;
  onGoToPackages: () => void;
  onOpenReachOut: (subject?: string) => void;
  setActiveTab: (tab: ActiveTab) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  data,
  onGoToPackages,
  onOpenReachOut,
  setActiveTab,
}) => {
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: data.faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  const currentTab = data.id as ActiveTab;

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/` },
      { '@type': 'ListItem', position: 2, name: 'SEO Services', item: `${SITE_ORIGIN}/services` },
      {
        '@type': 'ListItem',
        position: 3,
        name: data.h1,
        item: SITE_ORIGIN + (TAB_PATHS[currentTab] ?? '/'),
      },
    ],
  };

  return (
    <div className="bg-[#f5fbfe]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />

      {/* Breadcrumbs — visible + structured. Also the only in-body link back to
          the /services hub these pages previously had. */}
      <nav aria-label="Breadcrumb" className="max-w-4xl mx-auto px-4 sm:px-6 pt-6">
        <ol className="flex flex-wrap items-center gap-1.5 text-xs text-stone-500">
          <li>
            <a {...navLinkProps('preview', setActiveTab)} className="hover:text-[#4f97c6] font-semibold">
              Home
            </a>
          </li>
          <li aria-hidden="true"><ChevronRight className="w-3 h-3 text-stone-300" /></li>
          <li>
            <a {...navLinkProps('services', setActiveTab)} className="hover:text-[#4f97c6] font-semibold">
              SEO Services
            </a>
          </li>
          <li aria-hidden="true"><ChevronRight className="w-3 h-3 text-stone-300" /></li>
          <li className="text-stone-700 font-bold" aria-current="page">{data.kicker}</li>
        </ol>
      </nav>

      {/* Hero */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 pt-16 pb-10 text-center">
        <span className="inline-block text-[11px] font-black uppercase tracking-widest text-[#4f97c6] bg-[#e6f3fa] border border-[#cbe3f1] rounded-full px-4 py-1.5 mb-5">
          {data.kicker}
        </span>
        <h1 className="text-4xl sm:text-5xl font-black text-stone-900 leading-tight mb-5">{data.h1}</h1>
        <p className="text-stone-600 text-lg leading-relaxed max-w-2xl mx-auto">{data.intro}</p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <a
            href={BUSINESS.telephoneHref}
            className="cta-navy font-black px-6 py-3 rounded-xl flex items-center gap-2"
          >
            <Phone className="w-4 h-4" aria-hidden="true" />
            Call {BUSINESS.telephoneDisplay}
          </a>
          <button
            type="button"
            onClick={() => onOpenReachOut(data.ctaSubject)}
            className="cta-navy font-bold px-6 py-3 rounded-xl flex items-center gap-2"
          >
            <MessageSquare className="w-4 h-4" aria-hidden="true" />
            {data.ctaLabel}
          </button>
          <button
            type="button"
            onClick={onGoToPackages}
            className="bg-[#e6f3fa] hover:bg-[#d8ecf7] border border-[#cbe3f1] text-[#3a6b87] font-bold px-6 py-3 rounded-xl transition-colors flex items-center gap-2"
          >
            See SEO Pricing
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* Stats */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 pb-12">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {data.stats.map((s) => (
            <div key={s.label} className="bg-white border border-[#cbe3f1] rounded-2xl p-6 text-center shadow-sm">
              <div className="text-3xl font-black text-[#4f97c6]">{s.value}</div>
              <div className="text-xs text-stone-500 mt-2 leading-snug">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Content sections */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 pb-12 space-y-10">
        {data.sections.map((sec) => (
          <div key={sec.heading}>
            <h2 className="text-2xl font-black text-stone-900 mb-3">{sec.heading}</h2>
            {sec.paragraphs.map((p, i) => (
              <p key={i} className="text-stone-600 leading-relaxed mb-3">
                {p}
              </p>
            ))}
          </div>
        ))}
      </section>

      {/* Deliverables */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 pb-14">
        <h2 className="text-2xl font-black text-stone-900 mb-5">{data.deliverablesHeading}</h2>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {data.deliverables.map((d) => (
            <li
              key={d}
              className="flex items-start gap-2.5 bg-white border border-[#cbe3f1] rounded-xl p-4 text-sm text-stone-700"
            >
              <CheckCircle2 className="w-4 h-4 text-[#6aaed9] mt-0.5 shrink-0" />
              <span>{d}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* FAQ */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 pb-16">
        <h2 className="text-2xl font-black text-stone-900 mb-5">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {data.faqs.map((f) => (
            <div key={f.q} className="bg-white border border-[#cbe3f1] rounded-2xl p-6">
              <h3 className="font-bold text-stone-900 mb-2">{f.q}</h3>
              <p className="text-sm text-stone-600 leading-relaxed">{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Related services — contextual, descriptive-anchor internal links.
          LandingPageData had no field for these, which is the mechanical reason
          these pages were reachable only from the footer. */}
      {data.relatedLinks && data.relatedLinks.length > 0 && (
        <section className="max-w-3xl mx-auto px-4 sm:px-6 pb-16">
          <h2 className="text-2xl font-black text-stone-900 mb-5">Related services</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {data.relatedLinks.map((link) => (
              <a
                key={link.tab}
                {...navLinkProps(link.tab, setActiveTab)}
                className="group bg-white border border-[#cbe3f1] hover:border-[#6aaed9] rounded-2xl p-5 transition-colors"
              >
                <span className="font-bold text-[#4f97c6] group-hover:underline flex items-center gap-1.5">
                  {link.label}
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                </span>
                <p className="mt-2 text-xs text-stone-600 leading-relaxed">{link.blurb}</p>
              </a>
            ))}
          </div>
        </section>
      )}

      {/* Bottom CTA */}
      <section className="bg-[#1b2730] py-14">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-2xl sm:text-3xl font-black text-white mb-3">{data.bottomCtaHeading}</h2>
          <p className="text-stone-400 text-sm mb-6">
            Monthly pricing from $997/mo, setup from $1,000, 6-month minimum. Free initial audit.
            Based in Orange County, California.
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
              onClick={() => onOpenReachOut(data.ctaSubject)}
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
