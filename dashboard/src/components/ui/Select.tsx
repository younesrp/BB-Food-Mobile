'use client';

import { forwardRef, type SelectHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';
import type { SelectOption } from '@/types';

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  options: SelectOption[];
  placeholder?: string;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, error, options, placeholder, className, ...rest }, ref) => (
    <div className="flex flex-col gap-2">
      {label && (
        <label className="text-micro font-semibold uppercase tracking-wider text-cream-500">{label}</label>
      )}
      <select
        ref={ref}
        className={cn(
          'w-full h-11 bg-cream-100/[0.04] border border-[var(--border-default)] rounded-lg px-3.5',
          'text-callout text-cream-100 cursor-pointer appearance-none',
          'focus:outline-none focus:border-ember-border focus:shadow-[0_0_0_3px_rgba(201,78,40,0.12)]',
          'transition-all duration-[180ms]',
          error && 'border-danger/50',
          className,
        )}
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23736D64' d='M6 8L1 3h10z'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'no-repeat',
          backgroundPosition: 'right 14px center',
        }}
        {...rest}
      >
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((opt) => (
          <option key={opt.value} value={opt.value} className="bg-ink-surface">{opt.label}</option>
        ))}
      </select>
      {error && <p className="text-caption text-danger">{error}</p>}
    </div>
  ),
);

Select.displayName = 'Select';
