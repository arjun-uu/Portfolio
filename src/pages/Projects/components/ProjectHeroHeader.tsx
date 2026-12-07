import { Project } from '../../../types/project';
import { Card } from '../../../components/common/Card';
import { Badge } from '../../../components/common/Badge';
import { cn } from '../../../utils/cn';

interface ProjectHeroHeaderProps {
  project: Project;
}

export function ProjectHeroHeader({ project }: ProjectHeroHeaderProps) {
  const statusColorClass =
    project.status === 'Completed'
      ? 'text-brand-accent-primary'
      : project.status === 'Building'
        ? 'text-brand-accent-purple'
        : 'text-brand-accent-orange';

  const progressBarClass =
    project.status === 'Completed'
      ? 'bg-brand-accent-primary'
      : project.status === 'Building'
        ? 'bg-brand-accent-purple'
        : 'bg-brand-accent-orange';

  return (
    <Card hoverGlow={false} className="p-3.5 sm:p-5 md:p-6 flex flex-col gap-3.5 sm:gap-4 relative overflow-hidden">
      {/* Decorative corner grid */}
      <div className="absolute top-0 right-0 w-24 h-24 subtle-grid opacity-20 pointer-events-none" />

      <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-slate-500 select-none uppercase tracking-wider">
        <Badge
          variant={
            project.category === 'AI'
              ? 'purple'
              : project.category === 'Full Stack'
                ? 'secondary'
                : 'primary'
          }
          size="sm"
        >
          {project.category}
        </Badge>
        <span aria-hidden="true">·</span>
        <span className={cn('font-semibold', statusColorClass)}>{project.status}</span>
      </div>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-white leading-tight font-display tracking-tight select-none">
            {project.name}
          </h1>
          <p className="text-slate-400 text-xs mt-1.5 max-w-2xl font-mono leading-relaxed">
            {project.description}
          </p>
        </div>

        {/* Status Meter */}
        <div className="flex flex-col gap-1.5 font-mono text-[11px] md:w-48 shrink-0 select-none">
          <div className="flex items-center justify-between text-slate-400 font-semibold uppercase">
            <span>Build Progress</span>
            <span className={cn('tabular-nums', statusColorClass)}>{project.progress ?? 0}%</span>
          </div>
          <div
            className="w-full bg-brand-bg-panelLight border border-brand-border-dark h-2.5 rounded-full overflow-hidden"
            role="progressbar"
            aria-valuenow={project.progress ?? 0}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Project build progress"
          >
            <div
              className={cn('h-full rounded-full transition-all duration-700', progressBarClass)}
              style={{ width: `${project.progress ?? 0}%` }}
            />
          </div>
        </div>
      </div>
    </Card>
  );
}
