import {useEffect, useState} from 'react';
import {Footer} from './components/Footer';
import {MotionProvider, ScrollProgressBar} from './components/motion';
import {Navbar} from './components/Navbar';
import {PrivacyNotice} from './components/PrivacyNotice';
import {AboutPage} from './pages/AboutPage';
import {BookCallPage} from './pages/BookCallPage';
import {HomePage} from './pages/HomePage';
import {PrivacyPage} from './pages/PrivacyPage';
import {ResourcesPage} from './pages/ResourcesPage';
import {WhatIDoPage} from './pages/WhatIDoPage';
import {WorkPage} from './pages/WorkPage';
import {trackEvent} from './utils/analytics';

function normalizePath(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  return pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() =>
    normalizePath(window.location.pathname)
  );

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = (targetPath: string) => {
    const normalized = normalizePath(targetPath);
    if (normalized !== currentPath) {
      window.history.pushState({}, '', normalized);
      setCurrentPath(normalized);
      trackEvent('page_view', {path: normalized});
    }
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({top: 0, behavior: prefersReduced ? 'auto' : 'smooth'});
  };

  const renderPage = () => {
    if (currentPath === '/') {
      return <HomePage onNavigate={navigate} />;
    }
    if (currentPath === '/about') {
      return <AboutPage onNavigate={navigate} />;
    }
    if (currentPath === '/what-i-do') {
      return <WhatIDoPage onNavigate={navigate} />;
    }
    if (currentPath === '/work') {
      return <WorkPage onNavigate={navigate} />;
    }
    if (currentPath.startsWith('/work/')) {
      const slug = currentPath.replace('/work/', '');
      return <WorkPage projectSlug={slug} onNavigate={navigate} />;
    }
    if (currentPath === '/resources') {
      return <ResourcesPage onNavigate={navigate} />;
    }
    if (currentPath.startsWith('/resources/')) {
      const slug = currentPath.replace('/resources/', '');
      return <ResourcesPage resourceSlug={slug} onNavigate={navigate} />;
    }
    if (currentPath === '/book') {
      return <BookCallPage />;
    }
    if (currentPath === '/privacy') {
      return <PrivacyPage onNavigate={navigate} />;
    }
    return <HomePage onNavigate={navigate} />;
  };

  return (
    <MotionProvider>
      <div className="flex min-h-screen flex-col bg-[#0F172A] text-[#F8FAFC]">
        <ScrollProgressBar />

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-[#C89B3C] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[#0F172A]"
        >
          Skip to main content
        </a>

        <Navbar currentPath={currentPath} onNavigate={navigate} />

        <main id="main-content" className="flex-1">
          {renderPage()}
        </main>

        <Footer onNavigate={navigate} />

        <PrivacyNotice onOpenPrivacy={() => navigate('/privacy')} />
      </div>
    </MotionProvider>
  );
}
