import React, { useEffect, useRef, useState } from 'react';
import { Phone, MessageSquare, Menu, X } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { ActiveTab } from '../types';
import { navLinkProps } from '../navLink';

interface HeaderProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  onOpenReachOut: (subject?: string) => void;
  domainName: string;
}

/** Top tabs, in the order Ryan asked for. */
export const NAV_ITEMS: { tab: ActiveTab; label: string }[] = [
  { tab: 'preview', label: 'Home' },
  { tab: 'what-is-seo', label: 'What is SEO' },
  { tab: 'services', label: 'Services' },
  { tab: 'pricing', label: 'Service Packages' },
  { tab: 'seo-tools', label: 'Tools & Tips' },
  { tab: 'contact', label: 'Contact' },
];

export const Header: React.FC<HeaderProps> = ({ activeTab, setActiveTab, onOpenReachOut }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const burgerRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  const closeMenu = (returnFocus = true) => {
    setMenuOpen(false);
    if (returnFocus) burgerRef.current?.focus();
  };

  // Drawer behaviour: Escape closes, Tab stays inside, page does not scroll
  // behind it, and it closes itself if the window grows to desktop width.
  useEffect(() => {
    if (!menuOpen) return;
    const drawer = drawerRef.current;
    const first = drawer?.querySelector<HTMLElement>('a, button');
    first?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeMenu();
        return;
      }
      if (e.key !== 'Tab' || !drawer) return;
      const items = Array.from((drawer as HTMLElement).querySelectorAll('a, button')) as HTMLElement[];
      if (!items.length) return;
      const firstEl = items[0];
      const lastEl = items[items.length - 1];
      if (e.shiftKey && document.activeElement === firstEl) {
        e.preventDefault();
        lastEl.focus();
      } else if (!e.shiftKey && document.activeElement === lastEl) {
        e.preventDefault();
        firstEl.focus();
      }
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) closeMenu(false);
    };
    document.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [menuOpen]);

  const pill = (tab: ActiveTab, label: string, inDrawer = false) => {
    const link = navLinkProps(tab, setActiveTab);
    return (
      <a
        key={tab}
        href={link.href}
        onClick={(e) => {
          link.onClick(e);
          if (inDrawer) setMenuOpen(false);
        }}
        className="glass-pill"
        aria-current={activeTab === tab ? 'page' : undefined}
      >
        {label}
      </a>
    );
  };

  const home = navLinkProps('preview', setActiveTab);

  return (
    <>
      <header className="sticky top-0 z-50 bg-gradient-to-b from-white/95 to-[#f0f8fd]/90 backdrop-blur-md border-b border-[#dceaf3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-3 h-[72px] lg:h-20">
            {/* Logo */}
            <a {...home} className="flex items-center gap-3 text-left shrink-0 group" aria-label="PGBlueprint home">
              <div className="w-10 h-10 rounded-xl bg-[#6aaed9] text-white flex items-center justify-center font-extrabold text-lg shadow-sm group-hover:bg-[#4f97c6] transition-colors">
                P
              </div>
              <div>
                <span className="text-xl font-black text-stone-900 tracking-tight block leading-none">PGBlueprint</span>
                <span className="text-[10px] sm:text-[11px] font-bold text-[#4f97c6] tracking-widest uppercase block mt-1">
                  SEO &amp; Web Design &middot; Orange County
                </span>
              </div>
            </a>

            {/* Glass bubble tabs (desktop) */}
            <nav aria-label="Main" className="glass-nav hidden lg:flex">
              {NAV_ITEMS.map((n) => pill(n.tab, n.label))}
            </nav>

            {/* Contact actions, always the darkest thing in the header */}
            <div className="flex items-center gap-2">
              <a
                href={BUSINESS.telephoneHref}
                aria-label={`Call PGBlueprint at ${BUSINESS.telephoneDisplay}`}
                className="cta-navy flex items-center gap-2 text-sm font-extrabold rounded-full h-11 px-3 sm:px-4 shrink-0"
              >
                <Phone className="w-4 h-4" />
                <span className="hidden sm:inline xl:inline lg:hidden">{BUSINESS.telephoneDisplay}</span>
              </a>
              <button
                type="button"
                onClick={() => onOpenReachOut('General Inquiry')}
                className="cta-navy hidden sm:flex items-center gap-2 text-sm font-extrabold rounded-full h-11 px-4"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Reach Out</span>
              </button>
              <button
                ref={burgerRef}
                type="button"
                className="burger lg:hidden"
                aria-label="Open menu"
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
                onClick={() => setMenuOpen(true)}
              >
                <Menu className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Side panel for phones and tablets */}
      <div className="drawer-backdrop lg:hidden" data-open={menuOpen} onClick={() => closeMenu()} aria-hidden="true" />
      <div
        id="mobile-menu"
        ref={drawerRef}
        className="drawer lg:hidden"
        data-open={menuOpen}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        aria-hidden={!menuOpen}
      >
        <div className="flex items-center justify-between">
          <span className="text-sm font-black uppercase tracking-widest text-[#3a6b87]">Menu</span>
          <button type="button" className="burger" aria-label="Close menu" onClick={() => closeMenu()}>
            <X className="w-5 h-5" />
          </button>
        </div>
        <nav aria-label="Mobile" className="flex flex-col gap-2.5">
          {NAV_ITEMS.map((n) => pill(n.tab, n.label, true))}
          {pill('faq', 'FAQ', true)}
        </nav>
        <div className="mt-auto flex flex-col gap-2.5 pt-4">
          <a
            href={BUSINESS.telephoneHref}
            className="cta-navy flex items-center justify-center gap-2 rounded-full py-3.5 text-base font-black"
          >
            <Phone className="w-5 h-5" />
            Call {BUSINESS.telephoneDisplay}
          </a>
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              onOpenReachOut('Menu Inquiry');
            }}
            className="cta-navy flex items-center justify-center gap-2 rounded-full py-3 text-sm font-extrabold"
          >
            <MessageSquare className="w-4 h-4" />
            Reach Out
          </button>
          <p className="text-center text-xs text-stone-600">
            {BUSINESS.hours} &middot; Based in Orange County, California
          </p>
        </div>
      </div>
    </>
  );
};
