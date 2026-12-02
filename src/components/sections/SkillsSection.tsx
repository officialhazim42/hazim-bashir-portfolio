import { Cloud, Database, Layout, Terminal } from 'lucide-react';
import { SKILL_CATEGORIES } from '../../data/portfolio';

const CATEGORY_ICONS: Record<string, typeof Layout> = {
  frontend: Layout,
  backend: Database,
  cloud: Cloud,
  tools: Terminal,
};

export function SkillsSection() {
  return (
    <section id="skills" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal max-w-2xl">
          <span className="font-mono-tech text-xs font-semibold tracking-[0.22em] text-sky-600 uppercase dark:text-sky-400">
            03 // Skills &amp; Technologies
          </span>
          <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl dark:text-white">
            Modern Stack &amp; Engineering Toolkit.
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-400">
            Technologies and platforms used across web applications, Android software, serverless
            backends, and cloud deployments.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {SKILL_CATEGORIES.map((category) => {
            const Icon = CATEGORY_ICONS[category.id] || Terminal;
            return (
              <div
                key={category.id}
                className="reveal glass-surface group rounded-3xl p-6 transition-all duration-300 hover:border-sky-400/40 sm:p-8"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-sky-500/20 bg-sky-500/10 text-sky-600 transition-transform duration-300 group-hover:scale-105 dark:text-sky-400">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-bold text-slate-950 dark:text-white">
                        {category.title}
                      </h3>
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
