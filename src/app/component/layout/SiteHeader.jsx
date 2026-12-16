'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { nav, navCta } from '../../../data/site.mjs';

const SECTION_IDS = nav.map((item) => item.href.replace('#', ''));
const MOBILE_BREAKPOINT = 900;
const SPY_OFFSET = 120;

export default function SiteHeader() {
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

  // Scroll spy for the four in-page nav destinations only.
  useEffect(() => {
    const updateActive = () => {
      let current = '';
      for (const id of SECTION_IDS) {
        const element = document.getElementById(id);
        if (!element) continue;
        if (element.getBoundingClientRect().top <= SPY_OFFSET) current = id;
      }
      setActiveId(current);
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
        <Link className="site-brand" href="/" aria-label="Aparna Pradhan, AI workflow systems — home">
          <span className="site-brand-name">Aparna Pradhan</span>
          <span className="site-brand-sub">AI workflow systems</span>
        </Link>

        <nav className="site-nav-links" aria-label="Primary">
          {nav.map((item) => (
            <a
              key={item.href}
              className="site-nav-link"
              href={item.href}
              aria-current={activeId === item.href.slice(1) ? 'location' : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a className="site-nav-cta btn btn-primary btn-sm" href={navCta.href}>
          {navCta.label}
        </a>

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
          {nav.map((item) => (
            <a
              key={item.href}
              className="site-mobile-link"
              href={item.href}
              aria-current={activeId === item.href.slice(1) ? 'location' : undefined}
              onClick={() => closeMenu(true)}
            >
              {item.label}
            </a>
          ))}
          <a className="site-mobile-link" href={navCta.href} onClick={() => closeMenu(true)}>
            {navCta.label}
          </a>
        </nav>
      ) : null}
    </header>
  );
}
