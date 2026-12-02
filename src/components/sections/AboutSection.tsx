import { Building2, Compass, Cpu, MapPin, ShieldCheck } from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolio';
import { assetUrl } from '../../lib/assetUrl';
import { AnimatedPersonalName } from '../AnimatedPersonalName';

export function AboutSection() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal mb-12 max-w-3xl">
          <span className="font-mono-tech text-xs font-semibold tracking-[0.22em] text-sky-600 uppercase dark:text-sky-400">
            01 // About Me
          </span>
          <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl dark:text-white">
            {PERSONAL_INFO.aboutHeading}
          </h2>
        </div>

        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Portrait & Identity Metadata */}
          <div className="reveal lg:col-span-5">
            <div className="glass-surface overflow-hidden rounded-3xl p-4">
              <div className="relative aspect-[4/4.2] overflow-hidden rounded-2xl border border-slate-900/10 dark:border-white/10">
                <img
                  src={assetUrl('images/hazim-profile.jpg')}
                  alt="Hazim Bashir Faqeer portrait"
                  loading="lazy"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="mt-4 space-y-2.5 p-2">
                <div className="border-b border-slate-900/10 pb-2.5 dark:border-white/10">
                  <AnimatedPersonalName
                    variant="full"
                    minHeightClass="min-h-[1.75rem]"
                    textClassName="text-base"
                  />
                  <div className="mt-0.5 font-mono-tech text-[11px] text-sky-600 dark:text-sky-400">
                    {PERSONAL_INFO.professionalTitle}
                  </div>
                </div>
                <div className="flex items-center gap-2.5 text-sm text-slate-700 dark:text-slate-300">
                  <MapPin className="h-4 w-4 shrink-0 text-sky-500 dark:text-sky-400" />
                  <span>{PERSONAL_INFO.location}</span>
                </div>
                <div className="flex items-center gap-2.5 text-sm text-slate-700 dark:text-slate-300">
                  <Building2 className="h-4 w-4 shrink-0 text-indigo-500 dark:text-indigo-400" />
                  <span>{PERSONAL_INFO.founderRole}</span>
                </div>
                <div className="flex items-center gap-2.5 text-sm text-slate-700 dark:text-slate-300">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-500 dark:text-emerald-400" />
                  <span>{PERSONAL_INFO.coFounderRole}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Narrative & Philosophy */}
          <div className="reveal lg:col-span-7">
            <div className="space-y-5 text-base leading-relaxed text-slate-700 sm:text-lg dark:text-slate-300">
              {PERSONAL_INFO.aboutParagraphs.map((paragraph, index) => (
                <p
                  key={paragraph}
                  className={
                    index === PERSONAL_INFO.aboutParagraphs.length - 1
                      ? 'font-display border-l-2 border-sky-500 pl-4 text-lg font-medium text-slate-950 sm:text-xl dark:border-sky-400 dark:text-white'
                      : ''
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Technical Interests & Philosophy Cards */}
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              <div className="glass-surface rounded-2xl p-5 transition-all hover:border-sky-400/40">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-500/10 text-sky-600 dark:text-sky-400">
                    <Cpu className="h-4 w-4" />
                  </div>
                  <h3 className="font-display text-base font-semibold text-slate-950 dark:text-white">
                    Technical Interests
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  Software development, Android applications, modern web technologies, digital
                  productivity tools, and cybersecurity awareness.
                </p>
              </div>

              <div className="glass-surface rounded-2xl p-5 transition-all hover:border-indigo-400/40">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                    <Compass className="h-4 w-4" />
                  </div>
                  <h3 className="font-display text-base font-semibold text-slate-950 dark:text-white">
                    Development Philosophy
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  Making useful technology accessible—combining clean engineering with purposeful
                  design to solve real-world problems.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
