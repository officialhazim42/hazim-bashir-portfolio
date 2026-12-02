import { ArrowUp } from 'lucide-react';
import { useEffect, useState } from 'react';

export function ScrollProgressAndTop() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
      setScrollProgress(progress);
      setShowTop(scrollTop > 520);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Top Scroll Progress Bar */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 right-0 left-0 z-[70] h-[2px] bg-transparent"
      >
        <div
          className="h-full bg-gradient-to-r from-sky-400 via-indigo-500 to-violet-500 transition-[width] duration-75"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Back To Top Button */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Back to top"
        className={`fixed right-5 bottom-6 z-50 flex h-11 w-11 items-center justify-center rounded-full border border-slate-900/10 bg-white/90 text-slate-900 shadow-lg backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-sky-400/50 hover:text-sky-500 dark:border-white/15 dark:bg-[#0e1017]/90 dark:text-white dark:hover:border-sky-400/50 dark:hover:text-sky-400 ${
          showTop ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
        }`}
      >
        <ArrowUp className="h-4 w-4" />
      </button>
    </>
  );
}
