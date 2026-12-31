'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { nav, navCta } from '../../../data/site.mjs';

const SECTION_IDS = nav
  .filter((item) => item.href.startsWith('/#'))
  .map((item) => item.href.slice(2));
const MOBILE_BREAKPOINT = 900;
const SPY_OFFSET = 120;

export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState('');
  const toggleRef = useRef(null);
  const mobileMenuRef = useRef(null);

  const closeMenu = useCallback((restoreFocus) => {
    setOpen(false);
    if (restoreFocus) toggleRef.current?.focus({ preventScroll: true });
  }, []);

  // Mobile menu: body scroll lock, Escape to close, and close once the layout
  // switches to the desktop breakpoint. Focus returns to the toggle on Escape
  // and on link activation; on resize the toggle itself is hidden, so focus is
  // deliberately not moved to an invisible element.
  useEffect(() => {
    if (!open) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeMenu(true);
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= MOBILE_BREAKPOINT) closeMenu(false);
    };

    document.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [open, closeMenu]);

  // Move focus into the menu when it opens so keyboard and screen-reader
  // users are not left behind on the toggle.
  useEffect(() => {
    if (!open) return;
    const firstLink = mobileMenuRef.current?.querySelector('a');
    firstLink?.focus({ preventScroll: true });
  }, [open]);

  // Scroll spy across all homepage sections so highlights clear on intermediate sections.
  useEffect(() => {
    const ALL_SECTIONS = ['solutions', 'work', 'capabilities', 'workflows', 'engineering', 'lab', 'about', 'contact'];
    const updateActive = () => {
      let current = '';
      for (const id of ALL_SECTIONS) {
        const element = document.getElementById(id);
        if (!element) continue;
        if (element.getBoundingClientRect().top <= SPY_OFFSET) current = id;
      }
      setActiveId(SECTION_IDS.includes(current) ? current : '');
    };

    updateActive();
    window.addEventListener('scroll', updateActive, { passive: true });
    window.addEventListener('resize', updateActive);

    return () => {
      window.removeEventListener('scroll', updateActive);
      window.removeEventListener('resize', updateActive);
    };
  }, []);

  return (
    <header className="site-header">
      <div className="site-nav">
        <Link className="site-brand" href="/" aria-label="Aparna Pradhan, Document-to-Outcome Systems — home">
          <span className="site-brand-name">Aparna Pradhan</span>
          <span className="site-brand-sub">Document-to-Outcome Systems</span>
        </Link>

        <nav className="site-nav-links" aria-label="Primary">
          {nav.map((item) => {
            const isSection = item.href.startsWith('/#');
            const isCurrent = isSection
              ? pathname === '/' && activeId === item.href.slice(2)
              : pathname === item.href;

            return (
              <Link
                key={item.href}
                className="site-nav-link"
                href={item.href}
                aria-current={isCurrent ? (isSection ? 'location' : 'page') : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <Link className="site-nav-cta btn btn-primary btn-sm" href={navCta.href}>
          {navCta.label}
        </Link>

        <button
          ref={toggleRef}
          type="button"
          className="site-nav-toggle pill-btn"
          aria-expanded={open}
          aria-controls="site-mobile-menu"
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => (open ? closeMenu(true) : setOpen(true))}
        >
          {open ? <X size={20} strokeWidth={2} aria-hidden="true" /> : <Menu size={20} strokeWidth={2} aria-hidden="true" />}
        </button>
      </div>

      {open ? (
        <nav ref={mobileMenuRef} id="site-mobile-menu" className="site-mobile-menu" aria-label="Mobile">
          {nav.map((item) => {
            const isSection = item.href.startsWith('/#');
            const isCurrent = isSection
              ? pathname === '/' && activeId === item.href.slice(2)
              : pathname === item.href;

            return (
              <Link
                key={item.href}
                className="site-mobile-link"
                href={item.href}
                aria-current={isCurrent ? (isSection ? 'location' : 'page') : undefined}
                onClick={() => closeMenu(true)}
              >
                {item.label}
              </Link>
            );
          })}
          <Link className="site-mobile-link" href={navCta.href} onClick={() => closeMenu(true)}>
            {navCta.label}
          </Link>
        </nav>
      ) : null}
    </header>
  );
}
