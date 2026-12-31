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
  '$1,000 – $2,000',
  '$2,000 – $3,000',
  '$3,000 – $4,000',
  '$4,000 – $5,000',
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

  async function handleSubmit(event) {
    event.preventDefault();
    if (!form.email.trim() || !form.problem.trim()) {
      setError('Add your work email and a short note on the workflow problem.');
      return;
    }

    const heading =
      form.mode === 'assessment'
        ? 'REQUEST: WORKFLOW ASSESSMENT'
        : 'PROJECT INQUIRY: AI SYSTEMS ENGINEERING';

    const lines = [
      heading,
      form.name.trim() ? `Name: ${form.name.trim()}` : null,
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

    const nextBrief = lines.join('\n');
    setBrief(nextBrief);
    setError('');

    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      try {
        await navigator.clipboard.writeText(nextBrief);
        setCopied(true);
      } catch {
        setCopied(false);
      }
    }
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
          Turn one messy process into a verified outcome
        </h2>
        <p className="contact-copy">
          Share your work email and the workflow bottleneck — WhatsApp photos, PDFs, emails,
          spreadsheets, or disconnected APIs. Takes 30 seconds.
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
              <span>Work email *</span>
              <input
                type="email"
                required
                placeholder="you@company.com"
                value={form.email}
                onChange={(e) => updateField('email', e.target.value)}
              />
            </label>
            <label className="inquiry-field">
              <span>Name</span>
              <input
                type="text"
                placeholder="Jane Doe"
                value={form.name}
                onChange={(e) => updateField('name', e.target.value)}
              />
            </label>
          </div>

          <label className="inquiry-field">
            <span>What workflow are you trying to automate? *</span>
            <textarea
              rows={3}
              required
              placeholder="e.g. Incoming vendor PDFs reconciled against ERP records with human approval."
              value={form.problem}
              onChange={(e) => updateField('problem', e.target.value)}
            />
          </label>

          <div className="inquiry-field">
            <span>Budget range (optional)</span>
            <div className="budget-bar" role="group" aria-label="Budget range">
              {BUDGET_OPTIONS.map((opt) => {
                const isSelected = form.budget === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    aria-pressed={isSelected}
                    className={`budget-option${isSelected ? ' is-active' : ''}`}
                    onClick={() => updateField('budget', isSelected ? '' : opt)}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>

          <details className="tech-details">
            <summary>Add company, existing systems &amp; timeline (optional)</summary>
            <div className="tech-body">
              <div className="inquiry-grid">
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
                  <span>Timeline</span>
                  <select
                    value={form.timeline}
                    onChange={(e) => updateField('timeline', e.target.value)}
                  >
                    <option value="">Select timeline</option>
                    {TIMELINE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="inquiry-field">
                  <span>Expected outcome</span>
                  <input
                    type="text"
                    placeholder="e.g. Faster processing with audit trail"
                    value={form.outcome}
                    onChange={(e) => updateField('outcome', e.target.value)}
                  />
                </label>
              </div>
            </div>
          </details>

          {error ? (
            <p className="inquiry-error" role="alert">
              {error}
            </p>
          ) : null}

          <div className="contact-actions">
            <button type="submit" className="btn btn-primary btn-lg">
              {form.mode === 'assessment'
                ? 'Prepare & Copy Assessment Brief'
                : 'Prepare & Copy Project Brief'}
            </button>
            <a
              className="btn btn-secondary btn-lg"
              href={SOCIAL_URLS.LinkedIn}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Linkedin size={18} strokeWidth={2} aria-hidden="true" />
              Message Directly on LinkedIn
            </a>
          </div>
        </form>

        {brief ? (
          <div className="inquiry-brief" aria-live="polite">
            <div className="inquiry-brief-head">
              <strong>
                {copied
                  ? 'Copied to clipboard — paste directly into LinkedIn'
                  : 'Ready to send — copy into LinkedIn'}
              </strong>
              <div className="inquiry-brief-actions">
                <button type="button" className="btn btn-ghost btn-sm" onClick={handleCopy}>
                  {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                  {copied ? 'Copied' : 'Copy brief'}
                </button>
                <a
                  className="btn btn-primary btn-sm"
                  href={SOCIAL_URLS.LinkedIn}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Linkedin size={14} aria-hidden="true" />
                  Open LinkedIn
                </a>
              </div>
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
