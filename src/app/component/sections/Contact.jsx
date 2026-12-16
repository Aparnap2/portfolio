import { Github, Linkedin } from 'lucide-react';
import { socials } from '../../../data/site.mjs';

const SOCIAL_URLS = Object.fromEntries(socials.map((social) => [social.label, social.href]));

export default function Contact() {
  return (
    <section id="contact" className="section-shell" aria-labelledby="contact-heading">
      <div className="contact-panel">
        <h2 id="contact-heading" className="contact-heading">
          Have a workflow that is still running on manual effort?
        </h2>
        <p className="contact-copy">
          Tell me how the process works today, where it breaks, and what you want to automate.
          I&apos;ll help assess whether a custom AI-powered system makes sense.
        </p>

        <div className="contact-actions">
          <a
            className="btn btn-primary btn-lg"
            href={SOCIAL_URLS.LinkedIn}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Linkedin size={18} strokeWidth={2} aria-hidden="true" />
            Discuss a Project on LinkedIn
          </a>
          <a
            className="btn btn-secondary btn-lg"
            href={SOCIAL_URLS.GitHub}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Github size={18} strokeWidth={2} aria-hidden="true" />
            View GitHub
          </a>
        </div>

        <div className="contact-links">
          <span>Email available on request.</span>
        </div>
      </div>
    </section>
  );
}
