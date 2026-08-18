'use client';

import { type ButtonHTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils';

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'success' | 'saffron';
type Size = 'xs' | 'sm' | 'md' | 'lg';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  loading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
}

const variants: Record<Variant, string> = {
  primary: 'btn-ember pressable glow-ember',
  saffron: 'pressable bg-gradient-to-br from-saffron-deep via-saffron to-saffron-light text-ink-void font-semibold shadow-md inset-shadow',
  secondary: 'pressable bg-cream-100/[0.05] hover:bg-cream-100/[0.08] text-cream-100 border border-[var(--border-default)] shadow-inner',
  ghost: 'pressable bg-transparent hover:bg-cream-100/[0.05] text-cream-400 hover:text-cream-100',
  danger: 'pressable bg-danger/10 hover:bg-danger/15 text-danger border border-danger/25',
  success: 'pressable bg-success/10 hover:bg-success/15 text-success border border-success/25',
};

const sizes: Record<Size, string> = {
  xs: 'h-8 px-3 text-caption gap-1.5 rounded-md',
  sm: 'h-9 px-3.5 text-callout gap-2 rounded-md',
  md: 'h-10 px-4 text-body gap-2 rounded-lg',
  lg: 'h-11 px-5 text-body-lg gap-2.5 rounded-lg',
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'secondary', size = 'md', loading, leftIcon, rightIcon, fullWidth, className, children, disabled, ...rest }, ref) => (
    <button
      ref={ref}
      disabled={disabled || loading}
      className={cn(
        'inline-flex items-center justify-center font-semibold cursor-pointer select-none',
        'disabled:opacity-40 disabled:cursor-not-allowed disabled:transform-none',
        variants[variant],
        sizes[size],
        fullWidth && 'w-full',
        className,
      )}
      {...rest}
    >
      {loading ? (
        <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
        </svg>
      ) : leftIcon}
      {children}
      {!loading && rightIcon}
    </button>
  ),
);

Button.displayName = 'Button';
