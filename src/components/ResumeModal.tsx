import { Download, Mail, MapPin, Printer, X } from 'lucide-react';
import { useEffect } from 'react';
import {
  EXPERIENCES,
  PERSONAL_INFO,
  PROJECTS,
  SKILL_CATEGORIES,
} from '../data/portfolio';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleDownloadTextResume = () => {
    const lines = [
      `${PERSONAL_INFO.fullName}`,
      `${PERSONAL_INFO.identities.join(' | ')}`,
      `Location: ${PERSONAL_INFO.location}`,
      `Email: ${PERSONAL_INFO.email}`,
      `GitHub: ${PERSONAL_INFO.githubUrl}`,
      `Instagram: ${PERSONAL_INFO.instagramHandle}`,
      `Motto: ${PERSONAL_INFO.motto}`,
      '',
      'ABOUT',
      '-----',
      ...PERSONAL_INFO.aboutParagraphs,
      '',
      'EXPERIENCE & INITIATIVES',
      '------------------------',
      ...EXPERIENCES.map(
        (exp) => `${exp.organization} — ${exp.position}\n${exp.description}`
      ),
      '',
      'FEATURED PROJECTS',
      '-----------------',
      ...PROJECTS.map(
        (p) =>
          `${p.number}. ${p.title}${p.liveUrl ? ` (${p.liveUrl})` : ''}\n   ${p.description}\n   Stack: ${p.techStack.join(', ')}`
      ),
      '',
      'TECHNICAL SKILLS',
      '----------------',
      ...SKILL_CATEGORIES.map((cat) => `${cat.title}: ${cat.items.join(', ')}`),
    ];

    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Hazim-Bashir-Faqeer-Resume.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-[85] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md print:static print:bg-white print:p-0"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-slate-900/15 bg-white p-6 text-slate-900 shadow-2xl sm:p-10 dark:border-white/15 dark:bg-[#0d0e15] dark:text-slate-100 print:max-h-none print:border-none print:shadow-none"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-slate-900/10 pb-5 dark:border-white/10 print:hidden">
          <div>
            <span className="font-mono-tech text-xs tracking-widest text-sky-600 uppercase dark:text-sky-400">
              Verified Profile Summary
            </span>
            <h3 id="resume-modal-title" className="font-display text-xl font-bold">
              Resume — {PERSONAL_INFO.fullName}
            </h3>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-900/15 px-3.5 py-2 text-xs font-medium transition-colors hover:bg-slate-100 dark:border-white/15 dark:hover:bg-white/10"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Print / PDF</span>
            </button>
            <button
              type="button"
              onClick={handleDownloadTextResume}
              className="inline-flex items-center gap-2 rounded-xl bg-slate-950 px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-900/10 bg-slate-100 text-slate-700 hover:bg-slate-200 dark:border-white/10 dark:bg-white/10 dark:text-slate-200"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Resume Body */}
        <div className="space-y-6 text-sm">
          <div>
            <h4 className="font-display text-2xl font-bold">{PERSONAL_INFO.fullName}</h4>
            <p className="mt-1 text-slate-600 dark:text-slate-400">
              Android Developer • Software Creator • Web Developer • Digital Entrepreneur
            </p>
            <div className="mt-3 flex flex-wrap gap-4 text-xs text-slate-600 dark:text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-sky-500" />
                {PERSONAL_INFO.location}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Mail className="h-3.5 w-3.5 text-sky-500" />
                {PERSONAL_INFO.email}
              </span>
            </div>
          </div>

          <div>
            <h5 className="font-mono-tech text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
              Initiatives &amp; Roles
            </h5>
            <div className="mt-2.5 space-y-3">
              {EXPERIENCES.map((exp) => (
                <div
                  key={exp.id}
                  className="rounded-xl border border-slate-900/10 p-3.5 dark:border-white/10"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-semibold">{exp.organization}</span>
                    <span className="font-mono-tech text-xs text-sky-600 dark:text-sky-400">
                      {exp.position}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                    {exp.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h5 className="font-mono-tech text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
              Selected Projects
            </h5>
            <div className="mt-2.5 grid gap-2.5 sm:grid-cols-2">
              {PROJECTS.map((project) => (
                <div
                  key={project.id}
                  className="rounded-xl border border-slate-900/10 p-3 dark:border-white/10"
                >
                  <div className="font-semibold">{project.title}</div>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                    {project.subtitle}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h5 className="font-mono-tech text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
              Technical Stack
            </h5>
            <div className="mt-2.5 grid gap-3 sm:grid-cols-2">
              {SKILL_CATEGORIES.map((cat) => (
                <div key={cat.id}>
                  <div className="text-xs font-semibold">{cat.title}</div>
                  <div className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                    {cat.items.join(' • ')}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
