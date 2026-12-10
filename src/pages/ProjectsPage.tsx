import { ArrowUpRight, Eye, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { GithubIcon } from '../components/BrandIcons';
import { ProjectVisual } from '../components/ProjectVisual';
import {
  GITHUB_PROFILE_URL,
  PROJECT_CATEGORIES,
  PROJECTS,
  type ProjectCategory,
} from '../data/portfolio';
import { Link } from '../lib/router';
import { usePageSeo } from '../lib/usePageSeo';

export function ProjectsPage() {
  usePageSeo({
    title: 'Projects — HAZIM BASHIR FAQEER | Digital Products & Initiatives',
    description:
      'Explore all verified web applications, productivity tools, Android concepts, cybersecurity initiatives, and experiments built by Hazim Bashir Faqeer.',
    path: '/projects',
  });

  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All Projects');

  const filteredProjects =
    activeCategory === 'All Projects'
      ? PROJECTS
      : PROJECTS.filter((project) => project.filterCategories.includes(activeCategory));

  const getCategoryCount = (category: ProjectCategory) =>
    category === 'All Projects'
      ? PROJECTS.length
      : PROJECTS.filter((p) => p.filterCategories.includes(category)).length;

  return (
    <section className="relative pt-28 pb-24 sm:pt-36 sm:pb-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6">
          <div className="max-w-3xl">
            <span className="font-mono-tech text-xs font-semibold tracking-[0.22em] text-sky-600 uppercase dark:text-sky-400">
              Complete Project Showcase
            </span>
            <h1 className="font-display mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-5xl dark:text-white">
              Crafted Products, Ventures &amp; Concepts.
            </h1>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-400">
              All {PROJECTS.length} verified digital products, community initiatives, cloud
              development projects, experiments, and mobile concepts.
            </p>
          </div>

          {/* Category Filters */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const active = activeCategory === category;
              const count = getCategoryCount(category);
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-medium transition-all ${
                    active
                      ? 'bg-slate-950 text-white shadow-md dark:bg-white dark:text-slate-950'
                      : 'border border-slate-900/10 bg-white/70 text-slate-600 hover:border-sky-400/50 hover:text-slate-950 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300 dark:hover:text-white'
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`rounded-md px-1.5 py-0.5 font-mono-tech text-[10px] ${
                      active
                        ? 'bg-white/15 text-white dark:bg-slate-950/15 dark:text-slate-950'
                        : 'bg-slate-900/5 text-slate-500 dark:bg-white/10 dark:text-slate-400'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, idx) => (
            <article
              key={project.id}
              className={`group glass-surface relative flex flex-col overflow-hidden rounded-3xl transition-all duration-300 hover:-translate-y-1.5 hover:border-sky-400/40 hover:shadow-[0_20px_50px_rgba(2,132,199,0.12)] dark:hover:shadow-[0_20px_50px_rgba(56,189,248,0.1)] ${
                idx === 0 && activeCategory === 'All Projects' ? 'md:col-span-2 lg:col-span-2' : ''
              }`}
            >
              <Link
                to={`/projects/${project.id}`}
                className="relative block aspect-[16/10] w-full overflow-hidden border-b border-slate-900/10 dark:border-white/10"
              >
                <ProjectVisual project={project} />
              </Link>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono-tech text-xs font-medium tracking-widest text-sky-600 dark:text-sky-400">
                      PROJECT {project.number}
                    </span>
                    <div className="flex flex-wrap items-center gap-1.5">
                      {project.role && (
                        <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono-tech text-[10px] font-medium text-emerald-700 dark:text-emerald-300">
                          {project.role}
                        </span>
                      )}
                      <span className="rounded-full border border-indigo-500/25 bg-indigo-500/10 px-2.5 py-0.5 font-mono-tech text-[10px] font-medium text-indigo-700 dark:text-indigo-300">
                        {project.statusBadge}
                      </span>
                    </div>
                  </div>

                  <h2 className="font-display mt-3 text-xl font-bold text-slate-950 transition-colors group-hover:text-sky-600 dark:text-white dark:group-hover:text-sky-400">
                    <Link to={`/projects/${project.id}`}>{project.title}</Link>
                  </h2>
                  <p className="mt-0.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                    {project.subtitle}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {project.description}
                  </p>

                  {project.tagline && (
                    <div className="mt-3 inline-flex items-center gap-1.5 font-mono-tech text-[11px] text-emerald-700 dark:text-emerald-400">
                      <Sparkles className="h-3.5 w-3.5 shrink-0" />
                      <span>{project.tagline}</span>
                    </div>
                  )}
                </div>

                <div className="mt-6">
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.slice(0, 5).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-slate-900/10 bg-slate-100/80 px-2.5 py-1 font-mono-tech text-[11px] text-slate-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-slate-900/10 pt-4 dark:border-white/10">
                    <Link
                      to={`/projects/${project.id}`}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-slate-950 px-3.5 py-2 text-xs font-semibold text-white transition-all hover:bg-sky-600 dark:bg-white dark:text-slate-950 dark:hover:bg-sky-400"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      <span>View Project</span>
                    </Link>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl border border-slate-900/10 px-3.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:border-sky-400/50 hover:text-sky-600 dark:border-white/15 dark:text-slate-200 dark:hover:border-sky-400/50 dark:hover:text-sky-400"
                      >
                        <span>
                          {project.id === 'netgalleryhb' ? 'Visit Official Website' : 'Live Demo'}
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}

                    {project.id === 'netgalleryhb' && project.socialLinks?.[0] && (
                      <a
                        href={project.socialLinks[0].url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl border border-slate-900/10 px-3.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:border-pink-400/50 hover:text-pink-600 dark:border-white/15 dark:text-slate-200 dark:hover:border-pink-400/50 dark:hover:text-pink-400"
                      >
                        <span>{project.socialLinks[0].label}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}

                    <a
                      href={project.githubUrl ?? GITHUB_PROFILE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={
                        !project.liveUrl && project.githubUrl
                          ? `View ${project.title} source on GitHub`
                          : `View ${project.title} on GitHub`
                      }
                      className="ml-auto inline-flex items-center gap-1.5 rounded-xl border border-slate-900/10 px-3 py-2 text-xs font-medium text-slate-600 transition-colors hover:border-slate-900/25 hover:text-slate-950 dark:border-white/10 dark:text-slate-300 dark:hover:border-white/25 dark:hover:text-white"
                    >
                      <GithubIcon className="h-3.5 w-3.5" />
                      <span>{!project.liveUrl && project.githubUrl ? 'View Source' : 'View on GitHub'}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
