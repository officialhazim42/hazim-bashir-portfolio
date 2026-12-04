import { useEffect, useState } from 'react';
import { CinematicIntro } from './components/CinematicIntro';
import { CustomCursor } from './components/CustomCursor';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { Preloader } from './components/Preloader';
import { ResumeModal } from './components/ResumeModal';
import { ScrollProgressAndTop } from './components/ScrollProgressAndTop';
import { RouterProvider, useRouter } from './lib/router';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { ExperiencePage } from './pages/ExperiencePage';
import { HomePage } from './pages/HomePage';
import { NotFoundPage } from './pages/NotFoundPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { SkillsPage } from './pages/SkillsPage';

function AppShell() {
  const { pathname } = useRouter();
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window === 'undefined') return 'dark';
    const saved = localStorage.getItem('hazim-theme');
    return saved === 'light' ? 'light' : 'dark';
  });

  const [resumeOpen, setResumeOpen] = useState(false);
  const [introUserInitiated, setIntroUserInitiated] = useState(false);
  const [showIntro, setShowIntro] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    const base = import.meta.env.BASE_URL.replace(/\/+$/, '');
    const p = window.location.pathname;
    const isHome = p === '/' || p === '' || (base !== '' && (p === base || p === `${base}/`));
    return isHome && !sessionStorage.getItem('hazim-intro-seen');
  });

  const handleIntroComplete = () => {
    sessionStorage.setItem('hazim-intro-seen', '1');
    setShowIntro(false);
  };

  const handleReplayIntro = () => {
    setIntroUserInitiated(true);
    setShowIntro(true);
  };

  // Sync dark/light class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('hazim-theme', theme);
  }, [theme]);

  // Re-attach scroll-triggered reveal animations on route change
  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>('.reveal');
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const renderPage = () => {
    if (pathname === '/') {
      return <HomePage onOpenResume={() => setResumeOpen(true)} />;
    }
    if (pathname === '/about') {
      return <AboutPage />;
    }
    if (pathname === '/projects') {
      return <ProjectsPage />;
    }
    if (pathname.startsWith('/projects/')) {
      const projectId = pathname.slice('/projects/'.length);
      return <ProjectDetailPage projectId={projectId} />;
    }
    if (pathname === '/skills') {
      return <SkillsPage />;
    }
    if (pathname === '/experience') {
      return <ExperiencePage />;
    }
    if (pathname === '/contact') {
      return <ContactPage />;
    }
    return <NotFoundPage />;
  };

  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg-primary)] text-[var(--text-primary)]">
      {showIntro ? (
        <CinematicIntro
          onComplete={handleIntroComplete}
          userInitiated={introUserInitiated}
        />
      ) : (
        <Preloader />
      )}
      <CustomCursor />
      <ScrollProgressAndTop />

      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenResume={() => setResumeOpen(true)}
        onReplayIntro={handleReplayIntro}
      />

      <main key={pathname} className="page-enter flex-1">
        {renderPage()}
      </main>

      <Footer onReplayIntro={handleReplayIntro} />

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}

export function App() {
  return (
    <ErrorBoundary>
      <RouterProvider>
        <AppShell />
      </RouterProvider>
    </ErrorBoundary>
  );
}

export default App;
