import { cn } from '@/lib/utils';

export function Skeleton({ className }: { className?: string }) {
  return (
    <div className={cn(
      'rounded-lg bg-cream-100/[0.06] animate-pulse',
      'relative overflow-hidden',
      'after:absolute after:inset-0 after:-translate-x-full',
      'after:bg-gradient-to-r after:from-transparent after:via-cream-100/[0.04] after:to-transparent',
      'after:animate-[shimmer_1.5s_infinite]',
      className,
    )} />
  );
}
