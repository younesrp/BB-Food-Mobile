'use client';

import { forwardRef, type InputHTMLAttributes, type TextareaHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, hint, leftIcon, rightIcon, className, ...rest }, ref) => (
    <div className="flex flex-col gap-2">
      {label && (
        <label className="text-micro font-semibold uppercase tracking-wider text-cream-500">
          {label}
        </label>
      )}
      <div className="relative group">
        {leftIcon && (
          <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-cream-500">{leftIcon}</div>
        )}
        <input
          ref={ref}
          className={cn(
            'w-full h-11 bg-cream-100/[0.04] border rounded-lg px-3.5 text-body text-cream-100',
            'placeholder:text-cream-500',
            'transition-all duration-[180ms] ease-emphasis',
            'focus:outline-none focus:bg-cream-100/[0.06] focus:border-ember-border focus:shadow-[0_0_0_3px_rgba(201,78,40,0.12)]',
            'disabled:opacity-40 disabled:cursor-not-allowed',
            'border-[var(--border-default)]',
            leftIcon && 'pl-10',
            rightIcon && 'pr-10',
            error && 'border-danger/50 focus:border-danger/70 focus:shadow-[0_0_0_3px_rgba(196,69,58,0.12)]',
            className,
          )}
          {...rest}
        />
        {rightIcon && (
          <div className="absolute right-3.5 top-1/2 -translate-y-1/2 text-cream-500">{rightIcon}</div>
        )}
      </div>
      {error && <p className="text-caption text-danger">{error}</p>}
      {hint && !error && <p className="text-caption text-cream-500">{hint}</p>}
    </div>
  ),
);

Input.displayName = 'Input';

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  hint?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, hint, className, ...rest }, ref) => (
    <div className="flex flex-col gap-2">
      {label && (
        <label className="text-micro font-semibold uppercase tracking-wider text-cream-500">{label}</label>
      )}
      <textarea
        ref={ref}
        className={cn(
          'w-full bg-cream-100/[0.04] border border-[var(--border-default)] rounded-lg px-3.5 py-3',
          'text-body text-cream-100 placeholder:text-cream-500 resize-none',
          'focus:outline-none focus:border-ember-border focus:shadow-[0_0_0_3px_rgba(201,78,40,0.12)]',
          'transition-all duration-[180ms]',
          error && 'border-danger/50',
          className,
        )}
        rows={3}
        {...rest}
      />
      {error && <p className="text-caption text-danger">{error}</p>}
      {hint && !error && <p className="text-caption text-cream-500">{hint}</p>}
    </div>
  ),
);

Textarea.displayName = 'Textarea';
