import {
  Briefcase,
  CheckCircle2,
  Cloud,
  FileText,
  Layers,
  Shield,
  Wrench,
} from 'lucide-react';
import { EXPERIENCES, IMPACT_HIGHLIGHTS, type ImpactItem } from '../../data/portfolio';

const IMPACT_ICONS: Record<ImpactItem['iconName'], typeof Layers> = {
  layers: Layers,
  wrench: Wrench,
  'file-text': FileText,
  shield: Shield,
  cloud: Cloud,
  briefcase: Briefcase,
};

export function ExperienceAndImpactSection() {
  return (
    <>
      {/* Experience & Initiatives Timeline */}
      <section id="experience" className="relative py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="reveal max-w-2xl">
            <span className="font-mono-tech text-xs font-semibold tracking-[0.22em] text-sky-600 uppercase dark:text-sky-400">
              04 // Experience &amp; Initiatives
            </span>
            <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl dark:text-white">
              Ventures, Leadership &amp; Creation.
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-400">
              Independent software development, digital services entrepreneurship, and youth
              cybersecurity awareness initiatives.
            </p>
          </div>

          <div className="relative mt-14 space-y-8 pl-6 before:absolute before:top-2 before:bottom-2 before:left-2 before:w-px before:bg-gradient-to-b before:from-sky-500/60 before:via-indigo-500/40 before:to-transparent sm:pl-10 sm:before:left-3">
            {EXPERIENCES.map((exp) => (
              <div key={exp.id} className="reveal relative">
                {/* Timeline Dot */}
                <span
                  aria-hidden="true"
                  className="absolute top-7 -left-[22px] flex h-4 w-4 items-center justify-center rounded-full border-2 border-sky-400 bg-white shadow-[0_0_12px_rgba(56,189,248,0.5)] sm:-left-[34px] dark:bg-[#060609]"
                />

                <div className="glass-surface rounded-3xl p-6 transition-all duration-300 hover:border-sky-400/40 sm:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <span className="font-mono-tech text-xs font-medium tracking-wider text-sky-600 uppercase dark:text-sky-400">
                        {exp.tag}
                      </span>
                      <h3 className="font-display mt-1.5 text-xl font-bold text-slate-950 sm:text-2xl dark:text-white">
                        {exp.organization}
                      </h3>
                    </div>
                    <span className="rounded-xl border border-slate-900/10 bg-slate-100 px-3.5 py-1.5 font-mono-tech text-xs font-semibold text-slate-800 dark:border-white/15 dark:bg-white/[0.06] dark:text-white">
                      {exp.position}
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                    {exp.description}
                  </p>

                  <ul className="mt-5 grid gap-2.5 sm:grid-cols-3">
                    {exp.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 rounded-xl border border-slate-900/10 bg-white/60 p-3 text-xs leading-relaxed text-slate-700 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-300"
                      >
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-500 dark:text-sky-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements & Impact */}
      <section id="impact" className="relative py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="reveal max-w-2xl">
            <span className="font-mono-tech text-xs font-semibold tracking-[0.22em] text-sky-600 uppercase dark:text-sky-400">
              05 // Achievements &amp; Impact
            </span>
            <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
              Verified Contributions &amp; Digital Footprint.
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {IMPACT_HIGHLIGHTS.map((item) => {
              const Icon = IMPACT_ICONS[item.iconName];
              return (
                <div
                  key={item.id}
                  className="reveal glass-surface group rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-sky-400/40"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-sky-500/10 text-sky-600 transition-transform duration-300 group-hover:scale-110 dark:text-sky-400">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono-tech text-[10px] tracking-widest text-slate-500 uppercase dark:text-slate-400">
                      {item.category}
                    </span>
                  </div>
                  <h3 className="font-display mt-4 text-lg font-bold text-slate-950 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
