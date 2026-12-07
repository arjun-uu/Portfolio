import { HTMLAttributes } from 'react';
import { cn } from '../../utils/cn';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  hoverGlow?: boolean;
  glowColor?: 'primary' | 'secondary' | 'purple' | 'orange';
}

export function Card({
  className,
  children,
  hoverGlow = true,
  glowColor = 'primary',
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        'bg-brand-bg-panel border border-brand-border-dark rounded-lg p-3.5 sm:p-5 transition-all duration-200 relative overflow-hidden shadow-sm',
        {
          'hover:border-emerald-500/45 hover:shadow-glow-primary':
            hoverGlow && glowColor === 'primary',
          'hover:border-cyan-500/45 hover:shadow-glow-secondary':
            hoverGlow && glowColor === 'secondary',
          'hover:border-violet-500/45 hover:shadow-[0_1px_12px_rgba(139,92,246,0.14)]':
            hoverGlow && glowColor === 'purple',
          'hover:border-orange-500/45 hover:shadow-[0_1px_12px_rgba(249,115,22,0.14)]':
            hoverGlow && glowColor === 'orange',
        },
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
