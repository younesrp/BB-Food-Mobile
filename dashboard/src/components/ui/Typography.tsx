import { cn } from '@/lib/utils';

type TextProps = {
  children: React.ReactNode;
  className?: string;
  as?: 'p' | 'span' | 'div' | 'h1' | 'h2' | 'h3' | 'label';
};

export function Display({ children, className, as: Tag = 'h1' }: TextProps) {
  return (
    <Tag className={cn('font-display text-display text-cream-100', className)}>
      {children}
    </Tag>
  );
}

export function DisplaySm({ children, className, as: Tag = 'h2' }: TextProps) {
  return (
    <Tag className={cn('font-display text-display-sm text-cream-100', className)}>
      {children}
    </Tag>
  );
}

export function Title({ children, className, as: Tag = 'h2' }: TextProps) {
  return (
    <Tag className={cn('text-xl font-bold text-cream-100 tracking-tight', className)}>
      {children}
    </Tag>
  );
}

export function Subtitle({ children, className }: Omit<TextProps, 'as'>) {
  return (
    <p className={cn('text-body text-cream-400 mt-1', className)}>{children}</p>
  );
}

export function Label({ children, className, as: Tag = 'label' }: TextProps) {
  return (
    <Tag className={cn('text-micro font-semibold uppercase tracking-wider text-cream-500', className)}>
      {children}
    </Tag>
  );
}

export function Body({ children, className }: Omit<TextProps, 'as'>) {
  return <p className={cn('text-body text-cream-100', className)}>{children}</p>;
}

export function Caption({ children, className }: Omit<TextProps, 'as'>) {
  return <p className={cn('text-caption text-cream-400', className)}>{children}</p>;
}
