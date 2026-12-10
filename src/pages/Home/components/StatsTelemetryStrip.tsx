import { Link } from 'react-router-dom';
import { FiArrowRight, FiArrowUpRight } from 'react-icons/fi';
import { HomeStatItem, StatAccent } from '../../../data/homeData';
import { cn } from '../../../utils/cn';

interface StatsTelemetryStripProps {
  stats: HomeStatItem[];
}

const ACCENT_STYLES: Record<
  StatAccent,
  {
    bar: string;
    iconWrap: string;
    iconText: string;
    arrowHover: string;
  }
> = {
  secondary: {
    bar: 'bg-brand-accent-secondary',
    iconWrap: 'bg-cyan-500/10 border-cyan-500/25',
    iconText: 'text-cyan-700 dark:text-cyan-400',
    arrowHover: 'group-hover:text-brand-accent-secondary',
  },
  primary: {
    bar: 'bg-brand-accent-primary',
    iconWrap: 'bg-emerald-500/10 border-emerald-500/25',
    iconText: 'text-emerald-700 dark:text-emerald-400',
    arrowHover: 'group-hover:text-brand-accent-primary',
  },
  purple: {
    bar: 'bg-brand-accent-purple',
    iconWrap: 'bg-violet-500/10 border-violet-500/25',
    iconText: 'text-violet-700 dark:text-violet-400',
    arrowHover: 'group-hover:text-brand-accent-purple',
  },
  orange: {
    bar: 'bg-brand-accent-orange',
    iconWrap: 'bg-orange-500/10 border-orange-500/25',
    iconText: 'text-orange-700 dark:text-orange-400',
    arrowHover: 'group-hover:text-brand-accent-orange',
  },
};

const cellClassName =
  'group relative flex flex-col justify-between bg-brand-bg-panel hover:bg-brand-bg-panelLight/75 px-3.5 py-3 sm:px-4 sm:py-3.5 lg:px-3.5 xl:px-4 transition-colors duration-200 select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-accent-primary/70';

function TelemetryCellContent({ stat }: { stat: HomeStatItem }) {
  const Icon = stat.icon;
  const accent = ACCENT_STYLES[stat.accent];
  const isExternal = Boolean(stat.href);
  const isInteractive = Boolean(stat.to || stat.href);
  const ArrowIcon = isExternal ? FiArrowUpRight : FiArrowRight;

  return (
    <>
      <span
        aria-hidden="true"
        className={cn(
          'absolute inset-x-0 top-0 h-[2px] opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-200',
          accent.bar
        )}
      />

      {/* Top row: mono label + subtle tinted icon */}
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[10px] xl:text-[11px] font-semibold uppercase tracking-wider text-slate-400 group-hover:text-slate-200 transition-colors truncate">
          {stat.label}
        </span>
        <span
          aria-hidden="true"
          className={cn(
            'w-6 h-6 rounded-md border flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105',
            accent.iconWrap
          )}
        >
          <Icon className={cn('text-[12px]', accent.iconText)} />
        </span>
      </div>

      {/* Middle row: crisp tabular metric */}
      <div className="flex items-baseline gap-1 mt-2 mb-1">
        <span className="font-display text-[22px] sm:text-[24px] font-bold tracking-tight tabular-nums text-white leading-none">
          {stat.count}
        </span>
        {stat.unit && (
          <span className="font-mono text-[12px] font-medium text-slate-400 leading-none">
            {stat.unit}
          </span>
        )}
      </div>

      {/* Bottom row: single-line caption + subtle action cue */}
      <div className="flex items-center justify-between gap-1.5">
        <span
          className={cn(
            'text-[12px] font-sans leading-tight truncate',
            stat.subLabelAccent
              ? 'text-brand-accent-primary font-medium'
              : 'text-slate-400'
          )}
        >
          {stat.subLabel}
        </span>
        {isInteractive && (
          <ArrowIcon
            aria-hidden="true"
            className={cn(
              'text-[12px] text-slate-500 shrink-0 opacity-65 group-hover:opacity-100 transition-all duration-200',
              isExternal
                ? 'group-hover:translate-x-0.5 group-hover:-translate-y-0.5'
                : 'group-hover:translate-x-0.5',
              accent.arrowHover
            )}
          />
        )}
      </div>
    </>
  );
}

export function StatsTelemetryStrip({ stats }: StatsTelemetryStripProps) {
  return (
    <section aria-label="Developer overview metrics">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-[1px] bg-brand-border-dark border border-brand-border-dark rounded-lg overflow-hidden shadow-panel">
        {stats.map((stat) => {
          const accessibleLabel = `${stat.count}${stat.unit ? ` ${stat.unit}` : ''} ${stat.label} — ${stat.subLabel}`;

          if (stat.to) {
            return (
              <Link
                key={stat.id}
                to={stat.to}
                aria-label={accessibleLabel}
                className={cellClassName}
              >
                <TelemetryCellContent stat={stat} />
              </Link>
            );
          }

          if (stat.href) {
            return (
              <a
                key={stat.id}
                href={stat.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${accessibleLabel} (opens in new tab)`}
                className={cellClassName}
              >
                <TelemetryCellContent stat={stat} />
              </a>
            );
          }

          return (
            <div key={stat.id} className={cellClassName}>
              <TelemetryCellContent stat={stat} />
            </div>
          );
        })}
      </div>
    </section>
  );
}
