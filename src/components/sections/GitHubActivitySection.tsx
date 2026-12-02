import { ArrowUpRight, BookOpen, Code2, ExternalLink, FolderGit2, GitBranch } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  GITHUB_FALLBACK_REPOS,
  PERSONAL_INFO,
  type GitHubRepoSummary,
} from '../../data/portfolio';
import { assetUrl } from '../../lib/assetUrl';
import { AnimatedPersonalName } from '../AnimatedPersonalName';
import { GithubIcon } from '../BrandIcons';

interface GitHubUserProfile {
  login: string;
  name: string | null;
  avatar_url: string;
  html_url: string;
  public_repos: number;
  followers: number;
  following: number;
}

const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: '#3178C6',
  JavaScript: '#F7DF1E',
  HTML: '#E34F26',
  CSS: '#1572B6',
  Python: '#3776AB',
};

export function GitHubActivitySection() {
  const [profile, setProfile] = useState<GitHubUserProfile | null>(null);
  const [repos, setRepos] = useState<GitHubRepoSummary[]>(GITHUB_FALLBACK_REPOS);
  const [loading, setLoading] = useState(true);
  const [usingFallback, setUsingFallback] = useState(false);

  useEffect(() => {
    let active = true;

    async function fetchGitHub() {
      try {
        const [userRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${PERSONAL_INFO.githubHandle}`),
          fetch(
            `https://api.github.com/users/${PERSONAL_INFO.githubHandle}/repos?per_page=100&sort=updated`
          ),
        ]);

        if (!userRes.ok || !reposRes.ok) {
          throw new Error('GitHub API unavailable');
        }

        const userData = (await userRes.json()) as GitHubUserProfile;
        const reposData = (await reposRes.json()) as GitHubRepoSummary[];

        if (!active) return;

        setProfile(userData);
        const filtered = reposData
          .filter((r) => r.name.toLowerCase() !== PERSONAL_INFO.githubHandle.toLowerCase())
          .slice(0, 6);
        if (filtered.length > 0) {
          setRepos(filtered);
        }
        setUsingFallback(false);
      } catch {
        if (!active) return;
        setUsingFallback(true);
      } finally {
        if (active) setLoading(false);
      }
    }

    fetchGitHub();
    return () => {
      active = false;
    };
  }, []);

  const publicReposCount = profile?.public_repos ?? 15;

  return (
    <section id="github" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="font-mono-tech text-xs font-semibold tracking-[0.22em] text-sky-600 uppercase dark:text-sky-400">
              05 // Developer Activity &amp; Open Source
            </span>
            <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl dark:text-white">
              GitHub Repositories &amp; Code Craft.
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-400">
              Public repositories, web utilities, and open-source code maintained on GitHub.
            </p>
          </div>

          <a
            href={PERSONAL_INFO.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 self-start rounded-2xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition-all hover:bg-sky-600 md:self-auto dark:bg-white dark:text-slate-950 dark:hover:bg-sky-400"
          >
            <GithubIcon className="h-4 w-4" />
            <span>View GitHub Profile</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          {/* GitHub Profile Card */}
          <div className="reveal lg:col-span-4">
            <div className="glass-surface relative flex h-full flex-col justify-between overflow-hidden rounded-3xl p-6 sm:p-8">
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono-tech text-[11px] tracking-widest text-sky-600 uppercase dark:text-sky-400">
                    GitHub Profile
                  </span>
                  <span className="rounded-full border border-slate-900/10 bg-slate-100 px-2.5 py-0.5 font-mono-tech text-[10px] text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
                    {loading ? 'Syncing…' : usingFallback ? 'Cached Snapshot' : 'Live API'}
                  </span>
                </div>

                <div className="mt-6 flex items-center gap-4">
                  <img
                    src={profile?.avatar_url ?? assetUrl('images/hazim-profile.jpg')}
                    alt="Hazim Bashir Faqeer GitHub avatar"
                    onError={(e) => {
                      e.currentTarget.src = assetUrl('images/hazim-profile.jpg');
                    }}
                    className="h-16 w-16 rounded-2xl border border-slate-900/10 object-cover dark:border-white/15"
                  />
                  <div className="min-w-0 flex-1">
                    <h3 className="sr-only">{profile?.name ?? PERSONAL_INFO.fullName}</h3>
                    <AnimatedPersonalName
                      variant="full"
                      minHeightClass="min-h-[1.75rem]"
                      textClassName="text-base sm:text-lg"
                    />
                    <a
                      href={PERSONAL_INFO.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono-tech text-xs text-sky-600 hover:underline dark:text-sky-400"
                    >
                      @{PERSONAL_INFO.githubHandle}
                    </a>
                  </div>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  Building client-side web utilities, color &amp; image tools, PDF workflows, and
                  modern full-stack applications.
                </p>

                <div className="mt-6 grid grid-cols-2 gap-3">
                  <div className="rounded-2xl border border-slate-900/10 bg-white/70 p-4 dark:border-white/10 dark:bg-white/[0.03]">
                    <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <FolderGit2 className="h-3.5 w-3.5 text-sky-500 dark:text-sky-400" />
                      <span>Public Repos</span>
                    </div>
                    <div className="font-display mt-1.5 text-2xl font-bold text-slate-950 dark:text-white">
                      {publicReposCount}
                    </div>
                  </div>
                  <div className="rounded-2xl border border-slate-900/10 bg-white/70 p-4 dark:border-white/10 dark:bg-white/[0.03]">
                    <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <GitBranch className="h-3.5 w-3.5 text-indigo-500 dark:text-indigo-400" />
                      <span>Focus</span>
                    </div>
                    <div className="font-display mt-1.5 text-lg font-bold text-slate-950 dark:text-white">
                      Web &amp; Mobile
                    </div>
                  </div>
                </div>
              </div>

              <a
                href={`${PERSONAL_INFO.githubUrl}?tab=repositories`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-900/10 bg-slate-100/80 px-4 py-2.5 text-xs font-semibold text-slate-800 transition-colors hover:border-sky-400/50 hover:text-sky-600 dark:border-white/10 dark:bg-white/[0.05] dark:text-slate-200 dark:hover:text-sky-400"
              >
                <BookOpen className="h-3.5 w-3.5" />
                <span>Browse All Repositories</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Public Repository Grid */}
          <div className="reveal grid gap-4 sm:grid-cols-2 lg:col-span-8">
            {repos.map((repo) => {
              const langColor = repo.language
                ? LANGUAGE_COLORS[repo.language] ?? '#38BDF8'
                : '#64748B';
              return (
                <div
                  key={repo.id}
                  className="glass-surface group flex flex-col justify-between rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 hover:border-sky-400/40"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <a
                        href={repo.html_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-display flex items-center gap-2 text-base font-bold text-slate-950 transition-colors group-hover:text-sky-600 dark:text-white dark:group-hover:text-sky-400"
                      >
                        <Code2 className="h-4 w-4 shrink-0 text-sky-500 dark:text-sky-400" />
                        <span className="truncate">{repo.name}</span>
                      </a>
                      <a
                        href={repo.html_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${repo.name} on GitHub`}
                        className="text-slate-400 transition-colors hover:text-sky-500"
                      >
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    </div>

                    <p className="mt-2.5 line-clamp-2 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300">
                      {repo.description || 'Public software repository by Hazim Bashir Faqeer.'}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-900/10 pt-3 dark:border-white/10">
                    <div className="flex items-center gap-2 font-mono-tech text-[11px] text-slate-600 dark:text-slate-400">
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: langColor }}
                      />
                      <span>{repo.language || 'Code'}</span>
                    </div>

                    {repo.homepage && (
                      <a
                        href={repo.homepage}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono-tech text-[11px] text-sky-600 hover:underline dark:text-sky-400"
                      >
                        <span>Live</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
