import {CheckCircle2, ExternalLink, Mail, X} from 'lucide-react';
import {FormEvent, useEffect, useState} from 'react';
import {ResourceItem, siteConfig} from '../config/siteConfig';
import {trackEvent} from '../utils/analytics';

interface HonorMethodModalProps {
  resource: ResourceItem;
  isOpen: boolean;
  onClose: () => void;
}

export function HonorMethodModal({
  resource,
  isOpen,
  onClose,
}: HonorMethodModalProps) {
  const [activeExcerptIndex, setActiveExcerptIndex] = useState(0);
  const [readerEmail, setReaderEmail] = useState('');
  const [readerName, setReaderName] = useState('');
  const [emailError, setEmailError] = useState('');
  const [requested, setRequested] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const activeExcerpt = resource.sampleExcerpts[activeExcerptIndex];

  const handleRequestSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(readerEmail.trim())) {
      setEmailError('Please enter a valid email address.');
      return;
    }
    setEmailError('');
    trackEvent('resource_access_request', {resource: resource.slug});
    setRequested(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resource-preview-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1120]/80 p-4 backdrop-blur-sm"
    >
      <div className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-lg border border-white/15 bg-[#0F172A] text-[#F8FAFC] shadow-2xl">
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/10 bg-[#0F172A]/95 px-6 py-4 backdrop-blur">
          <div>
            <p className="text-xs font-medium text-[#C89B3C]">
              {resource.type} · {resource.pillar} Pillar
            </p>
            <h2 id="resource-preview-title" className="text-lg font-bold text-[#F8FAFC]">
              {resource.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close preview reader"
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded border border-white/15 text-slate-300 transition-colors hover:border-[#C89B3C] hover:text-[#F8FAFC]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Excerpt Switcher */}
        {resource.sampleExcerpts.length > 1 && (
          <div className="flex flex-wrap gap-2 border-b border-white/10 bg-[#0B1120] px-6 py-3">
            {resource.sampleExcerpts.map((excerpt, idx) => (
              <button
                key={excerpt.chapterLabel}
                type="button"
                onClick={() => setActiveExcerptIndex(idx)}
                className={`cursor-pointer rounded px-3 py-1.5 text-xs font-medium transition-colors ${
                  activeExcerptIndex === idx
                    ? 'bg-[#C89B3C] text-[#0F172A]'
                    : 'bg-white/5 text-slate-300 hover:bg-white/10 hover:text-[#F8FAFC]'
                }`}
              >
                {excerpt.chapterLabel}
              </button>
            ))}
          </div>
        )}

        {/* Excerpt Prose */}
        <div className="px-6 py-8 sm:px-10">
          <p className="text-xs font-semibold tracking-wider text-[#C89B3C]">
            {activeExcerpt.chapterLabel}
          </p>
          <h3 className="mt-2 text-2xl font-bold text-[#F8FAFC]">
            {activeExcerpt.heading}
          </h3>
          <div className="mt-6 space-y-4 font-serif text-base leading-relaxed text-slate-200">
            {activeExcerpt.paragraphs.map((para, index) => (
              <p key={index}>{para}</p>
            ))}
          </div>

          {/* Access / Full Copy Request */}
          <div className="mt-10 rounded-lg border border-white/10 bg-[#162038] p-6">
            {requested ? (
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#C89B3C]" />
                <div>
                  <p className="text-sm font-bold text-[#F8FAFC]">
                    Access Request Recorded
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-300">
                    Confirm your request directly with Gabriel to receive updates and full
                    edition access for {resource.title}.
                  </p>
                  <a
                    href={`mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(
                      `Resource Request: ${resource.title}`
                    )}&body=${encodeURIComponent(
                      `Hello Gabriel,\n\nI would like to request access/updates for ${resource.title}.\n\nName: ${
                        readerName || 'Reader'
                      }\nEmail: ${readerEmail}`
                    )}`}
                    className="mt-4 inline-flex items-center gap-2 rounded bg-[#C89B3C] px-4 py-2 text-xs font-semibold text-[#0F172A] hover:bg-[#DFB963]"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    <span>Email Gabriel for Full Access</span>
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleRequestSubmit} noValidate>
                <h4 className="text-sm font-bold text-[#F8FAFC]">
                  Request Full Edition & Updates
                </h4>
                <p className="mt-1 text-xs text-slate-300">
                  Receive full access details and future releases from the Knowledge Library.
                </p>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <input
                    type="text"
                    value={readerName}
                    onChange={(e) => setReaderName(e.target.value)}
                    placeholder="Your name (optional)"
                    aria-label="Your name"
                    className="rounded border border-white/15 bg-[#0F172A] px-3 py-2 text-sm text-[#F8FAFC] placeholder:text-slate-500 focus:border-[#C89B3C] focus:outline-none"
                  />
                  <input
                    type="email"
                    value={readerEmail}
                    onChange={(e) => {
                      setReaderEmail(e.target.value);
                      if (emailError) setEmailError('');
                    }}
                    placeholder="Your email address"
                    aria-label="Your email address"
                    className="rounded border border-white/15 bg-[#0F172A] px-3 py-2 text-sm text-[#F8FAFC] placeholder:text-slate-500 focus:border-[#C89B3C] focus:outline-none"
                  />
                </div>
                {emailError && (
                  <p className="mt-2 text-xs text-amber-300" role="alert">
                    {emailError}
                  </p>
                )}
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <button
                    type="submit"
                    className="inline-flex cursor-pointer items-center justify-center rounded bg-[#C89B3C] px-5 py-2.5 text-xs font-semibold text-[#0F172A] transition-colors hover:bg-[#DFB963]"
                  >
                    Request Access
                  </button>
                  {resource.selarUrl && (
                    <a
                      href={siteConfig.contact.selarHonorMethodUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded border border-white/20 px-4 py-2.5 text-xs font-semibold text-[#F8FAFC] transition-colors hover:border-[#C89B3C] hover:text-[#C89B3C]"
                    >
                      <span>{siteConfig.contact.selarHonorMethodLabel}</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
