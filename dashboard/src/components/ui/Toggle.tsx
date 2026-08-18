'use client';

import { cn } from '@/lib/utils';

interface ToggleProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  disabled?: boolean;
  size?: 'sm' | 'md';
}

export function Toggle({ checked, onChange, label, disabled, size = 'md' }: ToggleProps) {
  const isSmall = size === 'sm';

  return (
    <label className={cn('inline-flex items-center gap-2.5', disabled ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer')}>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => !disabled && onChange(!checked)}
        className={cn(
          'relative inline-flex shrink-0 rounded-full transition-all duration-[280ms] ease-emphasis',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember-border',
          checked ? 'bg-gradient-to-r from-ember-deep to-ember-bright shadow-ember' : 'bg-cream-100/10',
          isSmall ? 'h-5 w-9' : 'h-6 w-11',
        )}
      >
        <span className={cn(
          'pointer-events-none inline-block rounded-full bg-cream-50 shadow-md',
          'transform transition-transform duration-[280ms] ease-emphasis',
          isSmall ? 'h-4 w-4 mt-0.5 ml-0.5' : 'h-5 w-5 mt-0.5 ml-0.5',
          checked
            ? isSmall ? 'translate-x-4' : 'translate-x-5'
            : 'translate-x-0',
        )} />
      </button>
      {label && <span className="text-callout text-cream-400 select-none">{label}</span>}
    </label>
  );
}
