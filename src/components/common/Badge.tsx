import React from 'react';
import { cn } from '../../utils/cn';

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'primary' | 'secondary' | 'purple' | 'orange' | 'outline' | 'gray';
  size?: 'sm' | 'md';
}

export function Badge({
  className,
  children,
  variant = 'outline',
  size = 'sm',
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center font-mono rounded font-medium tracking-wide transition-colors duration-150",
        {
          "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20": variant === 'primary',
          "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border border-cyan-500/20": variant === 'secondary',
          "bg-violet-500/10 text-violet-600 dark:text-violet-400 border border-violet-500/20": variant === 'purple',
          "bg-orange-500/10 text-orange-600 dark:text-orange-400 border border-orange-500/20": variant === 'orange',
          "bg-brand-bg-panelLight text-slate-300 border border-brand-border-dark dark:border-zinc-800": variant === 'outline',
          "bg-slate-800/50 text-slate-400 border border-transparent": variant === 'gray',
        },
        {
          "px-2 py-0.5 text-[10px]": size === 'sm',
          "px-3 py-1 text-xs": size === 'md',
        },
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
