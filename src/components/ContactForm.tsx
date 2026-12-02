import {CheckCircle2, Mail} from 'lucide-react';
import {FormEvent, useState} from 'react';
import {siteConfig} from '../config/siteConfig';
import {trackEvent} from '../utils/analytics';

export function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (!name.trim()) nextErrors.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please provide a valid email address.';
    }
    if (!subject.trim()) nextErrors.subject = 'Please add a short subject.';
    if (!message.trim() || message.trim().length < 15) {
      nextErrors.message = 'Please include a short message (at least 15 characters).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    trackEvent('contact_form_submit', {subject});
    setSubmitted(true);
  };

  if (submitted) {
    const mailtoHref = `mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(`From: ${name} (${email})\n\n${message}`)}`;

    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-lg border border-slate-200 bg-white p-8 text-[#0F172A]"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#C89B3C]" />
          <div>
            <h3 className="text-lg font-bold">Message Prepared</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Thank you, {name}. Click below to send your message directly via your email
              client to <span className="font-medium text-[#0F172A]">{siteConfig.contact.email}</span>.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={mailtoHref}
                className="inline-flex items-center gap-2 rounded bg-[#0F172A] px-5 py-2.5 text-xs font-semibold text-[#F8FAFC] transition-colors hover:bg-[#162038]"
              >
                <Mail className="h-4 w-4 text-[#C89B3C]" />
                <span>Open Email & Send</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setName('');
                  setEmail('');
                  setSubject('');
                  setMessage('');
                }}
                className="cursor-pointer rounded border border-slate-300 px-4 py-2.5 text-xs font-medium text-slate-700 hover:border-slate-500"
              >
                Write Another Message
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-4 rounded-lg border border-slate-200 bg-white p-6 text-[#0F172A] sm:p-8"
    >
      <h3 className="text-lg font-bold tracking-tight">Send a Direct Enquiry</h3>
      <p className="text-sm text-slate-600">
        For speaking, editorial collaborations, resource questions or project enquiries.
      </p>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="block text-xs font-semibold text-slate-700">
            Name
          </label>
          <input
            id="contact-name"
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (errors.name) setErrors((p) => ({...p, name: ''}));
            }}
            placeholder="Your name"
            className="mt-1.5 w-full rounded border border-slate-300 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#0F172A] focus:outline-none"
          />
          {errors.name && (
            <p className="mt-1 text-xs text-red-700" role="alert">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-email" className="block text-xs font-semibold text-slate-700">
            Email
          </label>
          <input
            id="contact-email"
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errors.email) setErrors((p) => ({...p, email: ''}));
            }}
            placeholder="you@domain.com"
            className="mt-1.5 w-full rounded border border-slate-300 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#0F172A] focus:outline-none"
          />
          {errors.email && (
            <p className="mt-1 text-xs text-red-700" role="alert">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="contact-subject" className="block text-xs font-semibold text-slate-700">
          Subject
        </label>
        <input
          id="contact-subject"
          type="text"
          value={subject}
          onChange={(e) => {
            setSubject(e.target.value);
            if (errors.subject) setErrors((p) => ({...p, subject: ''}));
          }}
          placeholder="How can we collaborate?"
          className="mt-1.5 w-full rounded border border-slate-300 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#0F172A] focus:outline-none"
        />
        {errors.subject && (
          <p className="mt-1 text-xs text-red-700" role="alert">
            {errors.subject}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="contact-message" className="block text-xs font-semibold text-slate-700">
          Message
        </label>
        <textarea
          id="contact-message"
          rows={4}
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            if (errors.message) setErrors((p) => ({...p, message: ''}));
          }}
          placeholder="Share your message here..."
          className="mt-1.5 w-full rounded border border-slate-300 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#0F172A] focus:outline-none"
        />
        {errors.message && (
          <p className="mt-1 text-xs text-red-700" role="alert">
            {errors.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        className="inline-flex cursor-pointer items-center justify-center rounded bg-[#0F172A] px-6 py-3 text-sm font-semibold text-[#F8FAFC] transition-colors hover:bg-[#162038] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C89B3C]"
      >
        Send Message
      </button>
    </form>
  );
}
