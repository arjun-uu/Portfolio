import { FiExternalLink, FiGithub } from 'react-icons/fi';
import { Project } from '../../../types/project';
import { cn } from '../../../utils/cn';

interface ProjectActionLinksProps {
  project: Project;
  layout?: 'stack' | 'row';
}

/** Renders GitHub source and live deployment action buttons for a project. */
export function ProjectActionLinks({ project, layout = 'stack' }: ProjectActionLinksProps) {
  const hasLinks = Boolean(project.githubUrl || project.liveUrl);

  if (!hasLinks) {
    if (layout === 'row') return null;
    return (
      <p className="text-xs text-slate-400 text-center py-2">
        No public deployment routes found.
      </p>
    );
  }

  return (
    <div className={cn(layout === 'row' ? 'flex flex-wrap gap-2.5 font-mono select-none' : 'flex flex-col gap-2')}>
      {project.githubUrl && (
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            'flex items-center justify-center gap-2 bg-brand-bg-dark border border-brand-border-dark hover:border-brand-accent-secondary px-4 py-2.5 rounded-md text-xs text-white hover:bg-brand-bg-panelLight transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent-secondary/60',
            layout === 'row' ? 'flex-1 min-w-[140px]' : 'w-full'
          )}
        >
          <FiGithub className="text-sm text-slate-400" aria-hidden="true" />
          <span>Explore Source Code</span>
        </a>
      )}
      {project.liveUrl && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            'flex items-center justify-center gap-2 bg-brand-accent-primary hover:bg-brand-accent-primary/90 px-4 py-2.5 rounded-md text-xs text-brand-accent-onAccent font-semibold transition-colors shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent-primary/60',
            layout === 'row' ? 'flex-1 min-w-[140px]' : 'w-full'
          )}
        >
          <FiExternalLink className="text-sm" aria-hidden="true" />
          <span>Launch Live Instance</span>
        </a>
      )}
    </div>
  );
}
