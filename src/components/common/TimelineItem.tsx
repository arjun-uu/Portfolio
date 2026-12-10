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

  const mobileLeftAccentClass =
    accent === 'secondary'
      ? 'max-sm:border-l-2 max-sm:border-l-brand-accent-secondary'
      : accent === 'purple'
        ? 'max-sm:border-l-2 max-sm:border-l-brand-accent-purple'
        : 'max-sm:border-l-2 max-sm:border-l-brand-accent-primary';

  const mobileDotRingClass =
    accent === 'secondary'
      ? 'bg-brand-accent-secondary ring-4 ring-cyan-500/15'
      : accent === 'purple'
        ? 'bg-brand-accent-purple ring-4 ring-violet-500/15'
        : 'bg-brand-accent-primary ring-4 ring-emerald-500/15';

  return (
    <div className="relative group">
      {/* Desktop Timeline Rail Node */}
      <span
        aria-hidden="true"
        className={cn(
          'hidden sm:block absolute -left-[calc(2rem+0.375rem+0.5px)] top-5 w-3 h-3 rounded-full transition-colors duration-200',
          highlighted
            ? 'bg-brand-accent-primary border-2 border-brand-bg-panel ring-4 ring-emerald-500/15'
            : 'bg-brand-bg-panel border-2 border-brand-border-light group-hover:border-brand-accent-primary'
        )}
      />

      <Card
        hoverGlow={true}
        glowColor={accent}
        className={cn(
          'p-3.5 sm:p-5 flex flex-col gap-3.5 sm:gap-4 rounded-lg',
          mobileLeftAccentClass
        )}
      >
        {/* Header: Inline Mobile Status + Right Pill, Title, Institution/Company */}
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center sm:items-start gap-x-3 gap-y-2 sm:gap-y-1.5 pb-3 sm:pb-3.5 border-b border-brand-border-dark">
          <div
            className={cn(
              'flex items-center gap-2 min-w-0 col-start-1 row-start-1',
              !eyebrow && 'sm:hidden'
            )}
          >
            <span
              aria-hidden="true"
              className={cn(
                'sm:hidden w-2.5 h-2.5 rounded-full shrink-0',
                highlighted
                  ? mobileDotRingClass
                  : 'bg-brand-bg-panel border-2 border-brand-border-light'
              )}
            />
            {eyebrow}
          </div>

          {headerRight && (
            <div className="col-start-2 row-start-1 sm:row-span-2 justify-self-end shrink-0 select-none">
              {headerRight}
            </div>
          )}

          <div
            className={cn(
              'col-span-2 sm:col-span-1 sm:col-start-1 flex flex-col gap-1 min-w-0',
              eyebrow ? 'sm:row-start-2' : 'sm:row-start-1'
            )}
          >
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

      {/* Mobile Vertical Timeline Connector */}
      <div
        aria-hidden="true"
        className="sm:hidden mx-auto w-px h-3.5 bg-brand-border-dark group-last:hidden"
      />
    </div>
  );
}
