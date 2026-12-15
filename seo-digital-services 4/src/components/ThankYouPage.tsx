import React from 'react';
import { CheckCircle2, Phone } from 'lucide-react';
import { ActiveTab } from '../types';
import { BUSINESS } from '../data/business';
import { navLinkProps } from '../navLink';

interface ThankYouPageProps {
  setActiveTab: (tab: ActiveTab) => void;
}

/** Shown after the Reach Out form sends. noindex; also the GA4 lead conversion page. */
export const ThankYouPage: React.FC<ThankYouPageProps> = ({ setActiveTab }) => (
  <div className="max-w-2xl mx-auto px-4 sm:px-6 py-20 text-center">
    <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center">
      <CheckCircle2 className="w-10 h-10" aria-hidden="true" />
    </div>
    <h1 className="text-3xl sm:text-4xl font-black text-stone-900 mt-6">Thanks, we got your message</h1>
    <p className="text-stone-600 mt-3 leading-relaxed">
      We will review your website and get back to you shortly. If it is urgent, call us now.
    </p>
    <div className="mt-8 flex flex-wrap justify-center gap-3">
      <a href={BUSINESS.telephoneHref} className="cta-navy font-black px-6 py-3.5 rounded-xl flex items-center gap-2">
        <Phone className="w-4 h-4" aria-hidden="true" />
        Call {BUSINESS.telephoneDisplay}
      </a>
      <a
        {...navLinkProps('faq', setActiveTab)}
        className="bg-[#e6f3fa] hover:bg-[#d8ecf7] border border-[#cbe3f1] text-[#3a6b87] font-extrabold px-6 py-3.5 rounded-xl"
      >
        Read the FAQ
      </a>
    </div>
  </div>
);
