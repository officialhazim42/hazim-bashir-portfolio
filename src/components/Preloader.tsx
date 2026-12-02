import { useEffect, useState } from 'react';

export function Preloader() {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  useEffect(() => {
    if (done) return;

    const t1 = setTimeout(() => setProgress(65), 80);
    const t2 = setTimeout(() => setProgress(100), 320);
    const t3 = setTimeout(() => setDone(true), 680);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [done]);

  if (done) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#060609] text-white transition-opacity duration-500 ${
        progress === 100 ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <div className="flex flex-col items-center gap-4">
        <div className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
          HAZIM<span className="text-sky-400">.</span>
        </div>
        <div className="h-[2px] w-40 overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full bg-gradient-to-r from-sky-400 via-indigo-400 to-purple-400 transition-all duration-300 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
        <span className="font-mono-tech text-[11px] tracking-[0.26em] text-slate-400 uppercase">
          Imagine. Build. Innovate.
        </span>
      </div>
    </div>
  );
}
