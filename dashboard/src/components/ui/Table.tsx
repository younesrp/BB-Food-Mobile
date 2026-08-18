import { cn } from '@/lib/utils';

export function Table({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className="w-full overflow-x-auto">
      <table className={cn('w-full border-collapse', className)}>{children}</table>
    </div>
  );
}

export function Th({ children, className, align = 'left' }: {
  children?: React.ReactNode; className?: string; align?: 'left' | 'right' | 'center';
}) {
  return (
    <th className={cn(
      'px-4 py-3 text-micro font-semibold text-cream-500 uppercase tracking-wider',
      'border-b border-[var(--border-default)]',
      align === 'right' && 'text-right',
      align === 'center' && 'text-center',
      className,
    )}>
      {children}
    </th>
  );
}

export function Td({ children, className, align = 'left', muted }: {
  children?: React.ReactNode; className?: string;
  align?: 'left' | 'right' | 'center'; muted?: boolean;
}) {
  return (
    <td className={cn(
      'px-4 py-3.5 border-b border-[var(--border-subtle)]',
      align === 'right' && 'text-right',
      align === 'center' && 'text-center',
      muted ? 'text-caption text-cream-500' : 'text-callout text-cream-100',
      className,
    )}>
      {children}
    </td>
  );
}

export function Tr({ children, className, onClick }: {
  children: React.ReactNode; className?: string; onClick?: () => void;
}) {
  return (
    <tr
      onClick={onClick}
      className={cn(
        'transition-colors duration-[180ms]',
        onClick ? 'cursor-pointer hover:bg-cream-100/[0.03]' : 'hover:bg-cream-100/[0.02]',
        className,
      )}
    >
      {children}
    </tr>
  );
}
