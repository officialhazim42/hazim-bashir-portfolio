import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Globe,
  Layers,
  ShieldAlert,
  Wrench,
} from 'lucide-react';
import { GithubIcon } from '../components/BrandIcons';
import { ProjectVisual } from '../components/ProjectVisual';
import { GITHUB_PROFILE_URL, PROJECTS } from '../data/portfolio';
import { Link } from '../lib/router';
import { usePageSeo } from '../lib/usePageSeo';
import { NotFoundPage } from './NotFoundPage';

interface ProjectDetailPageProps {
  projectId: string;
}

export function ProjectDetailPage({ projectId }: ProjectDetailPageProps) {
  const index = PROJECTS.findIndex((p) => p.id === projectId);
  const project = index >= 0 ? PROJECTS[index] : null;

  usePageSeo({
    title: project
      ? `${project.title} — HAZIM BASHIR FAQEER`
      : 'Project Not Found — HAZIM BASHIR FAQEER',
    description: project ? project.description : 'Requested project case study.',
    path: `/projects/${projectId}`,
  });

  if (!project) {
    return <NotFoundPage />;
  }

  const prevProject = PROJECTS[(index - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(index + 1) % PROJECTS.length];

  return (
    <article className="relative pt-28 pb-24 sm:pt-36 sm:pb-32">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 rounded-xl border border-slate-900/10 bg-white/70 px-3.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:border-sky-400/50 hover:text-sky-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300 dark:hover:text-sky-400"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to All Projects</span>
        </Link>

        <div className="mt-6 flex flex-wrap items-center gap-2">
          <span className="font-mono-tech text-xs font-medium tracking-widest text-sky-600 dark:text-sky-400">
            PROJECT {project.number}
          </span>
          <span className="rounded-full border border-slate-900/10 bg-slate-100 px-2.5 py-0.5 font-mono-tech text-[11px] text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
            {project.statusGroup}
          </span>
          <span className="rounded-full border border-indigo-500/30 bg-indigo-500/10 px-2.5 py-0.5 font-mono-tech text-[11px] text-indigo-600 dark:text-indigo-300">
            {project.statusBadge}
          </span>
          {project.role && (
            <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono-tech text-[11px] text-emerald-600 dark:text-emerald-400">
              {project.role}
            </span>
          )}
        </div>

        <h1 className="font-display mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-5xl dark:text-white">
          {project.title}
        </h1>
        <p className="mt-2 text-base font-medium text-slate-500 sm:text-lg dark:text-slate-400">
          {project.subtitle}
        </p>

        <div className="mt-8 aspect-[16/10] w-full overflow-hidden rounded-3xl border border-slate-900/10 shadow-xl dark:border-white/10">
          <ProjectVisual project={project} />
        </div>

        {project.tagline && (
          <div className="mt-6 rounded-2xl border border-emerald-500/20 bg-emerald-500/5 px-5 py-3.5 font-mono-tech text-xs text-emerald-700 dark:text-emerald-300">
            {project.tagline}
          </div>
        )}

        <div className="glass-surface mt-8 rounded-3xl p-6 sm:p-9">
          <h2 className="font-mono-tech text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
            Project Overview
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-700 whitespace-pre-line dark:text-slate-300">
            {project.longDescription}
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-slate-900/10 bg-slate-50/80 p-5 dark:border-white/10 dark:bg-white/[0.03]">
              <div className="flex items-center gap-2 font-mono-tech text-xs font-semibold tracking-wider text-rose-600 uppercase dark:text-rose-400">
                <ShieldAlert className="h-3.5 w-3.5" />
                <span>Problem Addressed</span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {project.problem}
              </p>
            </div>
            <div className="rounded-2xl border border-slate-900/10 bg-slate-50/80 p-5 dark:border-white/10 dark:bg-white/[0.03]">
              <div className="flex items-center gap-2 font-mono-tech text-xs font-semibold tracking-wider text-sky-600 uppercase dark:text-sky-400">
                <Wrench className="h-3.5 w-3.5" />
                <span>Engineering Solution</span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {project.solution}
              </p>
            </div>
          </div>

          {project.challenges && (
            <div className="mt-4 rounded-2xl border border-slate-900/10 bg-slate-50/80 p-5 dark:border-white/10 dark:bg-white/[0.03]">
              <div className="flex items-center gap-2 font-mono-tech text-xs font-semibold tracking-wider text-indigo-600 uppercase dark:text-indigo-400">
                <Layers className="h-3.5 w-3.5" />
                <span>Development Focus &amp; Challenges</span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {project.challenges}
              </p>
            </div>
          )}

          <div className="mt-8">
            <h2 className="font-mono-tech text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
              Main Features &amp; Highlights
            </h2>
            <ul className="mt-3 space-y-2.5">
              {project.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-500 dark:text-sky-400" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8">
            <h2 className="font-mono-tech text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
              Technologies Used
            </h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-slate-900/10 bg-slate-100 px-3 py-1.5 font-mono-tech text-xs text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-slate-900/10 pt-6 dark:border-white/10">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-slate-950 px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-sky-600 dark:bg-white dark:text-slate-950 dark:hover:bg-sky-400"
              >
                <Globe className="h-4 w-4" />
                <span>
                  {project.id === 'netgalleryhb' ? 'Visit Official Website' : 'Visit Live Project'}
                </span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            )}

            {project.extraUrls?.map((extra) => (
              <a
                key={extra.url}
                href={extra.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-900/15 px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:border-sky-400/50 hover:text-sky-600 dark:border-white/15 dark:text-slate-200 dark:hover:text-sky-400"
              >
                <span>{extra.label}</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            ))}

            <a
              href={project.githubUrl ?? GITHUB_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-900/15 px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:border-slate-900/30 hover:text-slate-950 dark:border-white/15 dark:text-slate-200 dark:hover:border-white/30 dark:hover:text-white"
            >
              <GithubIcon className="h-4 w-4" />
              <span>{!project.liveUrl && project.githubUrl ? 'View Source' : 'View on GitHub'}</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>

            {project.socialLinks?.map((social) => (
              <a
                key={social.url}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-900/10 bg-slate-50 px-3.5 py-2 text-xs font-medium text-slate-600 transition-colors hover:border-sky-400/50 hover:text-sky-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:text-sky-400"
              >
                <span>{social.label}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            ))}
          </div>
        </div>

        {/* Previous / Next Project */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <Link
            to={`/projects/${prevProject.id}`}
            className="glass-surface group flex items-center justify-between rounded-2xl p-5 transition-all hover:border-sky-400/40"
          >
            <div>
              <div className="font-mono-tech text-[10px] text-slate-500 uppercase">
                Previous Project
              </div>
              <div className="font-display mt-1 text-base font-bold text-slate-950 group-hover:text-sky-600 dark:text-white dark:group-hover:text-sky-400">
                {prevProject.title}
              </div>
            </div>
            <ArrowLeft className="h-4 w-4 text-slate-400" />
          </Link>
          <Link
            to={`/projects/${nextProject.id}`}
            className="glass-surface group flex items-center justify-between rounded-2xl p-5 text-right transition-all hover:border-sky-400/40"
          >
            <ArrowRight className="h-4 w-4 text-slate-400" />
            <div>
              <div className="font-mono-tech text-[10px] text-slate-500 uppercase">
                Next Project
              </div>
              <div className="font-display mt-1 text-base font-bold text-slate-950 group-hover:text-sky-600 dark:text-white dark:group-hover:text-sky-400">
                {nextProject.title}
              </div>
            </div>
          </Link>
        </div>
      </div>
    </article>
  );
}
