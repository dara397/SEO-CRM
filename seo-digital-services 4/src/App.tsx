import React, { useState, useEffect, useCallback } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { WhatIsSeoSection } from './components/WhatIsSeoSection';
import { SeoServicesSection } from './components/SeoServicesSection';
import { PricingSection } from './components/PricingSection';
import { SeoToolsSection } from './components/SeoToolsSection';
import { BookingModal } from './components/BookingModal';
import { Footer } from './components/Footer';
import { LandingPage } from './components/LandingPage';
import { ContactPage } from './components/ContactPage';
import { HomeSections } from './components/HomeSections';
import { FaqPage } from './components/FaqPage';
import { LegalPage } from './components/LegalPage';
import { ThankYouPage } from './components/ThankYouPage';
import { CityPage } from './components/CityPage';
import { CITY_PAGES, CitySlug } from './data/cities';
import { CookieBanner } from './components/CookieBanner';
import { BUSINESS } from './data/business';
import { trackEvent } from './analytics';
import { Phone, MessageSquare } from 'lucide-react';
import { LANDING_PAGES } from './data/landingPages';
import { ActiveTab } from './types';
import { TAB_PATHS, PATH_TABS, SITE_ORIGIN, isCityTab } from './routes';
import { PAGE_TITLES, PAGE_DESCRIPTIONS, NOINDEX_TABS } from './seo';

/**
 * Resolve the active tab from a pathname.
 *
 * Takes the path as an argument (instead of reading window.location directly)
 * so the same component can render on the server during prerendering, where
 * there is no window object.
 */
const tabFromPath = (pathname?: string): ActiveTab => {
  const raw = pathname ?? (typeof window !== 'undefined' ? window.location.pathname : '/');
  const path = raw.replace(/\/+$/, '') || '/';
  return PATH_TABS[path] ?? 'preview';
};

interface AppProps {
  /** Set by the prerenderer; on the client the URL bar is the source of truth. */
  initialPath?: string;
}

export default function App({ initialPath }: AppProps = {}) {
  const [activeTab, setActiveTabState] = useState<ActiveTab>(() => tabFromPath(initialPath));
  const [isReachOutOpen, setIsReachOutOpen] = useState(false);
  const [reachOutSubject, setReachOutSubject] = useState('General Inquiry');

  const domainName = 'pgblueprint.com';

  // Navigate: update the URL and the visible page
  const setActiveTab = useCallback((tab: ActiveTab) => {
    if (window.location.pathname !== TAB_PATHS[tab]) {
      window.history.pushState({}, '', TAB_PATHS[tab]);
    }
    setActiveTabState(tab);
  }, []);

  // Handle browser back/forward buttons
  useEffect(() => {
    const onPopState = () => setActiveTabState(tabFromPath());

    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Scroll to top and update SEO tags (title, canonical, meta) per page
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = PAGE_TITLES[activeTab];

    const url = SITE_ORIGIN + TAB_PATHS[activeTab];
    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = url;

    const setMeta = (attr: string, key: string, content: string) => {
      let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };
    setMeta('name', 'description', PAGE_DESCRIPTIONS[activeTab]);
    setMeta('property', 'og:title', PAGE_TITLES[activeTab]);
    setMeta('property', 'og:description', PAGE_DESCRIPTIONS[activeTab]);
    setMeta('property', 'og:url', url);

    const robots = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
    if (NOINDEX_TABS.includes(activeTab)) setMeta('name', 'robots', 'noindex, follow');
    else if (robots) robots.remove();
  }, [activeTab]);

  const handleOpenReachOut = (subject: string = 'General Inquiry') => {
    setReachOutSubject(subject);
    setIsReachOutOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#f5fbfe] text-stone-900 flex flex-col font-sans selection:bg-[#4f97c6] selection:text-white pb-[72px] md:pb-0">
      
      {/* Top Sticky Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenReachOut={handleOpenReachOut}
        domainName={domainName}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {activeTab === 'preview' && (
          <>
            <Hero
              onGoToPackages={() => setActiveTab('pricing')}
              onGoToWhatIsSeo={() => setActiveTab('what-is-seo')}
              onGoToServices={() => setActiveTab('services')}
              onOpenReachOut={() => handleOpenReachOut('Hero Direct Inquiry')}
              domainName={domainName}
            />
            <HomeSections setActiveTab={setActiveTab} onOpenReachOut={handleOpenReachOut} />
          </>
        )}

        {activeTab === 'what-is-seo' && (
          <WhatIsSeoSection
            onGoToPackages={() => setActiveTab('pricing')}
            onOpenReachOut={handleOpenReachOut}
          />
        )}

        {activeTab === 'services' && (
          <SeoServicesSection
            onGoToPackages={() => setActiveTab('pricing')}
            onOpenReachOut={handleOpenReachOut}
            setActiveTab={setActiveTab}
          />
        )}

        {activeTab === 'pricing' && (
          <PricingSection
            onOpenReachOut={handleOpenReachOut}
            onGoToWhatIsSeo={() => setActiveTab('what-is-seo')}
            setActiveTab={setActiveTab}
          />
        )}

        {activeTab === 'seo-tools' && (
          <SeoToolsSection
            onOpenReachOut={handleOpenReachOut}
            onGoToWhatIsSeo={() => setActiveTab('what-is-seo')}
          />
        )}

        {activeTab === 'local-seo' && (
          <LandingPage
            data={LANDING_PAGES['local-seo']}
            onGoToPackages={() => setActiveTab('pricing')}
            onOpenReachOut={handleOpenReachOut}
            setActiveTab={setActiveTab}
          />
        )}

        {activeTab === 'link-building' && (
          <LandingPage
            data={LANDING_PAGES['link-building']}
            onGoToPackages={() => setActiveTab('pricing')}
            onOpenReachOut={handleOpenReachOut}
            setActiveTab={setActiveTab}
          />
        )}

        {activeTab === 'lead-generation' && (
          <LandingPage
            data={LANDING_PAGES['lead-generation']}
            onGoToPackages={() => setActiveTab('pricing')}
            onOpenReachOut={handleOpenReachOut}
            setActiveTab={setActiveTab}
          />
        )}

        {activeTab === 'contact' && (
          <ContactPage
            setActiveTab={setActiveTab}
            onOpenReachOut={handleOpenReachOut}
          />
        )}

        {activeTab === 'faq' && (
          <FaqPage setActiveTab={setActiveTab} onOpenReachOut={handleOpenReachOut} />
        )}

        {activeTab === 'privacy' && <LegalPage kind="privacy" />}
        {activeTab === 'terms' && <LegalPage kind="terms" />}
        {activeTab === 'thank-you' && <ThankYouPage setActiveTab={setActiveTab} />}
        {isCityTab(activeTab) && (
          <CityPage
            key={activeTab}
            data={CITY_PAGES[activeTab.slice('city-'.length) as CitySlug]}
            onOpenReachOut={handleOpenReachOut}
            setActiveTab={setActiveTab}
          />
        )}
      </main>

      {/* Sticky call + reach out bar on phones (hidden from 768px up) */}
      <div className="mobile-cta-bar" aria-label="Contact PGBlueprint">
        <a
          href={BUSINESS.telephoneHref}
          className="cta-navy font-black text-sm rounded-xl flex items-center justify-center gap-2 py-3"
        >
          <Phone className="w-4 h-4" aria-hidden="true" />
          Call {BUSINESS.telephoneDisplay}
        </a>
        <button
          type="button"
          onClick={() => handleOpenReachOut('Mobile Call Bar')}
          className="cta-navy font-extrabold text-sm rounded-xl flex items-center justify-center gap-2 py-3"
        >
          <MessageSquare className="w-4 h-4" aria-hidden="true" />
          Reach Out
        </button>
      </div>

      {/* Reach Out / Contact Form Modal */}
      <BookingModal
        isOpen={isReachOutOpen}
        onClose={() => setIsReachOutOpen(false)}
        initialSubject={reachOutSubject}
        onSuccess={() => {
          trackEvent('generate_lead', { form: 'reach_out', subject: reachOutSubject });
          setIsReachOutOpen(false);
          setActiveTab('thank-you');
        }}
      />

      <CookieBanner setActiveTab={setActiveTab} />

      {/* Footer */}
      <Footer
        setActiveTab={setActiveTab}
        onOpenReachOut={handleOpenReachOut}
      />

    </div>
  );
}
