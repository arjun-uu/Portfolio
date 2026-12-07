import React from 'react';
import { Card } from './Card';
import { cn } from '../../utils/cn';

interface TimelineItemProps {
  commandPath: string;
  yearPill: string;
  title: string;
  subtitle: React.ReactNode;
  meta: React.ReactNode;
  details: string[];
  accent?: 'primary' | 'secondary' | 'purple';
  footer?: React.ReactNode;
}

export function TimelineItem({
  commandPath,
  yearPill,
  title,
  subtitle,
  meta,
  details,
  accent = 'primary',
  footer,
}: TimelineItemProps) {
  const dotHoverClass =
    accent === 'secondary'
      ? 'group-hover:border-brand-accent-secondary group-hover:bg-brand-accent-secondary/10'
      : accent === 'purple'
        ? 'group-hover:border-brand-accent-purple group-hover:bg-brand-accent-purple/10'
        : 'group-hover:border-brand-accent-primary group-hover:bg-brand-accent-primary/10';

  const innerDotHoverClass =
    accent === 'secondary'
      ? 'group-hover:bg-brand-accent-secondary'
      : accent === 'purple'
        ? 'group-hover:bg-brand-accent-purple'
        : 'group-hover:bg-brand-accent-primary';

  return (
    <div className="relative pl-0 md:pl-8 group">
      {/* Timeline Bullet Dot (hidden on mobile, shown on md+) */}
      <span
        aria-hidden="true"
        className={cn(
          'hidden md:flex absolute -left-[9px] top-2 h-4 w-4 items-center justify-center rounded-full border border-brand-border-dark bg-brand-bg-dark text-slate-500 transition-colors duration-200',
          dotHoverClass
        )}
      >
        <span
          className={cn(
            'h-1.5 w-1.5 rounded-full bg-slate-500 transition-colors duration-200',
            innerDotHoverClass
          )}
        />
      </span>

      <Card
        hoverGlow={true}
        glowColor={accent}
        className="p-3.5 sm:p-4 md:p-5 flex flex-col gap-3.5 sm:gap-4 rounded-lg"
      >
        {/* Simulated File Tab Bar */}
        <div className="flex items-center justify-between gap-3 border-b border-brand-border-dark pb-3 select-none">
          <div className="flex items-center gap-2 min-w-0">
            <span className="font-mono text-xs text-brand-accent-secondary font-semibold shrink-0">
              $ cat
            </span>
            <span className="font-mono text-xs text-slate-200 font-medium truncate">
              {commandPath}
            </span>
          </div>
          <span
            className={cn(
              'font-mono text-[11px] px-2 py-0.5 rounded border font-semibold uppercase tracking-wider shrink-0',
              accent === 'secondary'
                ? 'border-cyan-500/25 bg-brand-accent-secondary/10 text-brand-accent-secondary'
                : accent === 'purple'
                  ? 'border-violet-500/25 bg-brand-accent-purple/10 text-brand-accent-purple'
                  : 'border-emerald-500/25 bg-brand-accent-primary/10 text-brand-accent-primary'
            )}
          >
            {yearPill}
          </span>
        </div>

        {/* Main Content Info */}
        <div className="flex flex-col gap-3">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
            <div>
              <h2 className="text-sm md:text-base font-bold text-white leading-tight font-sans">
                {title}
              </h2>
              <div className="text-xs text-brand-accent-secondary mt-1 font-mono">{subtitle}</div>
            </div>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] md:text-xs text-slate-400 font-mono">
              {meta}
            </div>
          </div>

          {/* Console Output Bullets */}
          <div className="flex flex-col gap-2 font-mono text-xs text-slate-400 bg-brand-bg-dark/60 border border-brand-border-dark p-3 sm:p-3.5 rounded-md leading-relaxed">
            {details.map((detail, idx) => (
              <div key={idx} className="flex gap-2 items-start">
                <span className="text-brand-accent-primary select-none font-bold mt-[1px]" aria-hidden="true">
                  &gt;
                </span>
                <span className="flex-1 text-slate-300 font-sans">{detail}</span>
              </div>
            ))}
          </div>

          {footer}
        </div>
      </Card>
    </div>
  );
}
