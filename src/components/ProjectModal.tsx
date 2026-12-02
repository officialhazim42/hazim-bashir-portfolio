import { ArrowUpRight, CheckCircle2, Globe, Layers, ShieldAlert, Wrench, X } from 'lucide-react';
import { useEffect } from 'react';
import { GITHUB_PROFILE_URL, type ProjectItem } from '../data/portfolio';
import { GithubIcon } from './BrandIcons';
import { ProjectVisual } from './ProjectVisual';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-[80] flex items-center justify-center bg-black/75 p-3 backdrop-blur-md sm:p-6"
      onClick={onClose}
    >
      <div
        className="glass-surface relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-slate-900/15 bg-white p-6 shadow-2xl sm:p-9 dark:border-white/15 dark:bg-[#0b0c12]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project case study"
          className="sticky top-0 float-right z-10 flex h-9 w-9 items-center justify-center rounded-full border border-slate-900/10 bg-slate-100 text-slate-700 transition-colors hover:bg-slate-200 dark:border-white/10 dark:bg-white/10 dark:text-slate-200 dark:hover:bg-white/20"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Header Metadata */}
        <div className="mb-4 flex flex-wrap items-center gap-2 pr-12">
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

        <h3
          id="project-modal-title"
          className="font-display text-2xl font-bold text-slate-950 sm:text-4xl dark:text-white"
        >
          {project.title}
        </h3>
        <p className="mt-1.5 text-sm font-medium text-slate-500 sm:text-base dark:text-slate-400">
          {project.subtitle}
        </p>

        {/* Main Visual Cover */}
        <div className="mt-6 aspect-[16/10] w-full overflow-hidden rounded-2xl border border-slate-900/10 dark:border-white/10">
          <ProjectVisual project={project} />
        </div>

        {project.tagline && (
          <div className="mt-5 rounded-2xl border border-emerald-500/20 bg-emerald-500/5 px-4 py-3 font-mono-tech text-xs text-emerald-700 dark:text-emerald-300">
            {project.tagline}
          </div>
        )}

        {/* Overview */}
        <div className="mt-6">
          <h4 className="font-mono-tech text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
            Project Overview
          </h4>
          <p className="mt-2 text-sm leading-relaxed text-slate-700 sm:text-base dark:text-slate-300">
            {project.longDescription}
          </p>
        </div>

        {/* Problem & Solution */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-slate-900/10 bg-slate-50/80 p-4 dark:border-white/10 dark:bg-white/[0.03]">
            <div className="flex items-center gap-2 font-mono-tech text-xs font-semibold tracking-wider text-rose-600 uppercase dark:text-rose-400">
              <ShieldAlert className="h-3.5 w-3.5" />
              <span>Problem Addressed</span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300">
              {project.problem}
            </p>
          </div>
          <div className="rounded-2xl border border-slate-900/10 bg-slate-50/80 p-4 dark:border-white/10 dark:bg-white/[0.03]">
            <div className="flex items-center gap-2 font-mono-tech text-xs font-semibold tracking-wider text-sky-600 uppercase dark:text-sky-400">
              <Wrench className="h-3.5 w-3.5" />
              <span>Engineering Solution</span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300">
              {project.solution}
            </p>
          </div>
        </div>

        {/* Development Challenges if documented */}
        {project.challenges && (
          <div className="mt-4 rounded-2xl border border-slate-900/10 bg-slate-50/80 p-4 dark:border-white/10 dark:bg-white/[0.03]">
            <div className="flex items-center gap-2 font-mono-tech text-xs font-semibold tracking-wider text-indigo-600 uppercase dark:text-indigo-400">
              <Layers className="h-3.5 w-3.5" />
              <span>Development Focus &amp; Challenges</span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300">
              {project.challenges}
            </p>
          </div>
        )}

        {/* Key Features */}
        <div className="mt-6">
          <h4 className="font-mono-tech text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
            Main Features &amp; Highlights
          </h4>
          <ul className="mt-3 space-y-2">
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

        {/* Technology Stack */}
        <div className="mt-6">
          <h4 className="font-mono-tech text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
            Technologies Used
          </h4>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-slate-900/10 bg-slate-100 px-3 py-1 font-mono-tech text-xs text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* External Links */}
        <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-slate-900/10 pt-5 dark:border-white/10">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-slate-950 px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-sky-600 dark:bg-white dark:text-slate-950 dark:hover:bg-sky-400"
            >
              <Globe className="h-4 w-4" />
              <span>Visit Live Project</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          )}

          {project.extraUrls?.map((extra) => (
            <a
              key={extra.url}
              href={extra.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-900/15 px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:border-sky-400/50 hover:text-sky-600 dark:border-white/15 dark:text-slate-200 dark:hover:border-sky-400/50 dark:hover:text-sky-400"
            >
              <span>{extra.label}</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          ))}

          <a
            href={GITHUB_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-900/15 px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:border-slate-900/30 hover:text-slate-950 dark:border-white/15 dark:text-slate-200 dark:hover:border-white/30 dark:hover:text-white"
          >
            <GithubIcon className="h-4 w-4" />
            <span>View on GitHub</span>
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
    </div>
  );
}
