import Link from 'next/link';
import { Github, Linkedin } from 'lucide-react';
import { socials } from '../../data/site.mjs';

const SOCIAL_URLS = Object.fromEntries(socials.map((social) => [social.label, social.href]));

const SECTION_LINKS = [
  { label: 'Solutions', href: '/solutions' },
  { label: 'Services', href: '/services' },
  { label: 'Work', href: '/#work' },
  { label: 'Engineering', href: '/#engineering' },
  { label: 'Process', href: '/process' },
  { label: 'About', href: '/#about' },
];

export const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <p>© {year} Aparna Pradhan · AI Systems Engineering Studio</p>

        <nav className="site-footer-links" aria-label="Footer">
          {SECTION_LINKS.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
          <a href={SOCIAL_URLS.LinkedIn} target="_blank" rel="noopener noreferrer">
            <Linkedin size={16} strokeWidth={2} aria-hidden="true" />
            LinkedIn
          </a>
          <a href={SOCIAL_URLS.GitHub} target="_blank" rel="noopener noreferrer">
            <Github size={16} strokeWidth={2} aria-hidden="true" />
            GitHub
          </a>
        </nav>
      </div>
    </footer>
  );
};
