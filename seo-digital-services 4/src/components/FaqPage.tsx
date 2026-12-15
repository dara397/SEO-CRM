import React, { useState } from 'react';
import { ChevronDown, Phone, MessageSquare } from 'lucide-react';
import { ActiveTab } from '../types';
import { BUSINESS, SERVICE_AREAS } from '../data/business';
import { SITE_ORIGIN } from '../routes';
import { navLinkProps } from '../navLink';

interface FaqPageProps {
  setActiveTab: (tab: ActiveTab) => void;
  onOpenReachOut: (subject?: string) => void;
}

interface Faq {
  q: string;
  a: string;
}

/**
 * Every answer here is a claim a prospect can hold us to, and it is repeated
 * word for word in FAQPage schema. Keep it in step with data/packages.ts.
 */
export const FAQ_GROUPS: { heading: string; items: Faq[] }[] = [
  {
    heading: 'About PGBlueprint',
    items: [
      {
        q: 'Where is PGBlueprint based?',
        a: 'PGBlueprint is based in Orange County, California, in Laguna Niguel. We work with businesses across South and Central Orange County, and we take clients outside the area too.',
      },
      {
        q: 'Which cities do you serve?',
        a: `We serve ${SERVICE_AREAS.join(', ')}, and nearby Orange County communities.`,
      },
      {
        q: 'How do I reach you?',
        a: `Call ${BUSINESS.telephoneDisplay}. We answer 24/7, including evenings and weekends. You can also send the Reach Out form on any page.`,
      },
      {
        q: 'What kinds of businesses do you work with?',
        a: 'Mostly local service businesses that win customers through Google search and Google Maps, such as towing, auto repair, home services, med spas, salons and pet services.',
      },
    ],
  },
  {
    heading: 'SEO pricing',
    items: [
      {
        q: 'How much does SEO cost?',
        a: 'Our Starter plan is $997 a month with a one-time $1,000 setup fee. Growth is $1,497 a month with a $1,500 setup fee. Multi-location and larger projects get a custom quote. All plans have a 6-month minimum.',
      },
      {
        q: 'Why is there a 6-month minimum?',
        a: 'SEO compounds. The first months go into the website, pages, Google Business Profile and tracking, and rankings usually take 3 to 6 months to show their full effect. A shorter term would mean paying for setup without seeing the results.',
      },
      {
        q: 'What does the setup fee cover?',
        a: 'Building or rebuilding your website to our 20-point launch standard, city and service pages, schema, sitemap, Google Search Console, Bing Webmaster Tools, analytics with call and form tracking, and your first Google Maps rank scan.',
      },
      {
        q: 'How can I pay?',
        a: 'We take Zelle, Cash App and card payments.',
      },
      {
        q: 'Is the SEO audit really free?',
        a: 'Yes. We look at your website, Google Business Profile and Google Maps rankings against your closest competitors, and tell you what we would fix first. There is no obligation.',
      },
    ],
  },
  {
    heading: 'How SEO works',
    items: [
      {
        q: 'How long does SEO take to work?',
        a: 'Most local businesses see real movement in 60 to 90 days, with stronger results by month 6. Busy markets and new websites can take longer. We show you rankings and leads on a live dashboard the whole way.',
      },
      {
        q: 'What is local SEO?',
        a: 'Local SEO is the work that gets a business into the Google Maps results and the local search results for people nearby. It covers your Google Business Profile, reviews, city and service pages, and consistent business details across the web.',
      },
      {
        q: 'Do you help with AI search like ChatGPT and Google AI Overviews?',
        a: 'Yes. We check how ChatGPT, Gemini and Google AI Overviews describe your business, add an llms.txt file and structured data to your site, and fix gaps that keep AI tools from recommending you.',
      },
      {
        q: 'Do you guarantee first place on Google?',
        a: 'No. Nobody controls Google, and anyone who guarantees a number one ranking is guessing. We commit to the work, show you every result, and tell you plainly if something is not moving.',
      },
      {
        q: 'Will I be able to see what you are doing?',
        a: 'Yes. Every client gets a live results dashboard and a monthly strategy call. Growth clients also get a video report.',
      },
    ],
  },
  {
    heading: 'Websites',
    items: [
      {
        q: 'Do you build websites?',
        a: 'Yes. We design and build fast, mobile-first websites for small businesses, with SEO built in from the start. A website built or rebuilt to our launch standard is included in every Starter plan.',
      },
      {
        q: 'Can you work on my existing website?',
        a: 'Usually, yes. If your current site is slow, hard to edit or missing key pages, we will tell you whether fixing it or rebuilding it makes more sense during the free audit.',
      },
    ],
  },
];

export const FaqPage: React.FC<FaqPageProps> = ({ setActiveTab, onOpenReachOut }) => {
  const [open, setOpen] = useState<string | null>(FAQ_GROUPS[0].items[0].q);
  const all = FAQ_GROUPS.flatMap((g) => g.items);

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    url: `${SITE_ORIGIN}/faq`,
    mainEntity: all.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  return (
    <div className="bg-[#f5fbfe]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      <section className="max-w-4xl mx-auto px-4 sm:px-6 pt-14 pb-8 text-center">
        <span className="inline-block text-[11px] font-black uppercase tracking-widest text-[#4f97c6] bg-[#e6f3fa] border border-[#cbe3f1] rounded-full px-4 py-1.5 mb-5">
          FAQ &middot; Based in Orange County, California
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-stone-900 leading-tight mb-4">
          SEO &amp; Web Design FAQ
        </h1>
        <p className="text-stone-600 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto">
          Straight answers about what SEO costs, how long it takes, and how PGBlueprint works with small
          businesses across Orange County.
        </p>
      </section>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 pb-14 space-y-10">
        {FAQ_GROUPS.map((group) => (
          <section key={group.heading} aria-labelledby={`faq-${group.heading}`}>
            <h2 id={`faq-${group.heading}`} className="text-xl sm:text-2xl font-black text-stone-900 mb-4">
              {group.heading}
            </h2>
            <div className="space-y-3">
              {group.items.map((f, i) => {
                const isOpen = open === f.q;
                const id = `${group.heading}-${i}`.replace(/\W+/g, '-');
                return (
                  <div key={f.q} className="bg-white border border-[#dceaf3] rounded-2xl shadow-xs">
                    <h3>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={`ans-${id}`}
                        onClick={() => setOpen(isOpen ? null : f.q)}
                        className="w-full flex items-center justify-between gap-4 text-left px-5 py-4 font-bold text-stone-900"
                      >
                        <span>{f.q}</span>
                        <ChevronDown
                          className={`w-5 h-5 shrink-0 text-[#4f97c6] ${isOpen ? 'rotate-180' : ''}`}
                          aria-hidden="true"
                        />
                      </button>
                    </h3>
                    {/* Answers stay in the HTML when closed so crawlers and AI tools can read them. */}
                    <div id={`ans-${id}`} hidden={!isOpen} className="px-5 pb-5 text-sm text-stone-600 leading-relaxed">
                      {f.a}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        ))}

        <p className="text-sm text-stone-600">
          See exactly what each plan includes on{' '}
          <a {...navLinkProps('pricing', setActiveTab)} className="font-extrabold text-[#0b1d3a] underline">
            SEO pricing &amp; packages
          </a>
          , or learn the basics in{' '}
          <a {...navLinkProps('what-is-seo', setActiveTab)} className="font-extrabold text-[#0b1d3a] underline">
            What is SEO
          </a>
          .
        </p>
      </div>

      <section className="bg-[#1b2730] py-14">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-2xl sm:text-3xl font-black text-white mb-3">Still have a question?</h2>
          <p className="text-stone-400 text-sm mb-6">Call any time, or send a message and we will get back to you.</p>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href={BUSINESS.telephoneHref}
              className="cta-navy font-black text-lg px-6 py-3.5 rounded-xl flex items-center gap-2 ring-1 ring-white/25"
            >
              <Phone className="w-5 h-5" aria-hidden="true" />
              {BUSINESS.telephoneDisplay}
            </a>
            <button
              type="button"
              onClick={() => onOpenReachOut('FAQ Page Question')}
              className="cta-navy font-extrabold px-6 py-3.5 rounded-xl flex items-center gap-2 ring-1 ring-white/25"
            >
              <MessageSquare className="w-4 h-4" aria-hidden="true" />
              Reach Out
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
