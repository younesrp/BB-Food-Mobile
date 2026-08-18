'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard, ShoppingCart, Tag, Package, PlusCircle,
  Percent, Truck, Users, BarChart3, Settings, LogOut,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface NavItem {
  href: string;
  label: string;
  icon: React.ReactNode;
  badge?: number;
}

interface NavSection {
  title?: string;
  items: NavItem[];
}

const NAV: NavSection[] = [
  { items: [{ href: '/dashboard', label: 'Vue d\'ensemble', icon: <LayoutDashboard size={15} strokeWidth={1.75} /> }] },
  {
    title: 'Gestion',
    items: [
      { href: '/dashboard/orders', label: 'Commandes', icon: <ShoppingCart size={15} strokeWidth={1.75} />, badge: 4 },
      { href: '/dashboard/categories', label: 'Catégories', icon: <Tag size={15} strokeWidth={1.75} /> },
      { href: '/dashboard/products', label: 'Produits', icon: <Package size={15} strokeWidth={1.75} /> },
      { href: '/dashboard/supplements', label: 'Suppléments', icon: <PlusCircle size={15} strokeWidth={1.75} /> },
      { href: '/dashboard/promotions', label: 'Promotions', icon: <Percent size={15} strokeWidth={1.75} /> },
    ],
  },
  {
    title: 'Équipe',
    items: [
      { href: '/dashboard/drivers', label: 'Livreurs', icon: <Truck size={15} strokeWidth={1.75} /> },
      { href: '/dashboard/customers', label: 'Clients', icon: <Users size={15} strokeWidth={1.75} /> },
    ],
  },
  {
    title: 'Insights',
    items: [{ href: '/dashboard/analytics', label: 'Analytics', icon: <BarChart3 size={15} strokeWidth={1.75} /> }],
  },
];

export function Sidebar() {
  const pathname = usePathname();
  const isActive = (href: string) =>
    href === '/dashboard' ? pathname === '/dashboard' : pathname.startsWith(href);

  return (
    <aside className="w-[240px] shrink-0 h-screen sticky top-0 flex flex-col bg-ink-base border-r border-[var(--border-subtle)]">
      {/* Brand mark */}
      <div className="px-6 py-5 border-b border-[var(--border-subtle)]">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-ember-deep via-ember to-ember-bright flex items-center justify-center glow-ember">
              <span className="font-display text-cream-50 text-lg font-bold leading-none">B</span>
            </div>
            <div className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-success border-2 border-ink-base" />
          </div>
          <div>
            <p className="font-display text-base font-semibold text-cream-100 leading-tight">BB Food</p>
            <p className="text-micro text-cream-500 tracking-wide">Restaurant OS</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4 px-3">
        {NAV.map((section, si) => (
          <div key={si} className={cn(si > 0 && 'mt-6')}>
            {section.title && (
              <p className="px-3 mb-2 text-micro font-semibold text-cream-600 uppercase tracking-widest">
                {section.title}
              </p>
            )}
            <ul className="space-y-0.5">
              {section.items.map((item) => {
                const active = isActive(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={cn(
                        'group flex items-center justify-between gap-2 px-3 py-2.5 rounded-lg text-callout transition-all duration-[180ms]',
                        active
                          ? 'nav-pill-active font-semibold'
                          : 'text-cream-500 hover:text-cream-200 hover:bg-cream-100/[0.04]',
                      )}
                    >
                      <span className="flex items-center gap-3">
                        <span className={cn(
                          'transition-colors',
                          active ? 'text-ember-bright' : 'text-cream-600 group-hover:text-cream-400',
                        )}>
                          {item.icon}
                        </span>
                        {item.label}
                      </span>
                      {item.badge !== undefined && item.badge > 0 && (
                        <span className="text-micro font-bold bg-ember text-cream-50 rounded-full min-w-[18px] h-[18px] flex items-center justify-center px-1 glow-ember">
                          {item.badge}
                        </span>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      {/* Footer */}
      <div className="p-3 border-t border-[var(--border-subtle)] space-y-0.5">
        <Link
          href="/dashboard/settings"
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-callout text-cream-500 hover:text-cream-200 hover:bg-cream-100/[0.04] transition-colors"
        >
          <Settings size={15} strokeWidth={1.75} className="text-cream-600" />
          Paramètres
        </Link>
        <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-callout text-cream-500 hover:text-danger hover:bg-danger/10 transition-colors">
          <LogOut size={15} strokeWidth={1.75} />
          Déconnexion
        </button>
      </div>
    </aside>
  );
}
