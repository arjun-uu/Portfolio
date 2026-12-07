import { siteConfig } from '../../constants/site';
import { cn } from '../../utils/cn';

export function StatusBadge() {
  const { label, state } = siteConfig.availability;

  return (
    <div className="flex items-center justify-between bg-brand-bg-panelLight border border-brand-border-dark rounded-md p-2.5 text-xs font-mono w-full gap-2">
      <div className="flex items-center gap-2 min-w-0">
        <span
          className={cn('inline-flex rounded-full h-2 w-2 shrink-0 ring-2', {
            'bg-brand-accent-primary ring-brand-accent-primary/25': state === 'available',
            'bg-brand-accent-orange ring-brand-accent-orange/25': state === 'busy',
            'bg-slate-500 ring-slate-500/20': state === 'unavailable',
          })}
          aria-hidden="true"
        />
        <span className="text-slate-300 font-sans truncate">{label}</span>
      </div>
      <span
        className={cn(
          'px-1.5 py-0.5 rounded text-[11px] font-semibold uppercase tracking-wider shrink-0 border',
          {
            'bg-brand-accent-primary/10 text-brand-accent-primary border-emerald-500/25':
              state === 'available',
            'bg-brand-accent-orange/10 text-brand-accent-orange border-orange-500/25':
              state === 'busy',
            'bg-brand-bg-dark text-slate-400 border-brand-border-dark':
              state === 'unavailable',
          }
        )}
      >
        {state === 'available' ? 'Available' : state === 'busy' ? 'Busy' : 'Away'}
      </span>
    </div>
  );
}
