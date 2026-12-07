import { useLocation } from 'react-router-dom';

const ROUTE_FILE_SPECS: Record<string, string> = {
  '/': 'home.md',
  '/skills': 'skills.json',
  '/certifications': 'certifications.json',
  '/education': 'education.edu',
  '/experience': 'experience.log',
  '/articles': 'articles.db',
  '/playground': 'playground.sh',
  '/contact': 'contact.sh',
};

export function TerminalBreadcrumb() {
  const location = useLocation();
  const path = location.pathname;

  let fileSpec = ROUTE_FILE_SPECS[path];
  if (!fileSpec) {
    if (path.startsWith('/projects')) {
      const segments = path.split('/').filter(Boolean);
      fileSpec = segments.length > 1 ? `projects/${segments[1]}.json` : 'projects.json';
    } else {
      fileSpec = '404.sh';
    }
  }

  const pathDisplay = path === '/' ? '~/portfolio' : `~/portfolio${path}`;

  return (
    <div className="flex items-center gap-2 font-mono text-[11px] md:text-xs text-slate-500 select-none pb-2.5 sm:pb-3 border-b border-brand-border-dark mb-4 sm:mb-5">
      <span className="text-brand-accent-secondary truncate">{pathDisplay}</span>
      <span className="text-slate-600" aria-hidden="true">·</span>
      <span className="text-brand-accent-orange shrink-0">{fileSpec}</span>
    </div>
  );
}
