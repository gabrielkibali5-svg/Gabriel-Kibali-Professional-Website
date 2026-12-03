import {Menu, X} from 'lucide-react';
import {useState} from 'react';
import {trackEvent} from '../utils/analytics';
import {
  MobileMenuMotion,
  NavActiveUnderline,
  NavbarFade,
  PrimaryCtaButton,
} from './motion';

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

const navItems = [
  {label: 'Home', path: '/'},
  {label: 'About', path: '/about'},
  {label: 'What I Do', path: '/what-i-do'},
  {label: 'Work', path: '/work'},
  {label: 'Resources', path: '/resources'},
];

export function Navbar({currentPath, onNavigate}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (path: string) => {
    if (path === '/') return currentPath === '/';
    return currentPath === path || currentPath.startsWith(`${path}/`);
  };

  const handleLinkClick = (path: string, label: string) => {
    setMobileOpen(false);
    trackEvent('cta_click', {location: 'navbar', label, target: path});
    onNavigate(path);
  };

  return (
    <NavbarFade className="sticky top-0 z-40 border-b border-white/10 bg-[#0F172A]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-6 py-4">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleLinkClick('/', 'Brand Wordmark')}
          className="cursor-pointer whitespace-nowrap shrink-0 text-left text-lg font-bold tracking-tight text-[#F8FAFC] transition-colors duration-200 hover:text-[#C89B3C] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C89B3C]"
        >
          Gabriel Kibali
        </button>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7"
        >
          {navItems.map((item) => {
            const active = isActive(item.path);
            return (
              <button
                key={item.path}
                type="button"
                onClick={() => handleLinkClick(item.path, item.label)}
                aria-current={active ? 'page' : undefined}
                className={`relative cursor-pointer whitespace-nowrap shrink-0 border-b-2 border-transparent py-1 text-sm font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C89B3C] ${
                  active
                    ? 'text-[#F8FAFC]'
                    : 'text-slate-300 hover:text-[#C89B3C]'
                }`}
              >
                {item.label}
                {active && <NavActiveUnderline />}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary gold-accented CTA + mobile menu trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <PrimaryCtaButton
            type="button"
            onClick={() => handleLinkClick('/book', 'Book a Strategy Call')}
            className="hidden sm:inline-flex cursor-pointer items-center justify-center whitespace-nowrap shrink-0 rounded bg-[#C89B3C] px-4 py-2.5 text-xs font-semibold tracking-wide text-[#0F172A] transition-colors duration-200 hover:bg-[#DFB963] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F8FAFC]"
          >
            Book a Strategy Call
          </PrimaryCtaButton>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex lg:hidden h-10 w-10 cursor-pointer items-center justify-center rounded border border-white/15 text-[#F8FAFC] transition-colors duration-200 hover:border-[#C89B3C] hover:text-[#C89B3C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C89B3C]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <MobileMenuMotion isOpen={mobileOpen}>
        <nav
          aria-label="Mobile Navigation"
          className="border-t border-white/10 bg-[#0B1120] px-6 py-5 lg:hidden"
        >
          <div className="flex flex-col gap-1">
            {navItems.map((item) => {
              const active = isActive(item.path);
              return (
                <button
                  key={item.path}
                  type="button"
                  onClick={() => handleLinkClick(item.path, item.label)}
                  className={`flex min-h-[44px] w-full cursor-pointer items-center justify-between border-b border-white/5 py-2.5 text-left text-sm font-medium transition-colors duration-200 ${
                    active ? 'text-[#C89B3C]' : 'text-slate-200 hover:text-[#C89B3C]'
                  }`}
                >
                  <span>{item.label}</span>
                </button>
              );
            })}
            <div className="pt-4">
              <button
                type="button"
                onClick={() => handleLinkClick('/book', 'Book a Strategy Call (Mobile)')}
                className="flex min-h-[44px] w-full cursor-pointer items-center justify-center rounded bg-[#C89B3C] px-5 py-3 text-sm font-semibold text-[#0F172A] transition-colors duration-200 hover:bg-[#DFB963]"
              >
                Book a Strategy Call
              </button>
            </div>
          </div>
        </nav>
      </MobileMenuMotion>
    </NavbarFade>
  );
}
