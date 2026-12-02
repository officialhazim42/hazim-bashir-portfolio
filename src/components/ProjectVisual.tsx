import type { ProjectItem } from '../data/portfolio';
import { assetUrl } from '../lib/assetUrl';

interface ProjectVisualProps {
  project: ProjectItem;
  className?: string;
}

export function ProjectVisual({ project, className = '' }: ProjectVisualProps) {
  return (
    <div
      className={`relative h-full w-full overflow-hidden bg-[#0a0c12] ${className}`}
    >
      <img
        src={assetUrl(project.image)}
        alt={project.imageAlt}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent"
      />
      <div className="pointer-events-none absolute right-3 bottom-3 left-3 flex items-center justify-between gap-2">
        <span className="rounded-lg border border-white/15 bg-black/60 px-2.5 py-1 font-mono-tech text-[10px] font-medium tracking-wider text-white/90 uppercase backdrop-blur-md">
          {project.categoryLabel}
        </span>
        <span
          className="h-2 w-2 rounded-full shadow-[0_0_10px_currentColor]"
          style={{ backgroundColor: project.accentColor, color: project.accentColor }}
        />
      </div>
    </div>
  );
}
