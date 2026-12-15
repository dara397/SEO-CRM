import React from 'react';
import { Monitor, Smartphone, Gauge, MapPin, Phone, MessageSquare, CheckCircle2 } from 'lucide-react';
import { BUSINESS } from '../data/business';

interface WebDesignSectionProps {
  onOpenReachOut: (subject?: string) => void;
  /** 'h2' on the home and services pages. */
  headingLevel?: 'h2' | 'h3';
}

/**
 * "We also build websites" block.
 *
 * Targets the web design side of the keyword set (website design orange county,
 * small business website design, web design company) without a separate page,
 * so every claim here has to match what the Starter plan really includes.
 */
const POINTS = [
  {
    icon: Smartphone,
    title: 'Built for phones first',
    body: 'Most local customers find you on a phone. Every page has a tap-to-call button and loads fast on mobile data.',
  },
  {
    icon: MapPin,
    title: 'A page for every city and service',
    body: 'Separate pages for the cities you serve and the jobs you do, each with its own title, description and FAQ.',
  },
  {
    icon: Gauge,
    title: 'Fast and technically clean',
    body: 'Compressed images, schema markup, an XML sitemap and robots.txt, set up before launch, not after.',
  },
  {
    icon: Monitor,
    title: 'Ready to track leads',
    body: 'Google Search Console, Bing Webmaster Tools and Google Analytics, with call and form tracking from day one.',
  },
];

export const WebDesignSection: React.FC<WebDesignSectionProps> = ({ onOpenReachOut, headingLevel = 'h2' }) => {
  const Heading = headingLevel;
  return (
    <section
      aria-labelledby="web-design-heading"
      className="bg-white border border-[#dceaf3] rounded-3xl p-6 sm:p-10 shadow-xs"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 space-y-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-widest bg-[#e6f3fa] text-[#3a6b87] border border-[#cbe3f1]">
            We also build websites
          </span>
          <Heading id="web-design-heading" className="text-2xl sm:text-3xl font-black text-stone-900 leading-tight">
            Website design for small businesses in Orange County
          </Heading>
          <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
            Need a new website, or one that actually brings in calls? We design and build fast, mobile-first
            websites for local service businesses, built for SEO from the first page. Every Starter plan includes
            a website built or rebuilt to our 20-point launch standard.
          </p>
          <ul className="space-y-2 text-sm text-stone-700">
            {['New website or a rebuild of your current one', 'Contact form and call tracking that tell you where each lead came from', 'SEO, Google Business Profile and tracking set up at launch'].map((t) => (
              <li key={t} className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#4f97c6] mt-0.5 shrink-0" aria-hidden="true" />
                <span>{t}</span>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={() => onOpenReachOut('Website Design Inquiry')}
              className="cta-navy font-extrabold text-sm px-5 py-3 rounded-xl flex items-center gap-2"
            >
              <MessageSquare className="w-4 h-4" aria-hidden="true" />
              Ask about a new website
            </button>
            <a
              href={BUSINESS.telephoneHref}
              className="cta-navy font-extrabold text-sm px-5 py-3 rounded-xl flex items-center gap-2"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              {BUSINESS.telephoneDisplay}
            </a>
          </div>
        </div>

        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {POINTS.map(({ icon: Icon, title, body }) => (
            <div key={title} className="bg-[#f5fbfe] border border-[#dceaf3] rounded-2xl p-5 space-y-2">
              <div className="w-10 h-10 rounded-xl bg-[#e6f3fa] border border-[#cbe3f1] flex items-center justify-center">
                <Icon className="w-5 h-5 text-[#4f97c6]" aria-hidden="true" />
              </div>
              <h3 className="font-black text-stone-900">{title}</h3>
              <p className="text-sm text-stone-600 leading-relaxed">{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
