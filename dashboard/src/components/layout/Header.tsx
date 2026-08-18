'use client';

import { Bell, Search } from 'lucide-react';

export function Header({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <header className="h-[60px] flex items-center justify-between px-8 border-b border-[var(--border-subtle)] shrink-0 surface-glass sticky top-0 z-10">
      <div>
        <h1 className="font-display text-base font-semibold text-cream-100">{title}</h1>
        {subtitle && <p className="text-caption text-cream-500 mt-0.5">{subtitle}</p>}
      </div>

      <div className="flex items-center gap-3">
        <div className="relative hidden sm:block">
          <Search size={14} strokeWidth={1.75} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-cream-500" />
          <input
            type="search"
            placeholder="Rechercher..."
            className="h-9 pl-9 pr-4 bg-cream-100/[0.04] border border-[var(--border-default)] rounded-lg text-caption text-cream-100 placeholder:text-cream-500 focus:outline-none focus:border-ember-border focus:shadow-[0_0_0_3px_rgba(201,78,40,0.1)] w-52 transition-all duration-[180ms]"
          />
        </div>

        <button className="relative w-9 h-9 flex items-center justify-center rounded-lg hover:bg-cream-100/[0.05] transition-colors pressable">
          <Bell size={16} strokeWidth={1.75} className="text-cream-400" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-ember rounded-full border border-ink-surface animate-pulse-ember" />
        </button>

        <button className="flex items-center gap-2.5 pl-1.5 pr-3 py-1.5 rounded-lg hover:bg-cream-100/[0.05] transition-colors pressable">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-ember-deep to-ember-bright flex items-center justify-center text-cream-50 text-xs font-bold">
            A
          </div>
          <span className="text-caption font-semibold text-cream-300 hidden sm:block">Admin</span>
        </button>
      </div>
    </header>
  );
}
