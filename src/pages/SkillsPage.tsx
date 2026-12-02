import {
  Cloud,
  Database,
  Layout,
  Rocket,
  Server,
  Smartphone,
  Terminal,
} from 'lucide-react';
import { useState } from 'react';
import { SKILL_CATEGORIES } from '../data/portfolio';
import { usePageSeo } from '../lib/usePageSeo';

const CATEGORY_ICONS: Record<string, typeof Layout> = {
  frontend: Layout,
  backend: Server,
  databases: Database,
  cloud: Cloud,
  android: Smartphone,
  tools: Terminal,
  devops: Rocket,
};

export function SkillsPage() {
  usePageSeo({
    title: 'Skills & Technologies — HAZIM BASHIR FAQEER',
    description:
      'Technical stack and engineering capabilities of Hazim Bashir Faqeer across Frontend, Backend, Databases, Cloud & Infrastructure, Android Development, and DevOps.',
    path: '/skills',
  });

  const [selectedId, setSelectedId] = useState<string>('all');

  const visibleCategories =
    selectedId === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((c) => c.id === selectedId);

  return (
    <section className="relative pt-28 pb-24 sm:pt-36 sm:pb-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="font-mono-tech text-xs font-semibold tracking-[0.22em] text-sky-600 uppercase dark:text-sky-400">
            Technical Capabilities
          </span>
          <h1 className="font-display mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-5xl dark:text-white">
            Modern Stack &amp; Engineering Toolkit.
          </h1>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-400">
            Technologies, frameworks, databases, and cloud platforms used across web applications,
            Android software, and edge deployments.
          </p>
        </div>

        {/* Interactive Category Filter */}
        <div className="mt-8 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedId('all')}
            className={`rounded-xl px-3.5 py-2 text-xs font-medium transition-all ${
              selectedId === 'all'
                ? 'bg-slate-950 text-white shadow-md dark:bg-white dark:text-slate-950'
                : 'border border-slate-900/10 bg-white/70 text-slate-600 hover:border-sky-400/50 hover:text-slate-950 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300 dark:hover:text-white'
            }`}
          >
            All Categories ({SKILL_CATEGORIES.length})
          </button>
          {SKILL_CATEGORIES.map((cat) => {
            const active = selectedId === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedId(cat.id)}
                className={`rounded-xl px-3.5 py-2 text-xs font-medium transition-all ${
                  active
                    ? 'bg-slate-950 text-white shadow-md dark:bg-white dark:text-slate-950'
                    : 'border border-slate-900/10 bg-white/70 text-slate-600 hover:border-sky-400/50 hover:text-slate-950 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {cat.title}
              </button>
            );
          })}
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {visibleCategories.map((category) => {
            const Icon = CATEGORY_ICONS[category.id] || Terminal;
            return (
              <div
                key={category.id}
                className="glass-surface group rounded-3xl p-6 transition-all duration-300 hover:border-sky-400/40 sm:p-8"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-sky-500/20 bg-sky-500/10 text-sky-600 transition-transform duration-300 group-hover:scale-105 dark:text-sky-400">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h2 className="font-display text-xl font-bold text-slate-950 dark:text-white">
                        {category.title}
                      </h2>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {category.subtitle}
                      </p>
                    </div>
                  </div>
                  <span className="font-mono-tech text-xs text-slate-400">
                    {category.items.length} TOOLS
                  </span>
                </div>

                <div className="mt-6 flex flex-wrap gap-2.5">
                  {category.items.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-900/10 bg-white/80 px-3.5 py-2 text-xs font-medium text-slate-800 transition-all hover:-translate-y-0.5 hover:border-sky-400/50 hover:text-sky-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:border-sky-400/50 dark:hover:text-sky-300"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-sky-500/70 dark:bg-sky-400/80" />
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
