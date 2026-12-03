import {Calendar, CheckCircle2, ExternalLink, Mail} from 'lucide-react';
import {FormEvent, useState} from 'react';
import {siteConfig} from '../config/siteConfig';
import {trackEvent} from '../utils/analytics';
import {
  ActionCtaLink,
  MotionArrow,
  PrimaryCtaButton,
  PrimaryCtaLink,
  SecondaryCtaLink,
} from './motion';
import {SocialIcon} from './SocialIcons';

interface StrategyCallWidgetProps {
  compact?: boolean;
}

export function StrategyCallWidget({compact = false}: StrategyCallWidgetProps) {
  const hasCalendly = Boolean(siteConfig.contact.calendlyUrl.trim());

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('Coach / Consultant');
  const [focusArea, setFocusArea] = useState('Strategic Content & Brand Development');
  const [context, setContext] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (!name.trim() || name.trim().length < 2) {
      nextErrors.name = 'Please enter your name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!context.trim() || context.trim().length < 12) {
      nextErrors.context =
        'Please share a brief note on your expertise or communication challenge.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    trackEvent('strategy_call_submit', {
      role,
      focusArea,
    });
    setSubmitted(true);
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(`Strategy Call Request — ${name || 'Prospective Client'}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nRole: ${role}\nFocus Area: ${focusArea}\n\nContext:\n${context}`
    );
    return `mailto:${siteConfig.contact.email}?subject=${subject}&body=${body}`;
  };

  const buildWhatsappHref = () => {
    const text = encodeURIComponent(
      `Hello Gabriel, my name is ${name || 'a prospective client'} (${role}). I would like to book a Strategy Call regarding ${focusArea}. ${context}`
    );
    return `${siteConfig.contact.whatsappUrl}?text=${text}`;
  };

  if (hasCalendly) {
    return (
      <div className="rounded-lg border border-white/15 bg-[#162038] p-6 sm:p-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#C89B3C]">
              Direct Scheduling
            </p>
            <h3 className="mt-1 text-lg font-bold text-[#F8FAFC]">
              Book Your Strategy Call
            </h3>
          </div>
          <PrimaryCtaLink
            href={siteConfig.contact.calendlyUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackEvent('cta_click', {
                location: 'strategy_widget',
                label: 'Open Calendly External',
              })
            }
            className="inline-flex items-center gap-2 rounded bg-[#C89B3C] px-4 py-2 text-xs font-semibold text-[#0F172A] transition-colors duration-200 hover:bg-[#DFB963]"
          >
            <span>Open Scheduler</span>
            <MotionArrow>
              <ExternalLink className="h-3.5 w-3.5" />
            </MotionArrow>
          </PrimaryCtaLink>
        </div>
        <div className="overflow-hidden rounded border border-white/10 bg-[#0F172A]">
          <iframe
            title="Schedule Strategy Call with Gabriel Kibali"
            src={siteConfig.contact.calendlyUrl}
            className="h-[580px] w-full border-0"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-white/15 bg-[#162038] p-6 sm:p-8">
      {submitted ? (
        <div role="status" aria-live="polite" className="py-4">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#C89B3C]" />
            <div>
              <h3 className="text-xl font-bold text-[#F8FAFC]">
                Strategy Call Brief Received
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Thank you, {name}. Your communication brief has been prepared for{' '}
                <span className="font-medium text-[#F8FAFC]">{focusArea}</span>.
                Confirm directly via Selar, WhatsApp, or email below.
              </p>

              <div className="mt-6 rounded border border-white/10 bg-[#0F172A] p-4 text-xs text-slate-300 space-y-1.5">
                <p>
                  <span className="text-slate-400">Name:</span> {name}
                </p>
                <p>
                  <span className="text-slate-400">Email:</span> {email}
                </p>
                <p>
                  <span className="text-slate-400">Profile:</span> {role}
                </p>
                <p>
                  <span className="text-slate-400">Primary Focus:</span> {focusArea}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <PrimaryCtaLink
                  href={siteConfig.contact.selarStrategyCallUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded bg-[#C89B3C] px-5 py-2.5 text-xs font-semibold text-[#0F172A] transition-colors duration-200 hover:bg-[#DFB963]"
                >
                  <span>{siteConfig.contact.selarStrategyCallLabel}</span>
                  <MotionArrow>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </MotionArrow>
                </PrimaryCtaLink>
                <SecondaryCtaLink
                  href={buildWhatsappHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded border border-white/20 px-4 py-2.5 text-xs font-semibold text-[#F8FAFC] transition-colors duration-200 hover:border-[#C89B3C] hover:text-[#C89B3C]"
                >
                  <SocialIcon name="whatsapp" className="h-3.5 w-3.5 text-[#C89B3C]" />
                  <span>Send via WhatsApp</span>
                </SecondaryCtaLink>
                <SecondaryCtaLink
                  href={buildMailtoHref()}
                  className="inline-flex items-center gap-2 rounded border border-white/20 px-4 py-2.5 text-xs font-semibold text-[#F8FAFC] transition-colors duration-200 hover:border-[#C89B3C] hover:text-[#C89B3C]"
                >
                  <Mail className="h-3.5 w-3.5 text-[#C89B3C]" />
                  <span>Send via Email</span>
                </SecondaryCtaLink>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setEmail('');
                    setContext('');
                  }}
                  className="cursor-pointer px-2 py-2 text-xs font-medium text-slate-300 underline decoration-white/20 underline-offset-4 hover:text-[#F8FAFC]"
                >
                  Edit Brief
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#C89B3C]">
                Strategy Call Request
              </p>
              <h3 className="mt-1 text-lg font-bold text-[#F8FAFC]">
                Prepare Your Conversation
              </h3>
            </div>
            <Calendar className="h-5 w-5 shrink-0 text-[#C89B3C]" aria-hidden="true" />
          </div>

          <div className={`grid gap-4 ${compact ? 'sm:grid-cols-2' : 'sm:grid-cols-2'}`}>
            <div>
              <label
                htmlFor="call-name"
                className="block text-xs font-medium text-slate-200"
              >
                Full Name
              </label>
              <input
                id="call-name"
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (errors.name) setErrors((prev) => ({...prev, name: ''}));
                }}
                placeholder="Your full name"
                aria-invalid={Boolean(errors.name)}
                className="mt-1.5 w-full rounded border border-white/15 bg-[#0F172A] px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder:text-slate-500 focus:border-[#C89B3C] focus:outline-none"
              />
              {errors.name && (
                <p className="mt-1 text-xs text-amber-300" role="alert">
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="call-email"
                className="block text-xs font-medium text-slate-200"
              >
                Email Address
              </label>
              <input
                id="call-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors((prev) => ({...prev, email: ''}));
                }}
                placeholder="you@domain.com"
                aria-invalid={Boolean(errors.email)}
                className="mt-1.5 w-full rounded border border-white/15 bg-[#0F172A] px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder:text-slate-500 focus:border-[#C89B3C] focus:outline-none"
              />
              {errors.email && (
                <p className="mt-1 text-xs text-amber-300" role="alert">
                  {errors.email}
                </p>
              )}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="call-role"
                className="block text-xs font-medium text-slate-200"
              >
                Your Role
              </label>
              <select
                id="call-role"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="mt-1.5 w-full rounded border border-white/15 bg-[#0F172A] px-3.5 py-2.5 text-sm text-[#F8FAFC] focus:border-[#C89B3C] focus:outline-none"
              >
                <option value="Coach / Consultant">Coach / Consultant</option>
                <option value="Independent Expert">Independent Expert</option>
                <option value="Professional Service Provider">
                  Professional Service Provider
                </option>
                <option value="Knowledge-Based Entrepreneur">
                  Knowledge-Based Entrepreneur
                </option>
                <option value="Executive / Thought Leader">
                  Executive / Thought Leader
                </option>
              </select>
            </div>

            <div>
              <label
                htmlFor="call-focus"
                className="block text-xs font-medium text-slate-200"
              >
                Primary Focus
              </label>
              <select
                id="call-focus"
                value={focusArea}
                onChange={(e) => setFocusArea(e.target.value)}
                className="mt-1.5 w-full rounded border border-white/15 bg-[#0F172A] px-3.5 py-2.5 text-sm text-[#F8FAFC] focus:border-[#C89B3C] focus:outline-none"
              >
                <option value="Strategic Content & Brand Development">
                  Strategic Content & Brand Development
                </option>
                <option value="Lead Magnet Development">
                  Lead Magnet Development
                </option>
                <option value="Advertising Creative Development">
                  Advertising Creative Development
                </option>
                <option value="Media Buying & Campaign Support">
                  Media Buying & Campaign Support
                </option>
                <option value="General Positioning Review">
                  General Positioning Review
                </option>
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="call-context"
              className="block text-xs font-medium text-slate-200"
            >
              What would you like to clarify or improve?
            </label>
            <textarea
              id="call-context"
              rows={compact ? 3 : 4}
              value={context}
              onChange={(e) => {
                setContext(e.target.value);
                if (errors.context) setErrors((prev) => ({...prev, context: ''}));
              }}
              placeholder="Briefly describe your offer, audience, and current communication challenges..."
              aria-invalid={Boolean(errors.context)}
              className="mt-1.5 w-full rounded border border-white/15 bg-[#0F172A] px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder:text-slate-500 focus:border-[#C89B3C] focus:outline-none"
            />
            {errors.context && (
              <p className="mt-1 text-xs text-amber-300" role="alert">
                {errors.context}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-3">
              <PrimaryCtaButton
                type="submit"
                pulseOnView
                className="inline-flex cursor-pointer items-center justify-center rounded bg-[#C89B3C] px-6 py-3 text-sm font-semibold text-[#0F172A] transition-colors duration-200 hover:bg-[#DFB963] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F8FAFC]"
              >
                Book a Strategy Call
              </PrimaryCtaButton>

              <SecondaryCtaLink
                href={siteConfig.contact.selarStrategyCallUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent('cta_click', {
                    location: 'strategy_widget',
                    label: 'Book on Selar',
                  })
                }
                className="inline-flex items-center gap-1.5 rounded border border-[#C89B3C]/60 px-4 py-3 text-xs font-semibold text-[#C89B3C] transition-colors duration-200 hover:border-[#C89B3C] hover:bg-[#C89B3C]/10"
              >
                <span>Book via Selar</span>
                <MotionArrow>
                  <ExternalLink className="h-3.5 w-3.5" />
                </MotionArrow>
              </SecondaryCtaLink>
            </div>

            <ActionCtaLink
              href={siteConfig.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 transition-colors duration-200 hover:text-[#C89B3C]"
            >
              <SocialIcon name="whatsapp" className="h-3.5 w-3.5 text-[#C89B3C]" />
              <span>Chat on WhatsApp</span>
            </ActionCtaLink>
          </div>
        </form>
      )}
    </div>
  );
}
