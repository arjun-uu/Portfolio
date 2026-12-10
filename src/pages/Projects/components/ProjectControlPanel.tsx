import { FiGitCommit, FiClock, FiActivity, FiTag } from 'react-icons/fi';
import { Project } from '../../../types/project';
import { ProjectStats, getTechBadgeVariant } from '../hooks/useProjectDetails';
import { Card } from '../../../components/common/Card';
import { Badge } from '../../../components/common/Badge';
import { ProjectActionLinks } from './ProjectActionLinks';

interface ProjectControlPanelProps {
  project: Project;
  stats: ProjectStats;
}

export function ProjectControlPanel({ project, stats }: ProjectControlPanelProps) {
  return (
    <Card hoverGlow={false} className="p-3.5 sm:p-5 md:p-6 flex flex-col gap-5 sm:gap-6 relative select-none font-mono">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-brand-border-dark">
        <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">
          Project Overview
        </span>
        <span className="text-[11px] text-slate-400 font-semibold uppercase tracking-wider">
          {project.category}
        </span>
      </div>

      {/* Actions & Deployments (Desktop sidebar; mobile renders quick links above tabs) */}
      <div className="hidden lg:flex flex-col gap-2.5">
        <span className="text-[11px] text-slate-400 font-semibold uppercase tracking-wider">
          Links
        </span>
        <ProjectActionLinks project={project} layout="stack" />
      </div>

      <div className="hidden lg:block border-t border-brand-border-dark" />

      {/* System Metrics & Stats Grid */}
      <div className="flex flex-col gap-2.5">
        <span className="text-[11px] text-slate-400 font-semibold uppercase tracking-wider">
          Metrics
        </span>
        <div className="grid grid-cols-2 gap-[1px] bg-brand-border-dark border border-brand-border-dark rounded-lg overflow-hidden">
          <div className="bg-brand-bg-panelLight/60 p-2.5 sm:p-3 flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 text-slate-400 text-[11px] uppercase font-semibold">
              <FiGitCommit className="text-brand-accent-secondary shrink-0" aria-hidden="true" />
              <span>Commits</span>
            </div>
            <span className="font-bold text-white text-xs tabular-nums">{stats.commits}</span>
          </div>

          <div className="bg-brand-bg-panelLight/60 p-2.5 sm:p-3 flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 text-slate-400 text-[11px] uppercase font-semibold">
              <FiClock className="text-brand-accent-purple shrink-0" aria-hidden="true" />
              <span>Hours</span>
            </div>
            <span className="font-bold text-white text-xs tabular-nums">{stats.hours}h</span>
          </div>

          <div className="bg-brand-bg-panelLight/60 p-2.5 sm:p-3 flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 text-slate-400 text-[11px] uppercase font-semibold">
              <FiActivity className="text-brand-accent-primary shrink-0" aria-hidden="true" />
              <span>Tests</span>
            </div>
            <span className="font-bold text-white text-xs tabular-nums">{stats.coverage}</span>
          </div>

          <div className="bg-brand-bg-panelLight/60 p-2.5 sm:p-3 flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 text-slate-400 text-[11px] uppercase font-semibold">
              <FiTag className="text-brand-accent-orange shrink-0" aria-hidden="true" />
              <span>Files</span>
            </div>
            <span className="font-bold text-white text-xs tabular-nums">{stats.files}</span>
          </div>
        </div>
      </div>

      <div className="border-t border-brand-border-dark" />

      {/* Tech Stack Specs */}
      <div className="flex flex-col gap-3">
        <span className="text-[11px] text-slate-400 font-semibold uppercase tracking-wider">
          Tech Stack
        </span>
        <div className="flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <Badge key={tech} variant={getTechBadgeVariant(tech)} size="sm">
              {tech}
            </Badge>
          ))}
        </div>
      </div>
    </Card>
  );
}
