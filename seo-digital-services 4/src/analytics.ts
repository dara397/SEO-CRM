/**
 * Google Analytics 4, loaded only after the visitor accepts cookies.
 *
 * GA_MEASUREMENT_ID is intentionally empty: PGBlueprint has no GA4 property
 * yet. Set it (or VITE_GA_ID) once one exists; until then nothing loads and the
 * cookie banner stays hidden.
 */
export const GA_MEASUREMENT_ID: string =
  (import.meta.env.VITE_GA_ID as string | undefined) || '';

const CONSENT_KEY = 'pgb-cookie-consent';

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export const getConsent = (): 'granted' | 'denied' | null => {
  try {
    const v = localStorage.getItem(CONSENT_KEY);
    return v === 'granted' || v === 'denied' ? v : null;
  } catch {
    return null;
  }
};

export const setConsent = (v: 'granted' | 'denied') => {
  try {
    localStorage.setItem(CONSENT_KEY, v);
  } catch {
    /* private mode */
  }
  if (v === 'granted') loadAnalytics();
};

let loaded = false;
export const loadAnalytics = () => {
  if (loaded || !GA_MEASUREMENT_ID || typeof window === 'undefined') return;
  loaded = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', GA_MEASUREMENT_ID);
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
  document.head.appendChild(s);

  // Count taps on any phone link as a lead event.
  document.addEventListener('click', (e) => {
    const a = (e.target as HTMLElement | null)?.closest?.('a[href^="tel:"]');
    if (a) window.gtag?.('event', 'call_click', { link_url: a.getAttribute('href') });
  });
};

export const trackEvent = (name: string, params: Record<string, unknown> = {}) => {
  window.gtag?.('event', name, params);
};
