import { useLocation } from 'react-router-dom';
import { projectsData } from '../../data/projects';

const ROUTE_LABELS: Record<string, string> = {
  '/': 'Home',
  '/skills': 'Skills',
  '/certifications': 'Certifications',
  '/education': 'Education',
  '/experience': 'Experience',
  '/articles': 'Articles',
  '/playground': 'Playground',
  '/contact': 'Contact',
};

export function TerminalBreadcrumb() {
  const location = useLocation();
  const path = location.pathname;

  let sectionLabel = ROUTE_LABELS[path];
  let subLabel: string | undefined;

  if (!sectionLabel) {
    if (path.startsWith('/projects')) {
      sectionLabel = 'Projects';
      const segments = path.split('/').filter(Boolean);
      if (segments.length > 1) {
        const matched = projectsData.find((p) => p.id === segments[1]);
        subLabel = matched ? matched.name : segments[1];
      }
    } else {
      sectionLabel = 'Not Found';
    }
  }

  return (
    <nav
      aria-label="Breadcrumb"
      className="flex items-center gap-2 font-mono text-[11px] md:text-xs text-slate-500 select-none pb-2.5 sm:pb-3 border-b border-brand-border-dark mb-4 sm:mb-5"
    >
      <span className="text-brand-accent-secondary shrink-0">Portfolio</span>
      <span className="text-slate-600" aria-hidden="true">/</span>
      <span className={subLabel ? 'text-slate-400 shrink-0' : 'text-white font-medium truncate'}>
        {sectionLabel}
      </span>
      {subLabel && (
        <>
          <span className="text-slate-600" aria-hidden="true">/</span>
          <span className="text-white font-medium truncate">{subLabel}</span>
        </>
      )}
    </nav>
  );
}
