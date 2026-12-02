import {ArrowUpRight, ExternalLink} from 'lucide-react';
import {siteConfig} from '../config/siteConfig';
import {trackEvent} from '../utils/analytics';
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
      <div className="mx-auto max-w-6xl px-6 py-16">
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
              Content and Brand Development · Powered by {siteConfig.brand.business}
            </p>

            <p className="mt-5 max-w-md text-sm leading-relaxed text-slate-300">
              Turning expertise into communication that builds authority and wins qualified clients.
            </p>

            {/* Quick Direct Contact & Social Icon Bar */}
            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              {siteConfig.socialLinks.map((social) => (
                <a
                  key={social.id}
                  href={social.url}
                  target={social.external ? '_blank' : undefined}
                  rel={social.external ? 'noopener noreferrer' : undefined}
                  aria-label={`${social.label}: ${social.handle}`}
                  title={`${social.label} — ${social.handle}`}
                  onClick={() =>
                    trackEvent('cta_click', {
                      location: 'footer-icon-bar',
                      label: social.label,
                    })
                  }
                  className="inline-flex h-10 w-10 items-center justify-center rounded border border-white/15 bg-[#0F172A] text-slate-300 transition-colors duration-150 hover:border-[#C89B3C] hover:text-[#C89B3C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C89B3C]"
                >
                  <SocialIcon name={social.id} className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-3">
            <h2 className="text-xs font-semibold tracking-wide text-slate-400">
              Navigation
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => handleNav('/', 'Home')}
                  className="cursor-pointer text-slate-300 transition-colors hover:text-[#C89B3C]"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNav('/about', 'About')}
                  className="cursor-pointer text-slate-300 transition-colors hover:text-[#C89B3C]"
                >
                  About
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNav('/what-i-do', 'What I Do')}
                  className="cursor-pointer text-slate-300 transition-colors hover:text-[#C89B3C]"
                >
                  What I Do
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNav('/work', 'Portfolio')}
                  className="cursor-pointer text-slate-300 transition-colors hover:text-[#C89B3C]"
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
                  className="inline-flex items-center gap-1.5 text-slate-300 transition-colors hover:text-[#C89B3C]"
                >
                  <span>Portfolio Deck (PDF)</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNav('/resources', 'Resources')}
                  className="cursor-pointer text-slate-300 transition-colors hover:text-[#C89B3C]"
                >
                  Resources
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNav('/book', 'Strategy Call')}
                  className="cursor-pointer font-medium text-[#C89B3C] transition-colors hover:text-[#DFB963]"
                >
                  Strategy Call
                </button>
              </li>
            </ul>
          </div>

          {/* Social Platforms Column with Icons */}
          <div className="lg:col-span-4">
            <h2 className="text-xs font-semibold tracking-wide text-slate-400">
              Connect Across Platforms
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-y-2 sm:grid-cols-2 sm:gap-x-6">
              {siteConfig.socialLinks.map((social) => (
                <a
                  key={social.id}
                  href={social.url}
                  target={social.external ? '_blank' : undefined}
                  rel={social.external ? 'noopener noreferrer' : undefined}
                  onClick={() =>
                    trackEvent('cta_click', {
                      location: 'footer',
                      label: `Social: ${social.label}`,
                    })
                  }
                  className="group inline-flex items-center justify-between border-b border-white/10 py-2 text-sm text-slate-300 transition-colors hover:border-[#C89B3C]/60 hover:text-[#F8FAFC]"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <SocialIcon
                      name={social.id}
                      className="h-4 w-4 text-[#C89B3C] transition-colors group-hover:text-[#DFB963]"
                    />
                    <span>{social.label}</span>
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-slate-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#C89B3C]" />
                </a>
              ))}
            </div>
            <p className="mt-5 text-xs text-slate-400">
              {siteConfig.brand.slogan}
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
              className="cursor-pointer text-slate-400 transition-colors hover:text-[#F8FAFC]"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => handleNav('/book', 'Contact')}
              className="cursor-pointer text-slate-400 transition-colors hover:text-[#F8FAFC]"
            >
              Contact
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
