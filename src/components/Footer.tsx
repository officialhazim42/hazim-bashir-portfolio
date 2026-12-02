import { Mail, Play } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolio';
import { AnimatedPersonalName } from './AnimatedPersonalName';
import { GithubIcon, InstagramIcon } from './BrandIcons';

const CURRENT_YEAR = new Date().getFullYear();

interface FooterProps {
  onReplayIntro: () => void;
}

export function Footer({ onReplayIntro }: FooterProps) {

  return (
    <footer className="border-t border-slate-900/10 py-10 dark:border-white/10">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <AnimatedPersonalName
            variant="full"
            suffix="."
            minHeightClass="min-h-[1.75rem]"
            textClassName="text-base sm:text-lg"
          />
          <p className="mt-1 font-mono-tech text-xs text-slate-500 dark:text-slate-400">
            {PERSONAL_INFO.motto} — {PERSONAL_INFO.location}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs text-slate-600 dark:text-slate-400">
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            className="inline-flex items-center gap-1.5 transition-colors hover:text-sky-600 dark:hover:text-sky-400"
          >
            <Mail className="h-3.5 w-3.5" />
            <span>{PERSONAL_INFO.email}</span>
          </a>
          <a
            href={PERSONAL_INFO.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-sky-600 dark:hover:text-sky-400"
          >
            <GithubIcon className="h-3.5 w-3.5" />
            <span>github.com/{PERSONAL_INFO.githubHandle}</span>
          </a>
          <a
            href={PERSONAL_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-sky-600 dark:hover:text-sky-400"
          >
            <InstagramIcon className="h-3.5 w-3.5" />
            <span>{PERSONAL_INFO.instagramHandle}</span>
          </a>
          <button
            type="button"
            onClick={onReplayIntro}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-900/10 px-2.5 py-1 text-xs font-medium text-slate-700 transition-colors hover:border-sky-400/50 hover:text-sky-600 dark:border-white/10 dark:text-slate-300 dark:hover:text-sky-400"
          >
            <Play className="h-3 w-3 text-sky-500 dark:text-sky-400" />
            <span>Replay Intro</span>
          </button>
          <span className="inline-flex items-center gap-1.5">
            &copy; {CURRENT_YEAR}{' '}
            <AnimatedPersonalName variant="full" inline textClassName="text-xs" />
          </span>
        </div>
      </div>
    </footer>
  );
}
