import {ExternalLink} from 'lucide-react';
import {siteConfig} from '../config/siteConfig';
import {trackEvent} from '../utils/analytics';
import {Reveal, SocialIconMotion} from './motion';
import {SocialIcon} from './SocialIcons';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export function Footer({onNavigate}: FooterProps) {
  const currentYear = new Date().getFullYear();

  const handleNav = (path: string, label: string) => {
    trackEvent('cta_click', {location: 'footer', label, target: path});
    onNavigate(path);
  };

  return (
    <footer className="border-t border-white/10 bg-[#0B1120] text-[#F8FAFC]">
      <Reveal distance={14} duration={0.7} className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand Identity */}
          <div className="lg:col-span-5">
            <p className="text-xl font-bold tracking-tight text-[#F8FAFC]">
              {siteConfig.brand.name}
            </p>
            <p className="mt-1.5 text-sm font-medium text-[#C89B3C]">
              {siteConfig.brand.title}
            </p>
            <p className="text-sm text-slate-300">
              Content and Brand Development
            </p>

            <p className="mt-5 max-w-md text-sm leading-relaxed text-slate-300">
              Turning expertise into communication that builds authority and wins qualified clients.
            </p>

            <p className="mt-5 text-xs font-semibold tracking-wide text-[#C89B3C]">
              {siteConfig.brand.slogan}
            </p>
          </div>

          {/* Quick Links Column */}
          <div className="lg:col-span-3">
            <h2 className="text-xs font-semibold tracking-wide text-slate-400">
              Quick Links
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => handleNav('/', 'Home')}
                  className="cursor-pointer text-slate-300 transition-colors duration-200 hover:text-[#C89B3C]"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNav('/about', 'About')}
                  className="cursor-pointer text-slate-300 transition-colors duration-200 hover:text-[#C89B3C]"
                >
                  About
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNav('/what-i-do', 'What I Do')}
                  className="cursor-pointer text-slate-300 transition-colors duration-200 hover:text-[#C89B3C]"
                >
                  What I Do
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNav('/work', 'Portfolio')}
                  className="cursor-pointer text-slate-300 transition-colors duration-200 hover:text-[#C89B3C]"
                >
                  Portfolio
                </button>
              </li>
              <li>
                <a
                  href={siteConfig.contact.portfolioPdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent('cta_click', {location: 'footer', label: 'Portfolio PDF'})
                  }
                  className="inline-flex items-center gap-1.5 text-slate-300 transition-colors duration-200 hover:text-[#C89B3C]"
                >
                  <span>Portfolio Deck (PDF)</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNav('/resources', 'Resources')}
                  className="cursor-pointer text-slate-300 transition-colors duration-200 hover:text-[#C89B3C]"
                >
                  Resources
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNav('/book', 'Strategy Call')}
                  className="cursor-pointer font-medium text-[#C89B3C] transition-colors duration-200 hover:text-[#DFB963]"
                >
                  Strategy Call
                </button>
              </li>
            </ul>
          </div>

          {/* Unified Social Platforms Icon Section */}
          <div className="lg:col-span-4">
            <h2 className="text-xs font-semibold tracking-wide text-slate-400">
              Connect Across Platforms
            </h2>
            <p className="mt-3 text-sm text-slate-300">
              Reach out directly or follow ongoing work across platforms.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              {siteConfig.socialLinks.map((social, idx) => (
                <SocialIconMotion
                  key={social.id}
                  index={idx}
                  href={social.url}
                  target={social.external ? '_blank' : undefined}
                  rel={social.external ? 'noopener noreferrer' : undefined}
                  aria-label={`${social.label}: ${social.handle}`}
                  title={`${social.label} — ${social.handle}`}
                  onClick={() =>
                    trackEvent('cta_click', {
                      location: 'footer-social-icons',
                      label: social.label,
                    })
                  }
                  className="group inline-flex h-12 w-12 items-center justify-center rounded-md border border-[#C89B3C]/35 bg-[#0F172A] text-[#C89B3C] transition-colors duration-200 hover:border-[#C89B3C] hover:bg-[#C89B3C] hover:text-[#0F172A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C89B3C]"
                >
                  <SocialIcon name={social.id} className="h-5 w-5" />
                </SocialIconMotion>
              ))}
            </div>

            <p className="mt-5 text-xs text-slate-400">
              {siteConfig.contact.email} · {siteConfig.contact.whatsappNumber}
            </p>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>
            © {currentYear} {siteConfig.brand.name} · Powered by {siteConfig.brand.business}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => handleNav('/privacy', 'Privacy Policy')}
              className="cursor-pointer text-slate-400 transition-colors duration-200 hover:text-[#F8FAFC]"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => handleNav('/book', 'Contact')}
              className="cursor-pointer text-slate-400 transition-colors duration-200 hover:text-[#F8FAFC]"
            >
              Contact
            </button>
          </div>
        </div>
      </Reveal>
    </footer>
  );
}
