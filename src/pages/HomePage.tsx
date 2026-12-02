import { ArrowRight, Briefcase, Code2, Eye, Layers, Sparkles, UserCheck } from 'lucide-react';
import { GithubIcon } from '../components/BrandIcons';
import { MagneticButton } from '../components/MagneticButton';
import { ProjectVisual } from '../components/ProjectVisual';
import { HeroSection } from '../components/sections/HeroSection';
import { GITHUB_PROFILE_URL, PERSONAL_INFO, PROJECTS } from '../data/portfolio';
import { Link } from '../lib/router';
import { usePageSeo } from '../lib/usePageSeo';

interface HomePageProps {
  onOpenResume: () => void;
}

const FEATURED_IDS = ['pdfshub', 'chroma-studio', 'lifetools'];
const TECH_HIGHLIGHTS = [
  { name: 'React & TypeScript', group: 'Frontend' },
  { name: 'Android & Firebase', group: 'Mobile' },
  { name: 'Neon PostgreSQL', group: 'Database' },
  { name: 'Cloudflare Workers & R2', group: 'Cloud Edge' },
  { name: 'Tailwind CSS & Vite', group: 'UI Systems' },
  { name: 'Playwright & Git', group: 'Tooling' },
];

export function HomePage({ onOpenResume }: HomePageProps) {
  usePageSeo({
    title: 'HAZIM BASHIR FAQEER | Software Developer & Digital Product Creator',
    description:
      'Discover the projects, digital products, and technology initiatives of Hazim Bashir Faqeer — Software Developer, Android Developer, and Digital Product Creator.',
    path: '/',
  });

  const featuredProjects = PROJECTS.filter((p) => FEATURED_IDS.includes(p.id));

  return (
    <>
      <HeroSection onOpenResume={onOpenResume} />

      {/* Short About Preview */}
      <section className="relative border-t border-slate-900/10 py-16 sm:py-24 dark:border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="glass-surface grid items-center gap-8 rounded-3xl p-6 sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <span className="inline-flex items-center gap-2 font-mono-tech text-xs font-semibold tracking-[0.2em] text-sky-600 uppercase dark:text-sky-400">
                <UserCheck className="h-3.5 w-3.5" />
                <span>About Me</span>
              </span>
              <h2 className="font-display mt-3 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl dark:text-white">
                {PERSONAL_INFO.aboutHeading}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                {PERSONAL_INFO.aboutParagraphs[0]} {PERSONAL_INFO.aboutParagraphs[3]}
              </p>
            </div>
            <div className="flex lg:col-span-4 lg:justify-end">
              <Link
                to="/about"
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-950 px-6 py-3.5 text-sm font-semibold text-white transition-all hover:bg-sky-600 sm:w-auto dark:bg-white dark:text-slate-950 dark:hover:bg-sky-400"
              >
                <span>Explore About Me</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects Preview (3 Flagship Products) */}
      <section className="relative py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <span className="inline-flex items-center gap-2 font-mono-tech text-xs font-semibold tracking-[0.2em] text-sky-600 uppercase dark:text-sky-400">
                <Layers className="h-3.5 w-3.5" />
                <span>Featured Work</span>
              </span>
              <h2 className="font-display mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
                Selected Digital Products.
              </h2>
            </div>
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 self-start rounded-2xl border border-slate-900/15 bg-white/80 px-5 py-2.5 text-xs font-semibold text-slate-900 transition-all hover:border-sky-400/50 hover:text-sky-600 sm:self-auto dark:border-white/15 dark:bg-white/[0.04] dark:text-white dark:hover:text-sky-400"
            >
              <span>View All {PROJECTS.length} Projects</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.map((project) => (
              <article
                key={project.id}
                className="group glass-surface flex flex-col overflow-hidden rounded-3xl transition-all duration-300 hover:-translate-y-1 hover:border-sky-400/40"
              >
                <Link
                  to={`/projects/${project.id}`}
                  className="relative block aspect-[16/10] w-full overflow-hidden border-b border-slate-900/10 dark:border-white/10"
                >
                  <ProjectVisual project={project} />
                </Link>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <span className="font-mono-tech text-[11px] font-medium tracking-widest text-sky-600 dark:text-sky-400">
                      PROJECT {project.number}
                    </span>
                    <h3 className="font-display mt-2 text-xl font-bold text-slate-950 dark:text-white">
                      <Link to={`/projects/${project.id}`} className="hover:text-sky-600 dark:hover:text-sky-400">
                        {project.title}
                      </Link>
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm text-slate-600 dark:text-slate-300">
                      {project.description}
                    </p>
                  </div>
                  <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-slate-900/10 pt-4 dark:border-white/10">
                    <Link
                      to={`/projects/${project.id}`}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-slate-950 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-sky-600 dark:bg-white dark:text-slate-950 dark:hover:bg-sky-400"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      <span>Case Study</span>
                    </Link>
                    <a
                      href={GITHUB_PROFILE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ml-auto inline-flex items-center gap-1.5 rounded-xl border border-slate-900/10 px-3 py-2 text-xs font-medium text-slate-600 transition-colors hover:text-slate-950 dark:border-white/10 dark:text-slate-300 dark:hover:text-white"
                    >
                      <GithubIcon className="h-3.5 w-3.5" />
                      <span>View on GitHub</span>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Selected Technology & Experience Highlights */}
      <section className="relative py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          {/* Skills Highlight */}
          <div className="glass-surface flex flex-col justify-between rounded-3xl p-6 sm:p-8">
            <div>
              <span className="inline-flex items-center gap-2 font-mono-tech text-xs font-semibold tracking-[0.2em] text-sky-600 uppercase dark:text-sky-400">
                <Code2 className="h-3.5 w-3.5" />
                <span>Core Stack</span>
              </span>
              <h2 className="font-display mt-3 text-2xl font-bold text-slate-950 dark:text-white">
                Technologies &amp; Craft.
              </h2>
              <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {TECH_HIGHLIGHTS.map((tech) => (
                  <div
                    key={tech.name}
                    className="rounded-xl border border-slate-900/10 bg-white/70 p-3 dark:border-white/10 dark:bg-white/[0.03]"
                  >
                    <div className="font-mono-tech text-[10px] text-sky-600 uppercase dark:text-sky-400">
                      {tech.group}
                    </div>
                    <div className="mt-1 text-xs font-semibold text-slate-900 dark:text-white">
                      {tech.name}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-6">
              <Link
                to="/skills"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-900/15 px-4 py-2.5 text-xs font-semibold text-slate-900 transition-colors hover:border-sky-400/50 hover:text-sky-600 dark:border-white/15 dark:text-white dark:hover:text-sky-400"
              >
                <span>Explore My Skills</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* Experience Highlight */}
          <div className="glass-surface flex flex-col justify-between rounded-3xl p-6 sm:p-8">
            <div>
              <span className="inline-flex items-center gap-2 font-mono-tech text-xs font-semibold tracking-[0.2em] text-indigo-600 uppercase dark:text-indigo-400">
                <Briefcase className="h-3.5 w-3.5" />
                <span>Leadership &amp; Ventures</span>
              </span>
              <h2 className="font-display mt-3 text-2xl font-bold text-slate-950 dark:text-white">
                Building &amp; Leading Initiatives.
              </h2>
              <div className="mt-5 space-y-3">
                <div className="rounded-2xl border border-slate-900/10 bg-white/70 p-4 dark:border-white/10 dark:bg-white/[0.03]">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-sm font-bold text-slate-950 dark:text-white">
                      NET GALLERY HB
                    </span>
                    <span className="font-mono-tech text-[10px] text-sky-600 uppercase dark:text-sky-400">
                      Co-Founder
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                    Digital services, documentation, printing &amp; photography platform in Ganderbal, J&amp;K.
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-900/10 bg-white/70 p-4 dark:border-white/10 dark:bg-white/[0.03]">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-sm font-bold text-slate-950 dark:text-white">
                      CYBERGUARD YUVA
                    </span>
                    <span className="font-mono-tech text-[10px] text-emerald-600 uppercase dark:text-emerald-400">
                      Co-Founder
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                    Youth cybersecurity awareness initiative — Secure. Educate. Empower.
                  </p>
                </div>
              </div>
            </div>
            <div className="mt-6">
              <Link
                to="/experience"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-900/15 px-4 py-2.5 text-xs font-semibold text-slate-900 transition-colors hover:border-sky-400/50 hover:text-sky-600 dark:border-white/15 dark:text-white dark:hover:text-sky-400"
              >
                <span>View Experience</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Call-To-Action Banner */}
      <section className="relative py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="glass-surface relative overflow-hidden rounded-3xl p-8 text-center sm:p-14">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full bg-sky-500/15 blur-3xl"
            />
            <span className="inline-flex items-center gap-1.5 font-mono-tech text-xs font-semibold tracking-[0.2em] text-sky-600 uppercase dark:text-sky-400">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Collaborate</span>
            </span>
            <h2 className="font-display mx-auto mt-3 max-w-2xl text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
              {PERSONAL_INFO.contactHeading}
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-slate-600 sm:text-base dark:text-slate-300">
              {PERSONAL_INFO.contactDescription}
            </p>
            <div className="mt-7 flex justify-center">
              <Link to="/contact">
                <MagneticButton className="inline-flex items-center gap-2 rounded-2xl bg-slate-950 px-7 py-3.5 text-sm font-semibold text-white shadow-lg transition-all hover:bg-sky-600 dark:bg-white dark:text-slate-950 dark:hover:bg-sky-400">
                  <span>Get In Touch</span>
                  <ArrowRight className="h-4 w-4" />
                </MagneticButton>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
