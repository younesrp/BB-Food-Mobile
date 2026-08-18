import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import type { OrderStatus } from '@/types';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number, currency = 'EUR'): string {
  return new Intl.NumberFormat('fr-FR', { style: 'currency', currency }).format(amount);
}

export function formatDate(date: string | Date, opts?: Intl.DateTimeFormatOptions): string {
  return new Intl.DateTimeFormat('fr-FR', {
    day: '2-digit', month: 'short', year: 'numeric',
    ...opts,
  }).format(new Date(date));
}

export function formatTime(date: string | Date): string {
  return new Intl.DateTimeFormat('fr-FR', { hour: '2-digit', minute: '2-digit' }).format(new Date(date));
}

export function formatRelativeTime(date: string | Date): string {
  const d = new Date(date);
  const now = new Date();
  const diffMs = now.getTime() - d.getTime();
  const diffMin = Math.floor(diffMs / 60000);
  const diffHour = Math.floor(diffMin / 60);
  const diffDay = Math.floor(diffHour / 24);

  if (diffMin < 1) return 'À l\'instant';
  if (diffMin < 60) return `Il y a ${diffMin} min`;
  if (diffHour < 24) return `Il y a ${diffHour}h`;
  if (diffDay < 7) return `Il y a ${diffDay}j`;
  return formatDate(date);
}

export function formatTrend(value: number): string {
  return value >= 0 ? `+${value.toFixed(1)}%` : `${value.toFixed(1)}%`;
}

export const ORDER_STATUS_CONFIG: Record<
  OrderStatus,
  { label: string; color: string; bg: string; dot: string; border: string; pulse?: boolean }
> = {
  PENDING: { label: 'En attente', color: 'text-warning', bg: 'bg-warning/10', dot: 'bg-warning', border: 'border-warning/20' },
  CONFIRMED: { label: 'Confirmée', color: 'text-[#5B8DEF]', bg: 'bg-[#5B8DEF]/10', dot: 'bg-[#5B8DEF]', border: 'border-[#5B8DEF]/20' },
  PREPARING: { label: 'En préparation', color: 'text-ember-bright', bg: 'bg-ember-muted', dot: 'bg-ember-bright', border: 'border-ember-border', pulse: true },
  READY: { label: 'Prête', color: 'text-saffron-light', bg: 'bg-saffron-muted', dot: 'bg-saffron', border: 'border-saffron/25' },
  OUT_FOR_DELIVERY: { label: 'En livraison', color: 'text-ember-bright', bg: 'bg-ember-muted', dot: 'bg-ember-glow', border: 'border-ember-border', pulse: true },
  DELIVERED: { label: 'Livrée', color: 'text-success', bg: 'bg-success/10', dot: 'bg-success', border: 'border-success/20' },
  CANCELLED: { label: 'Annulée', color: 'text-danger', bg: 'bg-danger/10', dot: 'bg-danger', border: 'border-danger/20' },
  REFUNDED: { label: 'Remboursée', color: 'text-cream-500', bg: 'bg-cream-100/[0.04]', dot: 'bg-cream-500', border: 'border-[var(--border-default)]' },
};

export const ORDER_NEXT_STATUS: Partial<Record<OrderStatus, OrderStatus>> = {
  PENDING: 'CONFIRMED',
  CONFIRMED: 'PREPARING',
  PREPARING: 'READY',
  READY: 'OUT_FOR_DELIVERY',
  OUT_FOR_DELIVERY: 'DELIVERED',
};

export function truncate(str: string, len = 40): string {
  return str.length > len ? str.slice(0, len) + '…' : str;
}

export function generateId(): string {
  return Math.random().toString(36).slice(2, 11);
}

export function slugify(str: string): string {
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}
