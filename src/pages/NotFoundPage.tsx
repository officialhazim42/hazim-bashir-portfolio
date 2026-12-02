import { ArrowLeft, Compass } from 'lucide-react';
import { Link } from '../lib/router';
import { usePageSeo } from '../lib/usePageSeo';

export function NotFoundPage() {
  usePageSeo({
    title: '404 Page Not Found — HAZIM BASHIR FAQEER',
    description: 'The requested page could not be found.',
    path: '/404',
  });

  return (
    <section className="flex min-h-[75vh] items-center justify-center pt-28 pb-20">
      <div className="mx-auto max-w-xl px-4 text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-sky-500/30 bg-sky-500/10 px-4 py-1.5 font-mono-tech text-xs font-semibold text-sky-600 dark:text-sky-400">
          <Compass className="h-3.5 w-3.5" />
          <span>404 // ROUTE NOT FOUND</span>
        </span>
        <h1 className="font-display mt-5 text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl dark:text-white">
          This page doesn&apos;t exist.
        </h1>
        <p className="mt-3 text-sm text-slate-600 sm:text-base dark:text-slate-400">
          The page you&apos;re looking for may have moved or the URL may be incorrect.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-2xl bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-sky-600 dark:bg-white dark:text-slate-950 dark:hover:bg-sky-400"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Home</span>
          </Link>
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 rounded-2xl border border-slate-900/15 px-6 py-3 text-sm font-semibold text-slate-800 transition-colors hover:border-sky-400/50 hover:text-sky-600 dark:border-white/15 dark:text-white dark:hover:text-sky-400"
          >
            <span>Browse Projects</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
