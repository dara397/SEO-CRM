import React from 'react';
import { ShieldCheck, MessageSquare, ArrowUpRight, Phone } from 'lucide-react';
import { ActiveTab } from '../types';
import { TAB_PATHS, cityTab } from '../routes';
import { CITY_LIST } from '../data/cities';
import { BUSINESS } from '../data/business';

interface FooterProps {
  setActiveTab: (tab: ActiveTab) => void;
  onOpenReachOut: (subject?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ setActiveTab, onOpenReachOut }) => {
  // Footer nav renders as real <a href> elements so the link-only landing pages
  // are reachable by crawlers instead of relying on the sitemap alone.
  const navLinkProps = (tab: ActiveTab) => ({
    href: TAB_PATHS[tab],
    onClick: (e: React.MouseEvent<HTMLAnchorElement>) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      setActiveTab(tab);
    },
  });

  return (
    <footer className="bg-[#1b2730] text-stone-300 border-t border-stone-800 pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-stone-800">
          
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#6aaed9] text-white flex items-center justify-center font-extrabold text-lg shadow-sm">
                P
              </div>
              <span className="text-xl font-black text-white tracking-tight">
                PGBlueprint
              </span>
            </div>

            <p className="text-xs text-stone-400 leading-relaxed max-w-sm">
              PGBlueprint is an SEO company and web design studio based in Orange County, California. We build fast websites and run local SEO, Google Business Profile management and AI search visibility for small businesses across South and Central Orange County.
            </p>

            {/* NAP — name, phone, locality. Local ranking systems cross-check
                this against the Google Business Profile and every citation, so
                it has to appear in exactly this format everywhere. */}
            <div className="pt-1 space-y-1.5">
              <a
                href={BUSINESS.telephoneHref}
                className="cta-navy inline-flex items-center gap-2 text-base font-black px-4 py-2.5 rounded-xl ring-1 ring-white/20"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                {BUSINESS.telephoneDisplay}
              </a>
              <p className="text-xs text-stone-400">
                {BUSINESS.locality}, {BUSINESS.region} {BUSINESS.postalCode} &middot; {BUSINESS.hours}
              </p>
              <p className="text-xs text-stone-400">Based in Orange County, California</p>
            </div>

            <div className="pt-1 flex flex-wrap items-center gap-3 text-xs">
              <span className="flex items-center gap-1.5 text-emerald-400 font-medium">
                <ShieldCheck className="w-4 h-4 text-emerald-400" aria-hidden="true" />
                Secure site (HTTPS)
              </span>
              <span className="text-stone-600" aria-hidden="true">•</span>
              <span className="text-stone-300">Pay by Zelle, Cash App or card</span>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-3 space-y-3">
            <h2 className="text-xs font-black uppercase tracking-wider text-[#b9dcf2]">Navigation</h2>
            <ul className="space-y-2 text-xs">
              <li>
                <a
                  {...navLinkProps('preview')}
                  className="hover:text-white transition-colors"
                >
                  Home / Overview
                </a>
              </li>
              <li>
                <a
                  {...navLinkProps('contact')}
                  className="hover:text-white transition-colors flex items-center gap-1 text-[#b9dcf2]"
                >
                  <span>Contact</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a
                  {...navLinkProps('what-is-seo')}
                  className="hover:text-white transition-colors flex items-center gap-1 text-[#b9dcf2]"
                >
                  <span>What is SEO?</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a
                  {...navLinkProps('services')}
                  className="hover:text-white transition-colors flex items-center gap-1 text-[#b9dcf2]"
                >
                  <span>SEO Services</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a
                  {...navLinkProps('pricing')}
                  className="hover:text-white transition-colors"
                >
                  SEO Pricing &amp; Packages
                </a>
              </li>
              <li>
                <a
                  {...navLinkProps('faq')}
                  className="hover:text-white transition-colors"
                >
                  FAQ
                </a>
              </li>
              <li>
                <a
                  {...navLinkProps('local-seo')}
                  className="hover:text-white transition-colors"
                >
                  Local SEO Services
                </a>
              </li>
              <li>
                <a
                  {...navLinkProps('link-building')}
                  className="hover:text-white transition-colors"
                >
                  Link Building Services
                </a>
              </li>
              <li>
                <a
                  {...navLinkProps('lead-generation')}
                  className="hover:text-white transition-colors"
                >
                  SEO Lead Generation
                </a>
              </li>
              <li>
                <a
                  {...navLinkProps('seo-tools')}
                  className="hover:text-white transition-colors"
                >
                  Tools & Tips
                </a>
              </li>
            </ul>
          </div>

          {/* Direct Contact Box */}
          <div className="md:col-span-4 space-y-3 bg-stone-900/80 p-5 rounded-2xl border border-stone-800">
            <h2 className="text-xs font-black uppercase tracking-wider text-[#b9dcf2]">Talk to us</h2>
            
            <p className="text-xs text-stone-400 leading-relaxed">
              Questions about SEO, a new website or our packages? Call any time, or send the form and we will get back to you.
            </p>

            <button
              type="button"
              onClick={() => onOpenReachOut('Footer Direct Consultation')}
              className="cta-navy w-full mt-2 font-extrabold text-xs py-2.5 rounded-xl flex items-center justify-center gap-2 ring-1 ring-white/20"
            >
              <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reach Out</span>
            </button>
            <a
              href={BUSINESS.telephoneHref}
              className="cta-navy w-full font-extrabold text-xs py-2.5 rounded-xl flex items-center justify-center gap-2 ring-1 ring-white/20"
            >
              <Phone className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Call {BUSINESS.telephoneDisplay}</span>
            </a>
          </div>

        </div>

        {/* Areas we serve: crawlable links to every city page */}
        <nav aria-labelledby="footer-areas-heading" className="pb-8 border-b border-stone-800">
          <h2 id="footer-areas-heading" className="text-xs font-black uppercase tracking-wider text-[#b9dcf2] mb-3">
            Areas we serve
          </h2>
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-xs">
            {CITY_LIST.map((c) => (
              <li key={c.slug}>
                <a {...navLinkProps(cityTab(c.slug))} className="hover:text-white transition-colors">
                  {c.city} SEO
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Copyright */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-stone-500">
          <div>
            © {new Date().getFullYear()} PGBlueprint. All rights reserved.
          </div>
          <div className="flex items-center gap-4">
            <a {...navLinkProps('privacy')} className="hover:text-stone-300">Privacy Policy</a>
            <span aria-hidden="true">•</span>
            <a {...navLinkProps('terms')} className="hover:text-stone-300">Terms of Service</a>
          </div>
        </div>

      </div>
    </footer>
  );
};
