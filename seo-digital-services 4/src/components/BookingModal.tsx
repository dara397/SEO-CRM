import React, { useState, useEffect } from 'react';
import { X, CheckCircle2, Send, ShieldCheck, Sparkles, Loader2, AlertCircle } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { ContactInquiry } from '../types';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialSubject?: string;
  /** Called after Formspree accepts the message; App sends the visitor to /thank-you. */
  onSuccess?: () => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
  initialSubject = 'General SEO Inquiry',
  onSuccess,
}) => {
  const [formData, setFormData] = useState<ContactInquiry>({
    fullName: '',
    email: '',
    phone: '',
    websiteUrl: '',
    selectedPlanOrAddon: initialSubject,
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Formspree endpoint that receives contact-form inquiries.
  // Defaults to the live form; override via VITE_FORMSPREE_ENDPOINT if needed.
  const FORMSPREE_ENDPOINT =
    (import.meta.env.VITE_FORMSPREE_ENDPOINT as string | undefined) ||
    'https://formspree.io/f/mlgqzoog';

  useEffect(() => {
    if (initialSubject) {
      setFormData(prev => ({ ...prev, selectedPlanOrAddon: initialSubject }));
    }
  }, [initialSubject]);

  // Escape closes the dialog, matching the mobile menu.
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      if (!FORMSPREE_ENDPOINT) {
        throw new Error(
          `The form is not available right now. Please call ${BUSINESS.telephoneDisplay} and we will help you right away.`
        );
      }

      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formData.fullName,
          email: formData.email,
          phone: formData.phone,
          website: formData.websiteUrl,
          subject: formData.selectedPlanOrAddon,
          message: formData.message,
          _subject: `New website inquiry: ${formData.selectedPlanOrAddon}`,
        }),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => null);
        const message =
          data?.errors?.map((err: { message: string }) => err.message).join(', ') ||
          'Your message could not be sent. Please try again in a moment.';
        throw new Error(message);
      }

      setSubmitted(true);
      if (onSuccess) {
        setFormData(prev => ({ ...prev, fullName: '', email: '', phone: '', websiteUrl: '', message: '' }));
        setSubmitted(false);
        onSuccess();
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setError(null);
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      websiteUrl: '',
      selectedPlanOrAddon: initialSubject,
      message: '',
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/60 backdrop-blur-xs"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="reach-out-title"
        className="relative w-full max-w-xl max-h-[92vh] overflow-y-auto bg-white border border-[#dceaf3] rounded-3xl shadow-2xl"
      >
        
        {/* Top Header */}
        <div className="bg-[#1b2730] text-white p-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#6aaed9] text-white flex items-center justify-center font-black text-base shadow-sm" aria-hidden="true">
              P
            </div>
            <div>
              <h2 id="reach-out-title" className="text-lg font-black tracking-tight">Reach Out to PGBlueprint</h2>
              <p className="text-xs text-stone-300">Free SEO audit &amp; quote &middot; Orange County, CA</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="p-2 text-stone-400 hover:text-white rounded-xl hover:bg-stone-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8">
          {submitted ? (
            <div className="py-8 text-center space-y-5">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center shadow-xs">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div className="space-y-2">
                <h4 className="text-2xl font-black text-stone-900">Thank You For Reaching Out!</h4>
                <p className="text-stone-600 text-sm max-w-md mx-auto leading-relaxed">
                  We have received your message regarding <strong className="text-stone-900">{formData.selectedPlanOrAddon}</strong>. We will review your website and get back to you shortly. For anything urgent, call {BUSINESS.telephoneDisplay}.
                </p>
              </div>

              <div className="bg-[#f5fbfe] border border-[#dceaf3] p-4 rounded-2xl max-w-md mx-auto text-xs text-stone-700 space-y-1 text-center">
                <div className="font-extrabold text-stone-900">Inquiry Received</div>
                <div>We will reach out by phone or email, whichever you prefer.</div>
              </div>

              <button
                type="button"
                onClick={handleReset}
                className="cta-navy font-extrabold px-8 py-3 rounded-xl text-sm"
              >
                Close & Return
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              
              <div className="bg-[#eef7fc] border border-[#d8ecf7] p-3 rounded-xl flex items-center gap-2 text-xs text-[#3a6b87] font-medium">
                <Sparkles className="w-4 h-4 text-[#6aaed9] shrink-0" />
                <span>Subject: <strong>{formData.selectedPlanOrAddon}</strong></span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="bm-name" className="block text-xs font-bold text-stone-700 mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    autoComplete="name"
                    id="bm-name"
                    name="fullName"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder="e.g. Sarah Jenkins"
                    className="w-full px-3.5 py-2.5 bg-[#f5fbfe] border border-[#dceaf3] rounded-xl text-xs text-stone-900 focus:outline-none focus:border-[#6aaed9] focus:bg-white"
                  />
                </div>

                <div>
                  <label htmlFor="bm-email" className="block text-xs font-bold text-stone-700 mb-1">Email *</label>
                  <input
                    type="email"
                    required
                    autoComplete="email"
                    id="bm-email"
                    name="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="sarah@yourcompany.com"
                    className="w-full px-3.5 py-2.5 bg-[#f5fbfe] border border-[#dceaf3] rounded-xl text-xs text-stone-900 focus:outline-none focus:border-[#6aaed9] focus:bg-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="bm-phone" className="block text-xs font-bold text-stone-700 mb-1">Phone Number *</label>
                  <input
                    type="tel"
                    required
                    autoComplete="tel"
                    id="bm-phone"
                    name="phone"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="(555) 000-0000"
                    className="w-full px-3.5 py-2.5 bg-[#f5fbfe] border border-[#dceaf3] rounded-xl text-xs text-stone-900 focus:outline-none focus:border-[#6aaed9] focus:bg-white"
                  />
                </div>

                <div>
                  <label htmlFor="bm-site" className="block text-xs font-bold text-stone-700 mb-1">Your Website URL</label>
                  <input
                    type="url"
                    id="bm-site"
                    name="websiteUrl"
                    value={formData.websiteUrl}
                    onChange={(e) => setFormData({ ...formData, websiteUrl: e.target.value })}
                    placeholder="https://yourwebsite.com"
                    className="w-full px-3.5 py-2.5 bg-[#f5fbfe] border border-[#dceaf3] rounded-xl text-xs text-stone-900 focus:outline-none focus:border-[#6aaed9] focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="bm-msg" className="block text-xs font-bold text-stone-700 mb-1">What do you need help with?</label>
                <textarea
                  rows={3}
                  id="bm-msg"
                    name="message"
                    value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Your business, the cities you serve, and what you want more of (calls, a new website, Google Maps rankings)..."
                  className="w-full px-3.5 py-2.5 bg-[#f5fbfe] border border-[#dceaf3] rounded-xl text-xs text-stone-900 focus:outline-none focus:border-[#6aaed9] focus:bg-white resize-none"
                />
              </div>

              {error && (
                <div role="alert" className="flex items-start gap-2 bg-red-50 border border-red-200 text-red-800 text-xs p-3 rounded-xl">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    {error} You can also call{' '}
                    <a href={BUSINESS.telephoneHref} className="font-extrabold text-[#0b1d3a] underline">{BUSINESS.telephoneDisplay}</a>.
                  </span>
                </div>
              )}

              <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-stone-100">
                <div className="text-[11px] text-stone-500 flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  <span>We only use your details to answer you. No spam.</span>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  aria-busy={loading}
                  className="cta-navy w-full sm:w-auto font-extrabold text-xs px-7 py-3 rounded-xl flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-wait"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 spin" aria-hidden="true" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5" />
                      <span>Submit Reach Out Inquiry</span>
                    </>
                  )}
                </button>
              </div>

            </form>
          )}
        </div>

      </div>
    </div>
  );
};
