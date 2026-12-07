import { useCurrentTime } from '../../hooks/useCurrentTime';
import { siteConfig } from '../../constants/site';
import { cn } from '../../utils/cn';

export function Footer() {
  const { time, utcOffset } = useCurrentTime();
  const { state, label } = siteConfig.availability;

  return (
    <footer className="h-10 bg-brand-bg-panel border-t border-brand-border-dark flex items-center justify-between px-3 sm:px-4 text-[11px] font-mono text-slate-400 select-none z-10 shrink-0">
      {/* Left: Credit */}
      <div className="flex items-center gap-1.5 sm:gap-2 whitespace-nowrap">
        <span className="text-brand-accent-primary font-semibold">$</span>
        <span className="text-brand-accent-primary">code</span>
        <span className="text-slate-500" aria-hidden="true">→</span>
        <span className="text-brand-accent-secondary">build</span>
        <span className="text-slate-500" aria-hidden="true">→</span>
        <span className="text-brand-accent-orange">learn</span>
        <span className="text-slate-500" aria-hidden="true">→</span>
        <span className="text-brand-accent-purple">repeat</span>
      </div>

      {/* Center: Status & Location (Hidden on mobile) */}
      <div className="hidden sm:flex items-center gap-2">
        <span
          className={cn('w-2 h-2 rounded-full inline-block ring-2', {
            'bg-brand-accent-primary ring-brand-accent-primary/25': state === 'available',
            'bg-brand-accent-orange ring-brand-accent-orange/25': state === 'busy',
            'bg-slate-500 ring-slate-500/20': state === 'unavailable',
          })}
          aria-hidden="true"
        />
        <span className="text-slate-300">{label}</span>
        <span className="text-slate-600" aria-hidden="true">·</span>
        <span>{siteConfig.location}</span>
      </div>

      {/* Right: Clock */}
      <div className="flex items-center gap-1.5 sm:gap-2 shrink-0 whitespace-nowrap">
        <span className="text-brand-accent-primary font-semibold tracking-wide tabular-nums">{time}</span>
        <span className="hidden sm:inline-block bg-brand-bg-dark border border-brand-border-dark px-1.5 py-0.5 rounded text-[11px] text-slate-400 leading-none">
          UTC {utcOffset}
        </span>
      </div>
    </footer>
  );
}
