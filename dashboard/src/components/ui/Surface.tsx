import { cn } from '@/lib/utils';

type Variant = 'default' | 'elevated' | 'glass' | 'inset';

const variants: Record<Variant, string> = {
  default: 'surface rounded-xl',
  elevated: 'surface-elevated rounded-xl',
  glass: 'surface-glass rounded-xl',
  inset: 'bg-ink-canvas border border-[var(--border-subtle)] rounded-xl shadow-inner',
};

interface SurfaceProps {
  children: React.ReactNode;
  className?: string;
  variant?: Variant;
  padding?: 'none' | 'sm' | 'md' | 'lg';
  animate?: boolean;
}

const paddingMap = {
  none: '',
  sm: 'p-4',
  md: 'p-5',
  lg: 'p-6',
};

export function Surface({
  children,
  className,
  variant = 'default',
  padding = 'md',
  animate = false,
}: SurfaceProps) {
  return (
    <div
      className={cn(
        variants[variant],
        paddingMap[padding],
        'relative overflow-hidden',
        animate && 'animate-enter',
        className,
      )}
    >
      {/* Warm top highlight */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-cream-100/8 to-transparent"
      />
      {children}
    </div>
  );
}
