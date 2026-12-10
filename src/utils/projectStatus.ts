import { Project } from '../types/project';

interface ProjectStatusMeta {
  textClass: string;
  barClass: string;
}

const PROJECT_STATUS_META: Record<Project['status'], ProjectStatusMeta> = {
  Completed: {
    textClass: 'text-brand-accent-primary',
    barClass: 'bg-brand-accent-primary',
  },
  Building: {
    textClass: 'text-brand-accent-orange',
    barClass: 'bg-brand-accent-orange',
  },
  Planned: {
    textClass: 'text-brand-accent-purple',
    barClass: 'bg-brand-accent-purple',
  },
  Paused: {
    textClass: 'text-slate-400',
    barClass: 'bg-slate-400',
  },
};

/** Returns semantic text and progress bar color classes for a project's build status. */
export function getProjectStatusMeta(status: Project['status']): ProjectStatusMeta {
  return PROJECT_STATUS_META[status];
}
