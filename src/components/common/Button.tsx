import React, { ButtonHTMLAttributes, forwardRef } from 'react';
import { cn } from '../../utils/cn';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'terminal';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      children,
      variant = 'primary',
      size = 'md',
      isLoading,
      leftIcon,
      rightIcon,
      disabled,
      type = 'button',
      ...props
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        type={type}
        disabled={disabled || isLoading}
        className={cn(
          'inline-flex items-center justify-center font-mono rounded-md transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent-primary/60 focus-visible:ring-offset-1 focus-visible:ring-offset-brand-bg-dark disabled:opacity-50 disabled:cursor-not-allowed',
          {
            'bg-brand-accent-primary hover:bg-brand-accent-primary/90 text-brand-accent-onAccent font-semibold shadow-sm':
              variant === 'primary',
            'bg-brand-bg-panelLight border border-brand-border-dark hover:bg-brand-accent-secondary/10 hover:border-brand-accent-secondary text-brand-accent-secondary font-semibold':
              variant === 'secondary',
            'bg-transparent border border-brand-border-dark hover:border-brand-border-light hover:bg-brand-bg-panelLight text-slate-300 hover:text-white':
              variant === 'outline',
            'bg-transparent hover:bg-brand-bg-panelLight text-slate-400 hover:text-white':
              variant === 'ghost',
            'bg-brand-bg-dark border border-emerald-500/50 text-brand-accent-primary hover:bg-brand-accent-primary/10 hover:border-brand-accent-primary font-semibold':
              variant === 'terminal',
          },
          {
            'px-2.5 py-1.5 text-xs': size === 'sm',
            'px-4 py-2 text-sm': size === 'md',
            'px-6 py-3 text-base': size === 'lg',
          },
          className
        )}
        {...props}
      >
        {isLoading && (
          <svg
            className="animate-spin -ml-1 mr-2 h-4 w-4 text-current"
            fill="none"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        )}
        {!isLoading && leftIcon && <span className="mr-1.5 shrink-0">{leftIcon}</span>}
        {children}
        {!isLoading && rightIcon && <span className="ml-1.5 shrink-0">{rightIcon}</span>}
      </button>
    );
  }
);

Button.displayName = 'Button';
