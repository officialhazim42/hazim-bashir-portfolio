import { Download, Menu, Moon, Play, Sun, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useRouter } from '../lib/router';
import { AnimatedPersonalName } from './AnimatedPersonalName';

interface NavbarProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onOpenResume: () => void;
  onReplayIntro: () => void;
}

const NAV_ITEMS = [
  { path: '/', label: 'Home' },
  { path: '/about', label: 'About' },
  { path: '/projects', label: 'Projects' },
  { path: '/skills', label: 'Skills' },
  { path: '/experience', label: 'Experience' },
  { path: '/contact', label: 'Contact' },
];

export function Navbar({ theme, onToggleTheme, onOpenResume, onReplayIntro }: NavbarProps) {
  const { pathname } = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isRouteActive = (path: string) => {
    if (path === '/') return pathname === '/';
    return pathname === path || pathname.startsWith(`${path}/`);
  };

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 transition-all duration-300 ${
        scrolled ? 'py-3' : 'py-5'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav
          aria-label="Primary Navigation"
          className={`flex items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-300 sm:px-6 ${
            scrolled
              ? 'glass-surface shadow-[0_8px_32px_rgba(0,0,0,0.12)] dark:shadow-[0_10px_40px_rgba(0,0,0,0.45)]'
              : 'border border-transparent bg-transparent'
          }`}
        >
          {/* Logo */}
          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            className="font-display text-xl font-bold tracking-tight text-slate-950 transition-opacity hover:opacity-85 dark:text-white"
          >
            <AnimatedPersonalName variant="short" suffix="." inline textClassName="text-xl" />
          </Link>

          {/* Desktop Navigation */}
          <ul className="hidden items-center gap-1 md:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = isRouteActive(item.path);
              return (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative rounded-xl px-3.5 py-2 text-sm font-medium transition-colors ${
                      isActive
                        ? 'text-slate-950 dark:text-white'
                        : 'text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 -z-10 rounded-xl bg-slate-900/6 ring-1 ring-slate-900/10 transition-all duration-300 dark:bg-white/10 dark:ring-white/15"
                      />
                    )}
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Right Controls */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            <button
              type="button"
              onClick={onReplayIntro}
              title="Replay 3D Intro"
              aria-label="Replay 3D Intro"
              className="hidden h-9 items-center gap-1.5 rounded-xl border border-slate-900/10 bg-white/70 px-3 text-xs font-medium text-slate-700 transition-colors hover:border-sky-400/50 hover:text-sky-600 lg:inline-flex dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:border-sky-400/50 dark:hover:text-sky-400"
            >
              <Play className="h-3 w-3 text-sky-500 dark:text-sky-400" />
              <span>Intro</span>
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-900/10 bg-white/70 text-slate-700 transition-colors hover:border-sky-400/50 hover:text-sky-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:border-sky-400/50 dark:hover:text-sky-400"
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <button
              type="button"
              onClick={onOpenResume}
              className="hidden items-center gap-2 rounded-xl bg-slate-950 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-sky-600 sm:inline-flex dark:bg-white dark:text-slate-950 dark:hover:bg-sky-400"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Resume</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-900/10 bg-white/70 text-slate-700 md:hidden dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="glass-surface mt-2 rounded-2xl p-3 shadow-xl md:hidden">
            <ul className="space-y-1">
              {NAV_ITEMS.map((item) => {
                const isActive = isRouteActive(item.path);
                return (
                  <li key={item.path}>
                    <Link
                      to={item.path}
                      onClick={() => setMobileOpen(false)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`block rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-slate-950 text-white dark:bg-white dark:text-slate-950'
                          : 'text-slate-700 hover:bg-slate-900/5 dark:text-slate-300 dark:hover:bg-white/5'
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onReplayIntro();
                }}
                className="flex items-center justify-center gap-2 rounded-xl border border-slate-900/15 px-4 py-2.5 text-xs font-semibold text-slate-800 dark:border-white/15 dark:text-white"
              >
                <Play className="h-3.5 w-3.5 text-sky-500 dark:text-sky-400" />
                <span>Replay Intro</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenResume();
                }}
                className="flex items-center justify-center gap-2 rounded-xl bg-slate-950 px-4 py-2.5 text-xs font-semibold text-white dark:bg-white dark:text-slate-950"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Resume</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
