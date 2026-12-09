import { IconType } from 'react-icons';
import { cn } from '../../utils/cn';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  icon?: IconType;
  badge?: string;
  iconColorClass?: string;
}

export function SectionHeading({
  title,
  subtitle,
  icon: Icon,
  badge,
  iconColorClass = 'text-brand-accent-primary',
}: SectionHeadingProps) {
  return (
    <div className="pb-4 border-b border-brand-border-dark select-none">
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div className="flex items-center gap-3 min-w-0">
          {Icon && (
            <span className="w-9 h-9 rounded-lg bg-brand-bg-panelLight border border-brand-border-dark flex items-center justify-center shrink-0">
              <Icon className={cn('text-lg', iconColorClass)} aria-hidden="true" />
            </span>
          )}
          <h1 className="text-xl md:text-2xl font-display font-bold tracking-tight text-white">
            {title}
          </h1>
        </div>
        {badge && (
          <span className="font-mono bg-brand-bg-panelLight text-slate-400 text-[11px] font-semibold px-2.5 py-1 rounded-md border border-brand-border-dark uppercase tracking-wider shrink-0">
            {badge}
          </span>
        )}
      </div>
      {subtitle && (
        <p className="text-slate-400 text-xs md:text-sm font-sans mt-2 max-w-2xl leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
