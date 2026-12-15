import React from 'react';
import { Check, ShieldCheck, Phone, MessageSquare, FileSearch, CalendarCheck } from 'lucide-react';
import { PACKAGE_PLANS } from '../data/packages';
import { PackagePlan, ActiveTab } from '../types';
import { BUSINESS } from '../data/business';
import { navLinkProps } from '../navLink';

interface PricingSectionProps {
  onOpenReachOut: (planName: string) => void;
  onGoToWhatIsSeo: () => void;
  setActiveTab: (tab: ActiveTab) => void;
}

const money = (v: number | string) => (typeof v === 'number' ? `$${v.toLocaleString('en-US')}` : v);

export const PricingSection: React.FC<PricingSectionProps> = ({ onOpenReachOut, setActiveTab }) => {
  return (
    <section className="py-16 bg-[#f5fbfe] text-stone-900 border-t border-[#dceaf3]" id="pricing">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-widest bg-[#eef7fc] text-[#3a6b87] border border-[#d8ecf7]">
            <ShieldCheck className="w-3.5 h-3.5 text-[#6aaed9]" />
            Transparent SEO pricing
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-stone-900 tracking-tight">
            SEO Pricing &amp; Service Packages
          </h1>

          <p className="text-base sm:text-lg text-stone-600 leading-relaxed">
            How much does SEO cost? With us, local SEO starts at <strong className="text-stone-900">$997 a month</strong> plus a
            one-time <strong className="text-stone-900">$1,000 setup</strong>, with a{' '}
            <strong className="text-stone-900">6-month minimum</strong> so rankings have time to build. Every package below
            lists exactly what you get, based on the work we already run for a local service business here in Orange County.
          </p>

          <div className="pt-2 flex flex-wrap justify-center items-center gap-3 text-xs font-semibold">
            <span className="bg-white px-3.5 py-1.5 rounded-xl border border-[#dceaf3] text-stone-700">✓ 6-month minimum</span>
            <span className="bg-white px-3.5 py-1.5 rounded-xl border border-[#dceaf3] text-stone-700">✓ One-time setup fee, no hidden extras</span>
            <span className="bg-white px-3.5 py-1.5 rounded-xl border border-[#dceaf3] text-stone-700">✓ Pay by Zelle, Cash App or card</span>
          </div>
        </div>

        {/* Plans */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {PACKAGE_PLANS.map((plan: PackagePlan) => {
            const isPopular = plan.popular;
            return (
              <article
                key={plan.id}
                className={`relative bg-white rounded-3xl p-6 sm:p-7 flex flex-col border ${
                  isPopular ? 'border-[#6aaed9] shadow-xl ring-2 ring-[#6aaed9]/20' : 'border-[#dceaf3] shadow-sm'
                }`}
              >
                {isPopular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#4f97c6] text-white text-[11px] font-extrabold uppercase tracking-wider px-4 py-1 rounded-full shadow-sm">
                    Most popular
                  </div>
                )}

                <div className="flex items-center justify-between gap-2 mb-1">
                  <h2 className="text-2xl font-black text-stone-900">{plan.name}</h2>
                  {plan.badge && !isPopular && (
                    <span className="text-[10px] font-bold bg-[#eef7fc] text-[#3a6b87] px-2.5 py-0.5 rounded-md border border-[#d8ecf7]">
                      {plan.badge}
                    </span>
                  )}
                </div>
                <p className="text-sm text-stone-600 mb-4">{plan.tagline}</p>

                {/* Price */}
                <div className="mb-5 pb-5 border-b border-stone-100">
                  {plan.isCustomPrice ? (
                    <>
                      <div className="text-3xl font-black text-stone-900">Custom quote</div>
                      <div className="text-xs text-stone-500 mt-1 font-medium">Setup and terms scoped to your business</div>
                    </>
                  ) : (
                    <>
                      <div className="flex items-baseline gap-1">
                        <span className="text-4xl font-black text-stone-900">{money(plan.price)}</span>
                        <span className="text-stone-500 font-bold text-sm">/month</span>
                      </div>
                      <div className="text-sm text-stone-700 mt-1 font-semibold">
                        + {money(plan.setupFee)} one-time setup &middot; 6-month minimum
                      </div>
                    </>
                  )}
                </div>

                {/* Headline figures */}
                <div className="grid grid-cols-2 gap-3 mb-5">
                  <div className="bg-[#f5fbfe] border border-[#dceaf3] rounded-2xl p-3">
                    <div className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider text-stone-500">
                      <FileSearch className="w-3.5 h-3.5 text-[#4f97c6]" /> Pages optimized
                    </div>
                    <div className="text-lg font-black text-stone-900 mt-0.5">{plan.pages}</div>
                  </div>
                  <div className="bg-[#f5fbfe] border border-[#dceaf3] rounded-2xl p-3">
                    <div className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider text-stone-500">
                      <CalendarCheck className="w-3.5 h-3.5 text-[#4f97c6]" /> Audit frequency
                    </div>
                    <div className="text-lg font-black text-stone-900 mt-0.5">{plan.auditFrequency}</div>
                  </div>
                </div>

                {plan.includesLead && <p className="text-xs font-black text-stone-900 mb-2">{plan.includesLead}</p>}
                <ul className="space-y-2.5 text-sm text-stone-700 mb-6 flex-1">
                  {plan.includes.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#4f97c6] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#4f97c6] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{plan.reporting}</span>
                  </li>
                </ul>

                <div className="pt-4 border-t border-stone-100 space-y-2">
                  <button
                    type="button"
                    onClick={() =>
                      onOpenReachOut(
                        plan.isCustomPrice
                          ? 'Inquiry: Custom Package'
                          : `Inquiry: ${plan.name} Package (${money(plan.price)}/mo)`
                      )
                    }
                    className="cta-navy w-full font-extrabold text-sm py-3 px-4 rounded-xl flex items-center justify-center gap-2"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>{plan.isCustomPrice ? 'Request a custom quote' : `Reach out about ${plan.name}`}</span>
                  </button>
                  <a
                    href={BUSINESS.telephoneHref}
                    className="flex items-center justify-center gap-2 text-sm font-extrabold text-[#0b1d3a] hover:underline py-1"
                  >
                    <Phone className="w-4 h-4" /> Or call {BUSINESS.telephoneDisplay}
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        <p className="text-center text-sm text-stone-600 max-w-2xl mx-auto">
          Questions about contracts, payment or what happens in month one? See the{' '}
          <a {...navLinkProps('faq', setActiveTab)} className="font-bold text-[#0b1d3a] underline">
            SEO pricing FAQ
          </a>
          .
        </p>

        {/* Bottom CTA */}
        <div className="bg-[#eef7fc] border border-[#d8ecf7] p-6 rounded-2xl flex flex-col sm:flex-row justify-between items-center gap-4 text-stone-800">
          <div className="space-y-1 text-center sm:text-left">
            <h2 className="font-extrabold text-stone-900 text-base">Not sure which package fits?</h2>
            <p className="text-sm text-stone-600">
              Call us any time, day or night. We will look at your Google listing and site first, then tell you straight.
            </p>
          </div>
          <a
            href={BUSINESS.telephoneHref}
            className="cta-navy font-extrabold text-sm px-6 py-3 rounded-xl shrink-0 flex items-center gap-2"
          >
            <Phone className="w-4 h-4" /> {BUSINESS.telephoneDisplay}
          </a>
        </div>
      </div>
    </section>
  );
};
