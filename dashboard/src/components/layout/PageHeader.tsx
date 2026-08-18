import { cn } from '@/lib/utils';

interface PageHeaderProps {
  title: string;
  description?: string;
  actions?: React.ReactNode;
  className?: string;
}

export function PageHeader({ title, description, actions, className }: PageHeaderProps) {
  return (
    <div className={cn('flex items-start justify-between mb-8 animate-enter', className)}>
      <div>
        <h2 className="font-display text-2xl font-semibold text-cream-100 tracking-tight">{title}</h2>
        {description && <p className="text-body text-cream-500 mt-1.5 max-w-lg">{description}</p>}
      </div>
      {actions && <div className="flex items-center gap-2 mt-1 animate-enter animate-enter-delay-1">{actions}</div>}
    </div>
  );
}
