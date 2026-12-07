import { FiGithub, FiExternalLink, FiGitCommit, FiClock, FiActivity, FiTag } from 'react-icons/fi';
import { Project } from '../../../types/project';
import { ProjectStats, getTechBadgeVariant } from '../hooks/useProjectDetails';
import { Card } from '../../../components/common/Card';
import { Badge } from '../../../components/common/Badge';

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
          // CONTROL PANEL
        </span>
        <span className="text-[11px] text-slate-500 font-semibold uppercase tracking-wider">
          ID: {project.id}
        </span>
      </div>

      {/* Actions & Deployments */}
      <div className="flex flex-col gap-2.5">
        <span className="text-[11px] text-slate-500 font-semibold uppercase tracking-wider">
          // DEPLOYMENTS
        </span>
        <div className="flex flex-col gap-2">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-brand-bg-dark border border-brand-border-dark hover:border-brand-accent-secondary px-4 py-2.5 rounded-md text-xs text-white hover:bg-brand-bg-panelLight transition-colors w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent-secondary/60"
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
              className="flex items-center justify-center gap-2 bg-brand-accent-primary hover:bg-brand-accent-primary/90 px-4 py-2.5 rounded-md text-xs text-brand-accent-onAccent font-semibold transition-colors w-full shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent-primary/60"
            >
              <FiExternalLink className="text-sm" aria-hidden="true" />
              <span>Launch Live Instance</span>
            </a>
          )}
          {!project.githubUrl && !project.liveUrl && (
            <p className="text-xs text-slate-500 text-center py-2">
              No public deployment routes found.
            </p>
          )}
        </div>
      </div>

      <div className="border-t border-brand-border-dark" />

      {/* System Metrics & Stats Grid */}
      <div className="flex flex-col gap-2.5">
        <span className="text-[11px] text-slate-500 font-semibold uppercase tracking-wider">
          // STATS GRID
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
        <span className="text-[11px] text-slate-500 font-semibold uppercase tracking-wider">
          // SPECIFICATION STACK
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
