import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import type { InquiryDraft, SocialLinks, StudioInquiry } from '../types/studio';
import { sanitizeExternalUrl, validateInquiry } from '../utils/studioLogic';
import { RevealSection } from './RevealSection';

interface ContactSectionProps {
  links: SocialLinks;
  onSubmitInquiry: (inquiry: StudioInquiry) => void;
  onOpenManager: () => void;
}

const EMPTY_FORM: InquiryDraft = {
  name: '',
  email: '',
  topic: 'Music Production',
  message: '',
};

export function ContactSection({
  links,
  onSubmitInquiry,
  onOpenManager,
}: ContactSectionProps) {
  const [form, setForm] = useState<InquiryDraft>(EMPTY_FORM);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const validation = validateInquiry(form);
    if (!validation.valid) {
      setErrors(validation.errors);
      setSubmitted(false);
      return;
    }

    onSubmitInquiry({
      id: `inq-${Date.now()}`,
      name: form.name.trim(),
      email: form.email.trim(),
      topic: form.topic,
      message: form.message.trim(),
      createdAt: new Date().toISOString().slice(0, 10),
    });

    setForm(EMPTY_FORM);
    setErrors({});
    setSubmitted(true);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(links.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const socialItems = [
    { label: 'YouTube', href: sanitizeExternalUrl(links.youtube) },
    { label: 'Spotify', href: sanitizeExternalUrl(links.spotify) },
    { label: 'Facebook', href: sanitizeExternalUrl(links.facebook) },
    { label: 'Instagram', href: sanitizeExternalUrl(links.instagram) },
  ];

  return (
    <>
      <RevealSection id="contact" className="border-b border-line py-16 sm:py-24">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5 space-y-6">
            <p className="font-mono text-xs tabular-nums text-accent">
              Section 06 · Thoughts? Questions? Feedback?
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-ink leading-[1.02]">
              We value your input
            </h2>
            <p className="text-base text-muted leading-relaxed max-w-[46ch]">
              Reach out to book a recording session, collaborate on a VFX release, produce a short
              Facebook video campaign, or share feedback on the studio deck.
            </p>

            <div className="pt-4 border-t border-line space-y-3">
              <p className="font-mono text-xs text-muted">Direct Studio Contact</p>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${links.email}`}
                  className="inline-flex items-center gap-2 font-display text-lg sm:text-xl font-bold text-ink hover:text-accent transition-colors break-all"
                >
                  <Mail className="h-5 w-5 text-accent shrink-0" aria-hidden="true" />
                  {links.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email"
                  className="inline-flex items-center gap-1.5 h-9 px-3 rounded-lg border border-line bg-surface text-xs font-medium text-ink hover:border-accent cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      Copy
                    </>
                  )}
                </button>
              </div>
              <p className="text-xs text-muted">
                Alex Shreesh Music Studio · AKA ALEX · {links.website || 'WWW.ALEX'}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-2xl border border-line bg-surface p-6 sm:p-8">
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="contact-name" className="block text-sm font-medium text-ink">
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, name: e.target.value }));
                      if (errors.name) setErrors((prev) => ({ ...prev, name: '' }));
                    }}
                    placeholder="Your name"
                    className="w-full h-11 px-3.5 rounded-xl bg-canvas border border-line text-sm text-ink placeholder:text-muted/70 focus:border-accent focus:outline-none"
                  />
                  {errors.name && (
                    <p role="alert" className="text-xs text-accent font-medium">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-email" className="block text-sm font-medium text-ink">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, email: e.target.value }));
                      if (errors.email) setErrors((prev) => ({ ...prev, email: '' }));
                    }}
                    placeholder="you@example.com"
                    className="w-full h-11 px-3.5 rounded-xl bg-canvas border border-line text-sm text-ink placeholder:text-muted/70 focus:border-accent focus:outline-none"
                  />
                  {errors.email && (
                    <p role="alert" className="text-xs text-accent font-medium">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="contact-topic" className="block text-sm font-medium text-ink">
                  Project Type
                </label>
                <select
                  id="contact-topic"
                  value={form.topic}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      topic: e.target.value as StudioInquiry['topic'],
                    }))
                  }
                  className="w-full h-11 px-3.5 rounded-xl bg-canvas border border-line text-sm text-ink focus:border-accent focus:outline-none"
                >
                  <option value="Music Production">Music Production</option>
                  <option value="VFX & Animation">VFX & Animation</option>
                  <option value="Short FB Video">Short FB Video & Reels</option>
                  <option value="Ad Design">Ad Design & Campaign</option>
                  <option value="General Feedback">General Feedback</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="contact-message" className="block text-sm font-medium text-ink">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={form.message}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, message: e.target.value }));
                    if (errors.message) setErrors((prev) => ({ ...prev, message: '' }));
                  }}
                  placeholder="Tell us about your track, video idea, ad campaign, or feedback."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-canvas border border-line text-sm text-ink placeholder:text-muted/70 focus:border-accent focus:outline-none resize-y"
                />
                {errors.message && (
                  <p role="alert" className="text-xs text-accent font-medium">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center h-11 px-6 rounded-xl bg-accent text-accent-ink text-sm font-semibold hover:opacity-90 transition-opacity cursor-pointer"
                >
                  Send Message
                </button>
                {submitted && (
                  <p role="status" className="text-sm text-ink font-medium inline-flex items-center gap-2">
                    <Check className="h-4 w-4 text-accent" aria-hidden="true" />
                    Saved to Studio Manager Inbox.
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </RevealSection>

      {/* Quiet Editorial Footer */}
      <footer className="py-10 sm:py-12">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-1">
            <p className="font-display text-lg font-extrabold tracking-tight text-ink">
              Alex Shreesh Music Studio
            </p>
            <p className="text-xs text-muted font-mono">
              AKA ALEX MUSIC · {links.website || 'WWW.ALEX'} · {links.email}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted">
            {socialItems.map((item) => (
              <a
                key={item.label}
                href={item.href ?? '#contact'}
                target={item.href ? '_blank' : undefined}
                rel={item.href ? 'noopener noreferrer' : undefined}
                className="inline-flex items-center gap-1 hover:text-ink transition-colors"
              >
                {item.label}
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ))}
            <button
              type="button"
              onClick={onOpenManager}
              className="hover:text-ink transition-colors cursor-pointer"
            >
              Studio Manager
            </button>
          </div>
        </div>
      </footer>
    </>
  );
}
