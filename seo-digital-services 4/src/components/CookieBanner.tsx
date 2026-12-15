import React, { useEffect, useState } from 'react';
import { GA_MEASUREMENT_ID, getConsent, setConsent, loadAnalytics } from '../analytics';
import { ActiveTab } from '../types';
import { navLinkProps } from '../navLink';

interface CookieBannerProps {
  setActiveTab: (tab: ActiveTab) => void;
}

/** Only shown when analytics is configured; the site sets no other cookies. */
export const CookieBanner: React.FC<CookieBannerProps> = ({ setActiveTab }) => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (!GA_MEASUREMENT_ID) return;
    const c = getConsent();
    if (c === 'granted') loadAnalytics();
    else if (c === null) setShow(true);
  }, []);

  if (!show) return null;

  const choose = (v: 'granted' | 'denied') => {
    setConsent(v);
    setShow(false);
  };

  return (
    <div
      role="region"
      aria-label="Cookie choices"
      className="fixed inset-x-3 bottom-20 md:bottom-4 md:left-auto md:right-4 md:max-w-sm z-40 bg-white border border-[#dceaf3] rounded-2xl shadow-xl p-4 text-sm text-stone-700"
    >
      <p>
        We use analytics cookies to see which pages help people find us. See our{' '}
        <a {...navLinkProps('privacy', setActiveTab)} className="font-bold text-[#0b1d3a] underline">
          privacy policy
        </a>
        .
      </p>
      <div className="mt-3 flex gap-2">
        <button type="button" onClick={() => choose('granted')} className="cta-navy font-bold px-4 py-2 rounded-lg">
          Accept
        </button>
        <button
          type="button"
          onClick={() => choose('denied')}
          className="font-bold px-4 py-2 rounded-lg border border-[#cbe3f1] text-[#3a6b87] hover:bg-[#eef7fc]"
        >
          Decline
        </button>
      </div>
    </div>
  );
};
