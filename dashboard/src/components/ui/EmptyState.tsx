interface EmptyStateProps {
  icon?: string;
  title: string;
  description?: string;
  action?: React.ReactNode;
}

export function EmptyState({ icon = '◌', title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center animate-enter">
      <div className="w-14 h-14 rounded-2xl surface flex items-center justify-center text-2xl mb-5">
        {icon}
      </div>
      <h3 className="font-display text-lg font-semibold text-cream-200 mb-1.5">{title}</h3>
      {description && <p className="text-caption text-cream-500 max-w-xs mb-6 leading-relaxed">{description}</p>}
      {action}
    </div>
  );
}
