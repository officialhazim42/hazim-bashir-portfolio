import {
  ArrowDownRight,
  ArrowRight,
  Code2,
  Download,
  Mail,
  MapPin,
  Shield,
  Smartphone,
} from 'lucide-react';
import { useState } from 'react';
import { PERSONAL_INFO } from '../../data/portfolio';
import { assetUrl } from '../../lib/assetUrl';
import { Link } from '../../lib/router';
import { AnimatedPersonalName } from '../AnimatedPersonalName';
import { GithubIcon, InstagramIcon } from '../BrandIcons';
import { MagneticButton } from '../MagneticButton';

interface HeroSectionProps {
  onOpenResume: () => void;
}

export function HeroSection({ onOpenResume }: HeroSectionProps) {
  const [mousePos, setMousePos] = useState({ x: 50, y: 35 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePos({ x, y });
  };

  return (
    <section
      id="top"
      onMouseMove={handleMouseMove}
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-24"
    >
      {/* Interactive Radial Spotlight & Architectural Grid */}
      <div aria-hidden="true" className="bg-arch-grid pointer-events-none absolute inset-0" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          background: `radial-gradient(650px circle at ${mousePos.x}% ${mousePos.y}%, rgba(56, 189, 248, 0.12), transparent 60%)`,
        }}
      />
      <div
        aria-hidden="true"
        className="animate-pulse-slow pointer-events-none absolute -top-24 right-[-10%] h-[420px] w-[420px] rounded-full bg-indigo-500/15 blur-[120px] dark:bg-indigo-500/20"
      />
      <div
        aria-hidden="true"
        className="animate-pulse-slow pointer-events-none absolute bottom-[-10%] left-[-8%] h-[360px] w-[360px] rounded-full bg-sky-500/15 blur-[110px] dark:bg-sky-500/15"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Editorial Identity & Copy */}
          <div className="lg:col-span-7">
            <div
              className="hero-stagger inline-flex items-center gap-2.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-300"
              style={{ animationDelay: '60ms' }}
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span>Available for Opportunities</span>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-1">
              <AnimatedPersonalName
                variant="full"
                inline
                textClassName="text-sm sm:text-base"
              />
              <span
                className="hero-stagger hidden h-1 w-1 rounded-full bg-slate-400 sm:inline-block"
                style={{ animationDelay: '180ms' }}
              />
              <span
                className="hero-stagger font-mono-tech text-xs tracking-wider text-slate-500 dark:text-slate-400"
                style={{ animationDelay: '200ms' }}
              >
                {PERSONAL_INFO.motto}
              </span>
            </div>

            <h1
              className="hero-stagger font-display mt-4 text-4xl leading-[1.06] font-bold tracking-tight text-slate-950 sm:text-5xl md:text-6xl lg:text-[64px] dark:text-white"
              style={{ animationDelay: '220ms' }}
            >
              Turning Ideas Into{' '}
              <span className="text-gradient-accent">Digital Experiences.</span>
            </h1>

            <p
              className="hero-stagger mt-3 font-mono-tech text-xs tracking-wide text-slate-500 sm:text-sm dark:text-slate-400"
              style={{ animationDelay: '260ms' }}
            >
              {PERSONAL_INFO.tagline}
            </p>

            <p
              className="hero-stagger mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300"
              style={{ animationDelay: '300ms' }}
            >
              {PERSONAL_INFO.heroIntro}
            </p>

            {/* Role Pills */}
            <div
              className="hero-stagger mt-6 flex flex-wrap gap-2"
              style={{ animationDelay: '360ms' }}
            >
              {[
                'Software Developer',
                'Android Developer',
                'Digital Product Creator',
                'Co-Founder • Net Gallery HB',
                'Co-Founder • CyberGuard YUVA',
              ].map((role) => (
                  <span
                    key={role}
                    className="rounded-lg border border-slate-900/10 bg-white/70 px-3 py-1 font-mono-tech text-[11px] text-slate-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300"
                  >
                    {role}
                  </span>
                )
              )}
            </div>

            {/* Primary CTAs */}
            <div
              className="hero-stagger mt-8 flex flex-wrap items-center gap-3.5"
              style={{ animationDelay: '440ms' }}
            >
              <Link to="/projects">
                <MagneticButton className="group inline-flex items-center gap-2.5 rounded-2xl bg-slate-950 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-slate-950/15 transition-all hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:shadow-white/10 dark:hover:bg-slate-200">
                  <span>Explore Projects</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </MagneticButton>
              </Link>

              <Link to="/contact">
                <MagneticButton className="inline-flex items-center gap-2 rounded-2xl border border-slate-900/15 bg-white/80 px-6 py-3.5 text-sm font-semibold text-slate-900 backdrop-blur-md transition-all hover:border-sky-400/50 hover:text-sky-600 dark:border-white/15 dark:bg-white/[0.05] dark:text-white dark:hover:border-sky-400/50 dark:hover:text-sky-400">
                  <span>Contact Me</span>
                  <ArrowDownRight className="h-4 w-4" />
                </MagneticButton>
              </Link>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 rounded-2xl border border-slate-900/10 px-5 py-3.5 text-sm font-medium text-slate-700 transition-colors hover:border-slate-900/25 hover:text-slate-950 dark:border-white/10 dark:text-slate-300 dark:hover:border-white/25 dark:hover:text-white"
              >
                <Download className="h-4 w-4" />
                <span>Download Resume</span>
              </button>
            </div>

            {/* Social & Location Row */}
            <div
              className="hero-stagger mt-8 flex flex-wrap items-center gap-5 border-t border-slate-900/10 pt-6 text-xs text-slate-600 dark:border-white/10 dark:text-slate-400"
              style={{ animationDelay: '520ms' }}
            >
              <a
                href={PERSONAL_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-sky-600 dark:hover:text-sky-400"
              >
                <GithubIcon className="h-4 w-4" />
                <span>github.com/{PERSONAL_INFO.githubHandle}</span>
              </a>
              <a
                href={PERSONAL_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-sky-600 dark:hover:text-sky-400"
              >
                <InstagramIcon className="h-4 w-4" />
                <span>{PERSONAL_INFO.instagramHandle}</span>
              </a>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="inline-flex items-center gap-2 transition-colors hover:text-sky-600 dark:hover:text-sky-400"
              >
                <Mail className="h-4 w-4" />
                <span>{PERSONAL_INFO.email}</span>
              </a>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-sky-500 dark:text-sky-400" />
                <span>Ganderbal, Jammu &amp; Kashmir</span>
              </span>
            </div>
          </div>

          {/* Right Column: Custom Developer Identity Graphic + Profile Portrait */}
          <div
            className="hero-stagger lg:col-span-5"
            style={{ animationDelay: '320ms' }}
          >
            <div className="relative mx-auto max-w-md">
              {/* Outer Ambient Glow */}
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-[32px] bg-gradient-to-tr from-sky-500/25 via-indigo-500/20 to-purple-500/20 opacity-75 blur-2xl"
              />

              {/* Main Identity Frame */}
              <div className="glass-surface relative overflow-hidden rounded-[28px] p-4 shadow-2xl">
                {/* Top Studio Bar */}
                <div className="mb-3 flex items-center justify-between px-1">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-slate-400/50 dark:bg-white/20" />
                    <span className="h-2.5 w-2.5 rounded-full bg-slate-400/50 dark:bg-white/20" />
                    <span className="h-2.5 w-2.5 rounded-full bg-sky-400/80" />
                  </div>
                  <span className="font-mono-tech text-[10px] tracking-widest text-slate-500 uppercase dark:text-slate-400">
                    IDENTITY // HB-01
                  </span>
                </div>

                {/* Profile Portrait */}
                <div className="relative aspect-[4/4.3] overflow-hidden rounded-2xl border border-slate-900/10 bg-slate-100 dark:border-white/10 dark:bg-[#0b0d14]">
                  <img
                    src={assetUrl('images/hazim-profile.jpg')}
                    alt="Hazim Bashir Faqeer — Android Developer and Software Creator"
                    className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/80 via-black/30 to-transparent"
                  />
                  <div className="absolute right-3.5 bottom-3.5 left-3.5 flex items-end justify-between gap-2 text-white">
                    <div className="min-w-0 flex-1">
                      <AnimatedPersonalName
                        variant="full"
                        onDarkSurface
                        minHeightClass="min-h-[1.75rem]"
                        textClassName="text-sm sm:text-base"
                      />
                      <div className="font-mono-tech text-[11px] text-sky-300">
                        Android &amp; Software Creator
                      </div>
                    </div>
                    <span className="rounded-lg border border-white/20 bg-black/50 px-2.5 py-1 font-mono-tech text-[10px] backdrop-blur-md">
                      J&amp;K, IN
                    </span>
                  </div>
                </div>

                {/* Custom Architectural Identity Strip */}
                <div className="mt-3 grid grid-cols-3 gap-2">
                  <div className="rounded-xl border border-slate-900/10 bg-slate-50/80 p-2.5 dark:border-white/10 dark:bg-white/[0.03]">
                    <Smartphone className="h-4 w-4 text-sky-500 dark:text-sky-400" />
                    <div className="mt-1.5 text-[11px] font-semibold text-slate-900 dark:text-white">
                      Android
                    </div>
                    <div className="text-[10px] text-slate-500 dark:text-slate-400">
                      Mobile Craft
                    </div>
                  </div>
                  <div className="rounded-xl border border-slate-900/10 bg-slate-50/80 p-2.5 dark:border-white/10 dark:bg-white/[0.03]">
                    <Code2 className="h-4 w-4 text-indigo-500 dark:text-indigo-400" />
                    <div className="mt-1.5 text-[11px] font-semibold text-slate-900 dark:text-white">
                      Web &amp; Cloud
                    </div>
                    <div className="text-[10px] text-slate-500 dark:text-slate-400">
                      Full-Stack
                    </div>
                  </div>
                  <div className="rounded-xl border border-slate-900/10 bg-slate-50/80 p-2.5 dark:border-white/10 dark:bg-white/[0.03]">
                    <Shield className="h-4 w-4 text-emerald-500 dark:text-emerald-400" />
                    <div className="mt-1.5 text-[11px] font-semibold text-slate-900 dark:text-white">
                      CyberGuard
                    </div>
                    <div className="text-[10px] text-slate-500 dark:text-slate-400">
                      Co-Founder
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
