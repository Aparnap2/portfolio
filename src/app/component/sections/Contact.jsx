'use client';

import { useState } from 'react';
import { Check, Copy, Github, Linkedin } from 'lucide-react';
import { socials } from '../../../data/site.mjs';

const SOCIAL_URLS = Object.fromEntries(socials.map((social) => [social.label, social.href]));

const INITIAL_FORM = {
  mode: 'project',
  name: '',
  email: '',
  company: '',
  website: '',
  role: '',
  problem: '',
  systems: '',
  outcome: '',
  budget: '',
  timeline: '',
};

const BUDGET_OPTIONS = [
  'Under $10k (Workflow assessment / prototype)',
  '$10k – $25k',
  '$25k – $50k',
  '$50k+',
];

const TIMELINE_OPTIONS = [
  'Immediate (this month)',
  '1 – 3 months',
  'Exploring for next quarter',
];

export default function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [brief, setBrief] = useState('');
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  function updateField(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (error) setError('');
    if (copied) setCopied(false);
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.problem.trim()) {
      setError('Please provide your name, work email, and the business problem you want to solve.');
      return;
    }

    const heading =
      form.mode === 'assessment'
        ? 'REQUEST: WORKFLOW ASSESSMENT'
        : 'PROJECT INQUIRY: AI SYSTEMS ENGINEERING';

    const lines = [
      heading,
      `Name: ${form.name.trim()}`,
      `Work Email: ${form.email.trim()}`,
      form.company.trim() ? `Company: ${form.company.trim()}` : null,
      form.website.trim() ? `Website: ${form.website.trim()}` : null,
      form.role.trim() ? `Role: ${form.role.trim()}` : null,
      `Business Problem: ${form.problem.trim()}`,
      form.systems.trim() ? `Existing Systems: ${form.systems.trim()}` : null,
      form.outcome.trim() ? `Expected Outcome: ${form.outcome.trim()}` : null,
      form.budget ? `Budget Range: ${form.budget}` : null,
      form.timeline ? `Timeline: ${form.timeline}` : null,
    ].filter(Boolean);

    setBrief(lines.join('\n'));
    setError('');
  }

  async function handleCopy() {
    if (!brief || typeof navigator === 'undefined' || !navigator.clipboard) return;
    await navigator.clipboard.writeText(brief);
    setCopied(true);
  }

  return (
    <section id="contact" className="section-shell" aria-labelledby="contact-heading">
      <div className="contact-panel">
        <p className="section-kicker">Start a conversation</p>
        <h2 id="contact-heading" className="contact-heading">
          Discuss your AI project
        </h2>
        <p className="contact-copy">
          Tell me how the workflow operates today, which systems are involved, and what outcome
          matters. I&apos;ll assess whether a bounded AI system makes engineering and commercial
          sense.
        </p>

        <div className="inquiry-mode" role="group" aria-label="Inquiry type">
          <button
            type="button"
            className={`inquiry-tab${form.mode === 'project' ? ' is-active' : ''}`}
            onClick={() => updateField('mode', 'project')}
          >
            Discuss your AI project
          </button>
          <button
            type="button"
            className={`inquiry-tab${form.mode === 'assessment' ? ' is-active' : ''}`}
            onClick={() => updateField('mode', 'assessment')}
          >
            Request a workflow assessment
          </button>
        </div>

        <form className="inquiry-form" onSubmit={handleSubmit} noValidate>
          <div className="inquiry-grid">
            <label className="inquiry-field">
              <span>Name *</span>
              <input
                type="text"
                required
                placeholder="Jane Doe"
                value={form.name}
                onChange={(e) => updateField('name', e.target.value)}
              />
            </label>
            <label className="inquiry-field">
              <span>Work email *</span>
              <input
                type="email"
                required
                placeholder="jane@company.com"
                value={form.email}
                onChange={(e) => updateField('email', e.target.value)}
              />
            </label>
            <label className="inquiry-field">
              <span>Company</span>
              <input
                type="text"
                placeholder="Acme Operations"
                value={form.company}
                onChange={(e) => updateField('company', e.target.value)}
              />
            </label>
            <label className="inquiry-field">
              <span>Website</span>
              <input
                type="url"
                placeholder="https://company.com"
                value={form.website}
                onChange={(e) => updateField('website', e.target.value)}
              />
            </label>
            <label className="inquiry-field">
              <span>Role</span>
              <input
                type="text"
                placeholder="COO, Head of Operations, CTO"
                value={form.role}
                onChange={(e) => updateField('role', e.target.value)}
              />
            </label>
            <label className="inquiry-field">
              <span>Existing systems</span>
              <input
                type="text"
                placeholder="e.g. HubSpot, NetSuite, Postgres, Slack"
                value={form.systems}
                onChange={(e) => updateField('systems', e.target.value)}
              />
            </label>
            <label className="inquiry-field">
              <span>Budget range</span>
              <select value={form.budget} onChange={(e) => updateField('budget', e.target.value)}>
                <option value="">Select range</option>
                {BUDGET_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </label>
            <label className="inquiry-field">
              <span>Timeline</span>
              <select value={form.timeline} onChange={(e) => updateField('timeline', e.target.value)}>
                <option value="">Select timeline</option>
                {TIMELINE_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <label className="inquiry-field">
            <span>Business problem *</span>
            <textarea
              rows={3}
              required
              placeholder="Describe the manual workflow, document bottleneck, or integration gap."
              value={form.problem}
              onChange={(e) => updateField('problem', e.target.value)}
            />
          </label>

          <label className="inquiry-field">
            <span>Expected outcome</span>
            <input
              type="text"
              placeholder="e.g. Automated reconciliation with human sign-off on exceptions"
              value={form.outcome}
              onChange={(e) => updateField('outcome', e.target.value)}
            />
          </label>

          {error ? (
            <p className="inquiry-error" role="alert">
              {error}
            </p>
          ) : null}

          <div className="contact-actions">
            <button type="submit" className="btn btn-primary btn-lg">
              {form.mode === 'assessment'
                ? 'Generate Workflow Assessment Brief'
                : 'Generate Project Brief'}
            </button>
            <a
              className="btn btn-secondary btn-lg"
              href={SOCIAL_URLS.LinkedIn}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Linkedin size={18} strokeWidth={2} aria-hidden="true" />
              Message on LinkedIn
            </a>
          </div>
        </form>

        {brief ? (
          <div className="inquiry-brief" aria-live="polite">
            <div className="inquiry-brief-head">
              <strong>Ready to send — copy this brief into LinkedIn</strong>
              <button type="button" className="btn btn-ghost btn-sm" onClick={handleCopy}>
                {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                {copied ? 'Copied' : 'Copy brief'}
              </button>
            </div>
            <pre>{brief}</pre>
          </div>
        ) : null}

        <div className="contact-links">
          <a href={SOCIAL_URLS.LinkedIn} target="_blank" rel="noopener noreferrer">
            <Linkedin size={16} strokeWidth={2} aria-hidden="true" />
            LinkedIn
          </a>
          <a href={SOCIAL_URLS.GitHub} target="_blank" rel="noopener noreferrer">
            <Github size={16} strokeWidth={2} aria-hidden="true" />
            GitHub
          </a>
          <span>Direct email available on request.</span>
        </div>
      </div>
    </section>
  );
}
