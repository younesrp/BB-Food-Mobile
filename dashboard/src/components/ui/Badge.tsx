import { cn } from '@/lib/utils';
import { ORDER_STATUS_CONFIG } from '@/lib/utils';
import type { OrderStatus } from '@/types';

type Variant = 'default' | 'success' | 'warning' | 'danger' | 'info' | 'ember' | 'saffron' | 'muted';

interface BadgeProps {
  children: React.ReactNode;
  variant?: Variant;
  dot?: boolean;
  pulse?: boolean;
  className?: string;
}

const variants: Record<Variant, string> = {
  default: 'bg-cream-100/[0.06] text-cream-400 border-cream-100/10',
  success: 'bg-success/10 text-success border-success/20',
  warning: 'bg-warning/10 text-warning border-warning/20',
  danger: 'bg-danger/10 text-danger border-danger/20',
  info: 'bg-[#5B8DEF]/10 text-[#5B8DEF] border-[#5B8DEF]/20',
  ember: 'bg-ember-muted text-ember-bright border-ember-border',
  saffron: 'bg-saffron-muted text-saffron-light border-saffron/25',
  muted: 'bg-cream-100/[0.03] text-cream-500 border-transparent',
};

const dotColors: Record<Variant, string> = {
  default: 'bg-cream-400',
  success: 'bg-success',
  warning: 'bg-warning',
  danger: 'bg-danger',
  info: 'bg-[#5B8DEF]',
  ember: 'bg-ember-bright',
  saffron: 'bg-saffron',
  muted: 'bg-cream-500',
};

export function Badge({ children, variant = 'default', dot, pulse, className }: BadgeProps) {
  return (
    <span className={cn(
      'inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-micro font-semibold border',
      variants[variant],
      className,
    )}>
      {dot && (
        <span className={cn(
          'w-1.5 h-1.5 rounded-full shrink-0',
          dotColors[variant],
          pulse && 'animate-pulse-ember',
        )} />
      )}
      {children}
    </span>
  );
}

export function StatusBadge({ status }: { status: OrderStatus }) {
  const cfg = ORDER_STATUS_CONFIG[status];
  return (
    <span className={cn(
      'inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-micro font-semibold border',
      cfg.bg, cfg.color, cfg.border,
    )}>
      <span className={cn('w-1.5 h-1.5 rounded-full', cfg.dot, cfg.pulse && 'animate-pulse-ember')} />
      {cfg.label}
    </span>
  );
}
