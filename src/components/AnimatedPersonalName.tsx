import { useEffect, useRef, useState } from 'react';

export type NameVariant = 'full' | 'medium' | 'short';

export interface AnimatedPersonalNameProps {
  variant?: NameVariant;
  suffix?: string;
  showStyleLabel?: boolean;
  className?: string;
  textClassName?: string;
  minHeightClass?: string;
  inline?: boolean;
  onDarkSurface?: boolean;
}

interface TypographyStyle {
  id: string;
  label: string;
  fontFamily: string;
  className: string;
  darkSurfaceClassName?: string;
  mode: 'standard' | 'typewriter' | 'split';
  revealClass: string;
}

const VARIANT_TEXT: Record<NameVariant, string> = {
  full: 'HAZIM BASHIR FAQEER',
  medium: 'HAZIM BASHIR',
  short: 'HAZIM',
};

const TYPOGRAPHY_STYLES: TypographyStyle[] = [
  {
    id: '01',
    label: 'Premium Modern',
    fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
    className: 'font-bold tracking-tight text-slate-950 dark:text-white',
    darkSurfaceClassName: 'font-bold tracking-tight text-white',
    mode: 'standard',
    revealClass: 'animate-name-mask-reveal',
  },
  {
    id: '02',
    label: 'Bold Editorial',
    fontFamily: "'Syne', sans-serif",
    className: 'font-extrabold tracking-[-0.03em] text-slate-950 dark:text-white',
    darkSurfaceClassName: 'font-extrabold tracking-[-0.03em] text-white',
    mode: 'standard',
    revealClass: 'animate-name-scale-reveal',
  },
  {
    id: '03',
    label: 'Futuristic',
    fontFamily: "'Orbitron', sans-serif",
    className:
      'font-bold tracking-[0.06em] text-sky-700 drop-shadow-[0_0_12px_rgba(56,189,248,0.28)] dark:text-sky-300',
    darkSurfaceClassName:
      'font-bold tracking-[0.06em] text-sky-300 drop-shadow-[0_0_12px_rgba(56,189,248,0.35)]',
    mode: 'standard',
    revealClass: 'animate-name-mask-reveal',
  },
  {
    id: '04',
    label: 'Minimal Luxury',
    fontFamily: "'Cormorant Garamond', Georgia, serif",
    className: 'font-semibold tracking-[0.14em] text-slate-900 dark:text-slate-100',
    darkSurfaceClassName: 'font-semibold tracking-[0.14em] text-slate-100',
    mode: 'standard',
    revealClass: 'animate-name-tracking-reveal',
  },
  {
    id: '05',
    label: 'Gradient Reveal',
    fontFamily: "'Space Grotesk', sans-serif",
    className: 'font-bold tracking-tight animate-name-gradient',
    darkSurfaceClassName: 'font-bold tracking-tight animate-name-gradient',
    mode: 'standard',
    revealClass: '',
  },
  {
    id: '06',
    label: 'Typewriter',
    fontFamily: "'JetBrains Mono', monospace",
    className: 'font-semibold tracking-[0.03em] text-slate-950 dark:text-sky-100',
    darkSurfaceClassName: 'font-semibold tracking-[0.03em] text-sky-100',
    mode: 'typewriter',
    revealClass: '',
  },
  {
    id: '07',
    label: 'Split Text Reveal',
    fontFamily: "'Plus Jakarta Sans', sans-serif",
    className: 'font-bold tracking-tight text-slate-950 dark:text-white',
    darkSurfaceClassName: 'font-bold tracking-tight text-white',
    mode: 'split',
    revealClass: '',
  },
  {
    id: '08',
    label: 'Blur & Focus',
    fontFamily: "'Playfair Display', Georgia, serif",
    className: 'font-bold tracking-[0.02em] text-slate-950 dark:text-white',
    darkSurfaceClassName: 'font-bold tracking-[0.02em] text-white',
    mode: 'standard',
    revealClass: 'animate-name-blur-focus',
  },
];

type AnimationPhase = 'holding' | 'blurring' | 'revealing' | 'settling';

const HOLD_MS = 3000;
const BLUR_OUT_MS = 500;
const REVEAL_MS = 700;
const SETTLE_MS = 300;

export function AnimatedPersonalName({
  variant = 'full',
  suffix = '',
  showStyleLabel = false,
  className = '',
  textClassName = 'text-lg sm:text-[21px]',
  minHeightClass = 'min-h-[3.25rem]',
  inline = false,
  onDarkSurface = false,
}: AnimatedPersonalNameProps) {
  const nameText = VARIANT_TEXT[variant];
  const words = nameText.split(' ');

  const containerRef = useRef<HTMLDivElement>(null);
  const [styleIndex, setStyleIndex] = useState(0);
  const [phase, setPhase] = useState<AnimationPhase>('holding');
  const [typedCount, setTypedCount] = useState(nameText.length);
  const [isVisible, setIsVisible] = useState(true);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  // Respect prefers-reduced-motion
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setPrefersReducedMotion(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  // Pause animation when off-screen or tab is hidden
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    let intersecting = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        intersecting = entry.isIntersecting;
        setIsVisible(intersecting && !document.hidden);
      },
      { threshold: 0.05 }
    );
    observer.observe(el);

    const handleVisibility = () => {
      setIsVisible(intersecting && !document.hidden);
    };
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  // Main deliberate typography cycle state machine
  useEffect(() => {
    if (prefersReducedMotion || !isVisible) return;

    let timer: ReturnType<typeof setTimeout>;

    if (phase === 'holding') {
      timer = setTimeout(() => setPhase('blurring'), HOLD_MS);
    } else if (phase === 'blurring') {
      timer = setTimeout(() => {
        setStyleIndex((prev) => {
          const next = (prev + 1) % TYPOGRAPHY_STYLES.length;
          if (TYPOGRAPHY_STYLES[next].mode === 'typewriter') {
            setTypedCount(0);
          } else {
            setTypedCount(nameText.length);
          }
          return next;
        });
        setPhase('revealing');
      }, BLUR_OUT_MS);
    } else if (phase === 'revealing') {
      timer = setTimeout(() => setPhase('settling'), REVEAL_MS);
    } else if (phase === 'settling') {
      timer = setTimeout(() => setPhase('holding'), SETTLE_MS);
    }

    return () => clearTimeout(timer);
  }, [phase, isVisible, prefersReducedMotion, nameText.length]);

  // Smooth character-by-character typing during Typewriter reveal
  useEffect(() => {
    const activeStyle = TYPOGRAPHY_STYLES[styleIndex];
    if (prefersReducedMotion || !isVisible) return;
    if (activeStyle.mode !== 'typewriter' || phase !== 'revealing') return;

    const stepMs = Math.max(24, Math.floor(REVEAL_MS / nameText.length));
    const interval = setInterval(() => {
      setTypedCount((prev) => {
        if (prev >= nameText.length) {
          clearInterval(interval);
          return prev;
        }
        return prev + 1;
      });
    }, stepMs);

    return () => clearInterval(interval);
  }, [styleIndex, phase, isVisible, prefersReducedMotion, nameText.length]);

  const currentStyle = TYPOGRAPHY_STYLES[prefersReducedMotion ? 0 : styleIndex];
  const isBlurring = !prefersReducedMotion && phase === 'blurring';
  const isRevealing = !prefersReducedMotion && phase === 'revealing';

  const styleColors = onDarkSurface
    ? (currentStyle.darkSurfaceClassName ?? currentStyle.className)
    : currentStyle.className;

  const renderAnimatedText = () => {
    if (currentStyle.mode === 'typewriter' && !prefersReducedMotion) {
      const visibleText =
        phase === 'revealing' ? nameText.slice(0, typedCount) : nameText;
      return (
        <span className="inline-flex items-center">
          <span>{visibleText}</span>
          {suffix && phase !== 'revealing' && (
            <span className="text-sky-500 dark:text-sky-400">{suffix}</span>
          )}
          {phase === 'revealing' && (
            <span
              aria-hidden="true"
              className="ml-0.5 inline-block h-[1em] w-[2px] animate-pulse bg-sky-500 dark:bg-sky-400"
            />
          )}
        </span>
      );
    }

    if (currentStyle.mode === 'split' && !prefersReducedMotion) {
      if (words.length === 1) {
        return (
          <span className="inline-flex items-center">
            {nameText.split('').map((char, cIdx) => (
              <span
                key={`${styleIndex}-${char}-${cIdx}`}
                className={
                  isRevealing || phase === 'settling' || phase === 'holding'
                    ? 'animate-name-char-rise inline-block'
                    : 'inline-block'
                }
                style={{ animationDelay: `${cIdx * 55}ms` }}
              >
                {char}
              </span>
            ))}
            {suffix && <span className="text-sky-500 dark:text-sky-400">{suffix}</span>}
          </span>
        );
      }

      return (
        <span className="inline-flex flex-wrap items-baseline gap-x-2">
          {words.map((word, wIdx) => (
            <span
              key={`${styleIndex}-${word}-${wIdx}`}
              className={
                isRevealing || phase === 'settling' || phase === 'holding'
                  ? 'animate-name-char-rise inline-block'
                  : 'inline-block'
              }
              style={{
                animationDelay: `${wIdx * 120}ms`,
              }}
            >
              {word}
            </span>
          ))}
          {suffix && <span className="text-sky-500 dark:text-sky-400">{suffix}</span>}
        </span>
      );
    }

    return (
      <span>
        {nameText}
        {suffix && <span className="text-sky-500 dark:text-sky-400">{suffix}</span>}
      </span>
    );
  };

  if (inline) {
    return (
      <span
        ref={containerRef as React.RefObject<HTMLSpanElement>}
        aria-label={`${nameText}${suffix}`}
        className={`inline-flex items-center ${className}`}
      >
        <span className="sr-only">
          {nameText}
          {suffix}
        </span>
        <span
          aria-hidden="true"
          key={currentStyle.id}
          style={{ fontFamily: currentStyle.fontFamily }}
          className={`inline-block leading-tight transition-opacity duration-400 ${styleColors} ${textClassName} ${
            isBlurring ? 'animate-name-blur-out' : isRevealing ? currentStyle.revealClass : ''
          }`}
        >
          {renderAnimatedText()}
        </span>
      </span>
    );
  }

  return (
    <div ref={containerRef} aria-label={`${nameText}${suffix}`} className={`min-w-0 ${className}`}>
      <span className="sr-only">
        {nameText}
        {suffix}
      </span>

      {/* Fixed-height wrapper prevents layout shift across font transitions */}
      <div
        aria-hidden="true"
        className={`flex items-center overflow-hidden ${minHeightClass}`}
      >
        <div
          key={currentStyle.id}
          style={{ fontFamily: currentStyle.fontFamily }}
          className={`leading-tight transition-opacity duration-400 ${styleColors} ${textClassName} ${
            isBlurring ? 'animate-name-blur-out' : isRevealing ? currentStyle.revealClass : ''
          }`}
        >
          {renderAnimatedText()}
        </div>
      </div>

      {/* Subtle Typography Style Indicator */}
      {showStyleLabel && (
        <div
          aria-hidden="true"
          className="mt-1 flex items-center gap-2 font-mono-tech text-[10px] tracking-wider text-slate-500 uppercase dark:text-slate-400"
        >
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-sky-500 dark:bg-sky-400" />
          <span>
            Style {currentStyle.id}/08 • {currentStyle.label}
          </span>
        </div>
      )}
    </div>
  );
}
