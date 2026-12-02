import { ArrowRight } from 'lucide-react';
import { AboutSection } from '../components/sections/AboutSection';
import { Link } from '../lib/router';
import { usePageSeo } from '../lib/usePageSeo';

export function AboutPage() {
  usePageSeo({
    title: 'About — HAZIM BASHIR FAQEER | Software Developer & Digital Product Creator',
    description:
      'Learn about Hazim Bashir Faqeer — independent software developer, Android developer, digital product creator, and Co-Founder of Net Gallery HB and CyberGuard YUVA.',
    path: '/about',
  });

  return (
    <div className="pt-16">
      <AboutSection />

      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="glass-surface flex flex-col items-start justify-between gap-6 rounded-3xl p-6 sm:flex-row sm:items-center sm:p-8">
            <div>
              <h2 className="font-display text-xl font-bold text-slate-950 sm:text-2xl dark:text-white">
                Want to see what I&apos;ve built?
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                Explore live web applications, Android concepts, and community initiatives.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 rounded-2xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-sky-600 dark:bg-white dark:text-slate-950 dark:hover:bg-sky-400"
              >
                <span>View Projects</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-2xl border border-slate-900/15 px-5 py-3 text-sm font-semibold text-slate-800 transition-colors hover:border-sky-400/50 hover:text-sky-600 dark:border-white/15 dark:text-white dark:hover:text-sky-400"
              >
                <span>Contact Me</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
