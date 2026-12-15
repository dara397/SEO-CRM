import React from 'react';
import { MapPin, Search, Bot, Star, ArrowRight } from 'lucide-react';
import { ActiveTab } from '../types';
import { navLinkProps } from '../navLink';
import { SERVICE_AREAS } from '../data/business';
import { CITY_LIST } from '../data/cities';
import { cityTab } from '../routes';
import { WebDesignSection } from './WebDesignSection';
import { HomeVideo } from './HomeVideo';

interface HomeSectionsProps {
  setActiveTab: (tab: ActiveTab) => void;
  onOpenReachOut: (subject?: string) => void;
}

const SERVICES: { icon: typeof Search; title: string; body: string; tab: ActiveTab; link: string }[] = [
  {
    icon: MapPin,
    title: 'Local SEO & Google Maps',
    body: 'Google Business Profile optimization, review replies and Google Maps rank tracking across the cities you serve.',
    tab: 'local-seo',
    link: 'Local SEO services',
  },
  {
    icon: Search,
    title: 'SEO for small business',
    body: 'Keyword-led city and service pages, technical SEO, schema and a daily site and ranking check.',
    tab: 'services',
    link: 'All SEO services',
  },
  {
    icon: Bot,
    title: 'AI search visibility',
    body: 'We check how ChatGPT, Gemini and Google AI Overviews describe your business, and fix what they get wrong.',
    tab: 'what-is-seo',
    link: 'How SEO works',
  },
  {
    icon: Star,
    title: 'Leads you can count',
    body: 'Call and form tracking so you see which searches turned into customers, not just traffic.',
    tab: 'lead-generation',
    link: 'SEO lead generation',
  },
];

/** Home page sections below the hero. */
export const HomeSections: React.FC<HomeSectionsProps> = ({ setActiveTab, onOpenReachOut }) => (
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-14">
    <HomeVideo />

    <section aria-labelledby="home-services-heading" className="space-y-6">
      <div className="max-w-3xl">
        <h2 id="home-services-heading" className="text-2xl sm:text-3xl font-black text-stone-900">
          SEO services in Orange County, California
        </h2>
        <p className="text-sm sm:text-base text-stone-600 mt-2 leading-relaxed">
          PGBlueprint is a local SEO company based in Orange County. We help service businesses get found on
          Google, Google Maps and AI search, then turn that attention into phone calls.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {SERVICES.map(({ icon: Icon, title, body, tab, link }) => (
          <div key={title} className="bg-white border border-[#dceaf3] rounded-2xl p-5 flex flex-col gap-3 shadow-xs">
            <div className="w-10 h-10 rounded-xl bg-[#e6f3fa] border border-[#cbe3f1] flex items-center justify-center">
              <Icon className="w-5 h-5 text-[#4f97c6]" aria-hidden="true" />
            </div>
            <h3 className="font-black text-stone-900">{title}</h3>
            <p className="text-sm text-stone-600 leading-relaxed flex-1">{body}</p>
            <a {...navLinkProps(tab, setActiveTab)} className="text-sm font-extrabold text-[#0b1d3a] hover:underline inline-flex items-center gap-1">
              {link}
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        ))}
      </div>
    </section>

    <WebDesignSection onOpenReachOut={onOpenReachOut} />

    <section aria-labelledby="home-areas-heading" className="bg-white border border-[#dceaf3] rounded-3xl p-6 sm:p-8 shadow-xs">
      <h2 id="home-areas-heading" className="text-xl sm:text-2xl font-black text-stone-900">
        Areas we serve
      </h2>
      <p className="text-sm text-stone-600 mt-1">
        Based in Laguna Niguel and working across South and Central Orange County.
      </p>
      <ul className="mt-4 flex flex-wrap gap-2">
        {SERVICE_AREAS.map((city) => {
          const page = CITY_LIST.find((c) => c.city === city);
          return page ? (
            <li key={city}>
              <a
                {...navLinkProps(cityTab(page.slug), setActiveTab)}
                className="inline-block text-xs font-bold text-[#0b1d3a] bg-[#eef7fc] border border-[#d8ecf7] hover:border-[#6aaed9] rounded-full px-3 py-1.5 hover:underline"
              >
                {city} SEO
              </a>
            </li>
          ) : (
            <li key={city} className="text-xs font-bold text-[#3a6b87] bg-[#eef7fc] border border-[#d8ecf7] rounded-full px-3 py-1.5">
              {city}
            </li>
          );
        })}
      </ul>
      <p className="text-sm text-stone-600 mt-5">
        Questions about cost, timelines or how it works?{' '}
        <a {...navLinkProps('faq', setActiveTab)} className="font-extrabold text-[#0b1d3a] underline">
          Read the SEO FAQ
        </a>
        .
      </p>
    </section>
  </div>
);
