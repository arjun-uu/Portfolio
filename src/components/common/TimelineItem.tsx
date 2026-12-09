import React from 'react';
import { Card } from './Card';
import { cn } from '../../utils/cn';

interface TimelineItemProps {
  title: string;
  subtitle: React.ReactNode;
  meta?: React.ReactNode;
  headerRight?: React.ReactNode;
  eyebrow?: React.ReactNode;
  details: string[];
  accent?: 'primary' | 'secondary' | 'purple';
  highlighted?: boolean;
  footer?: React.ReactNode;
}

export function TimelineItem({
  title,
  subtitle,
  meta,
  headerRight,
  eyebrow,
  details,
  accent = 'primary',
  highlighted = false,
  footer,
}: TimelineItemProps) {
  const bulletColorClass =
    accent === 'secondary'
      ? 'bg-brand-accent-secondary/80'
      : accent === 'purple'
        ? 'bg-brand-accent-purple/80'
        : 'bg-brand-accent-primary/80';

  return (
    <div className="relative group">
      {/* Timeline Rail Node */}
      <span
        aria-hidden="true"
        className={cn(
          'absolute -left-[calc(1.5rem+0.375rem+0.5px)] sm:-left-[calc(2rem+0.375rem+0.5px)] top-5 w-3 h-3 rounded-full transition-colors duration-200',
          highlighted
            ? 'bg-brand-accent-primary border-2 border-brand-bg-panel ring-4 ring-emerald-500/15'
            : 'bg-brand-bg-panel border-2 border-brand-border-light group-hover:border-brand-accent-primary'
        )}
      />

      <Card
        hoverGlow={true}
        glowColor={accent}
        className="p-4 sm:p-5 flex flex-col gap-4 rounded-lg"
      >
        {/* Header: Title, Institution/Company, and Right Badges */}
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-3.5 border-b border-brand-border-dark">
          <div className="flex flex-col gap-1 min-w-0">
            {eyebrow && <div className="mb-0.5">{eyebrow}</div>}
            <h2 className="text-base font-bold text-white leading-snug font-display tracking-tight">
              {title}
            </h2>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs mt-0.5">
              <span className="text-brand-accent-secondary font-medium">{subtitle}</span>
              {meta && (
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-slate-400 font-mono">
                  {meta}
                </div>
              )}
            </div>
          </div>

          {headerRight && (
            <div className="flex flex-wrap sm:flex-col sm:items-end gap-1.5 shrink-0 select-none">
              {headerRight}
            </div>
          )}
        </div>

        {/* Highlights List */}
        <ul className="flex flex-col gap-2">
          {details.map((detail, idx) => (
            <li
              key={idx}
              className="flex items-start gap-2.5 text-xs md:text-[13px] font-sans text-slate-300 leading-relaxed"
            >
              <span
                aria-hidden="true"
                className={cn('w-1.5 h-1.5 rounded-full mt-[7px] shrink-0', bulletColorClass)}
              />
              <span className="flex-1">{detail}</span>
            </li>
          ))}
        </ul>

        {footer}
      </Card>
    </div>
  );
}
