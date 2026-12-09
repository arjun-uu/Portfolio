import { FiArrowUpRight } from 'react-icons/fi';
import { socialLinks } from '../../data/socialLinks';
import { cn } from '../../utils/cn';

const HOVER_ACCENTS: Record<string, { bar: string; text: string }> = {
  GitHub: {
    bar: 'bg-brand-accent-primary',
    text: 'group-hover:text-brand-accent-primary',
  },
  LinkedIn: {
    bar: 'bg-brand-accent-secondary',
    text: 'group-hover:text-brand-accent-secondary',
  },
  LeetCode: {
    bar: 'bg-brand-accent-orange',
    text: 'group-hover:text-brand-accent-orange',
  },
  Medium: {
    bar: 'bg-brand-accent-purple',
    text: 'group-hover:text-brand-accent-purple',
  },
};

interface SidebarSocialLinksProps {
  showHeader?: boolean;
  className?: string;
}

export function SidebarSocialLinks({
  showHeader = true,
  className,
}: SidebarSocialLinksProps) {
  return (
    <div className={cn('flex flex-col gap-2 w-full font-mono text-xs select-none', className)}>
      {showHeader && (
        <div className="text-[11px] text-slate-500 font-semibold uppercase tracking-wider px-2.5">
          Quick Links
        </div>
      )}

      <div className="rounded-lg border border-brand-border-dark bg-brand-bg-dark/60 divide-y divide-brand-border-dark overflow-hidden">
        {socialLinks.map((link) => {
          const Icon = link.icon;
          const accent = HOVER_ACCENTS[link.name] ?? {
            bar: 'bg-brand-accent-secondary',
            text: 'group-hover:text-brand-accent-secondary',
          };

          return (
            <a
              key={link.name}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${link.name} (opens in a new tab)`}
              className="group relative flex items-center justify-between gap-2 px-3 py-2 hover:bg-brand-bg-panelLight transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-accent-primary/60"
            >
              <span
                aria-hidden="true"
                className={cn(
                  'absolute left-0 top-1.5 bottom-1.5 w-0.5 rounded-r opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-150',
                  accent.bar
                )}
              />
              <div className="flex items-center gap-2.5 min-w-0">
                <Icon
                  className={cn(
                    'text-sm text-slate-500 transition-colors duration-150 shrink-0',
                    accent.text
                  )}
                  aria-hidden="true"
                />
                <span className="font-medium text-slate-300 group-hover:text-white transition-colors truncate">
                  {link.name}
                </span>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                {link.handle && (
                  <span className="text-[10px] text-slate-500 group-hover:text-slate-400 transition-colors">
                    {link.handle}
                  </span>
                )}
                <FiArrowUpRight
                  className={cn(
                    'text-xs text-slate-500 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:transform-none',
                    accent.text
                  )}
                  aria-hidden="true"
                />
              </div>
            </a>
          );
        })}
      </div>
    </div>
  );
}
