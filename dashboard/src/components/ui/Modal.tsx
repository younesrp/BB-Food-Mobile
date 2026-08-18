'use client';

import { useEffect } from 'react';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from './Button';

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  description?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

const sizes = { sm: 'max-w-sm', md: 'max-w-md', lg: 'max-w-lg', xl: 'max-w-2xl' };

export function Modal({ open, onClose, title, description, children, footer, size = 'md' }: ModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-ink-void/80 backdrop-blur-md animate-fade-in"
        onClick={onClose}
      />
      <div className={cn(
        'relative w-full surface-elevated rounded-2xl animate-scale-in',
        sizes[size],
      )}>
        {(title || description) && (
          <div className="flex items-start justify-between px-6 py-5 border-b border-[var(--border-subtle)]">
            <div>
              {title && <h2 className="font-display text-lg font-semibold text-cream-100">{title}</h2>}
              {description && <p className="text-caption text-cream-500 mt-1">{description}</p>}
            </div>
            <Button variant="ghost" size="xs" onClick={onClose} className="ml-4 -mr-1 -mt-1">
              <X size={16} />
            </Button>
          </div>
        )}
        <div className="p-6">{children}</div>
        {footer && (
          <div className="flex items-center justify-end gap-2 px-6 pb-6 pt-2 border-t border-[var(--border-subtle)]">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}
