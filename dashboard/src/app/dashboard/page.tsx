'use client';

import { TrendingUp, TrendingDown, ShoppingCart, Users, CreditCard, Package, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import {
  AreaChart, Area, PieChart, Pie, Cell,
  XAxis, YAxis, Tooltip, ResponsiveContainer,
} from 'recharts';
import { Header } from '@/components/layout/Header';
import { PageHeader } from '@/components/layout/PageHeader';
import { StatusBadge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Surface } from '@/components/ui/Surface';
import { MOCK_ANALYTICS, MOCK_ORDERS } from '@/lib/mock-data';
import { formatCurrency, formatRelativeTime, cn } from '@/lib/utils';

const EMBER = '#C94E28';
const EMBER_BRIGHT = '#E0653A';
const CHART_COLORS = ['#4A9B75', '#C4A035', '#5B8DEF', '#C94E28', '#C9A45C', '#736D64'];

function StatCard({ label, value, trend, icon, accent }: {
  label: string; value: string; trend: number;
  icon: React.ReactNode; accent: string;
}) {
  const isUp = trend >= 0;
  return (
    <Surface variant="default" padding="md" animate className="group hover:border-ember-border/40 transition-colors duration-[280ms]">
      <div className="flex items-start justify-between mb-5">
        <p className="text-micro font-semibold text-cream-500 uppercase tracking-wider">{label}</p>
        <div className={cn('w-9 h-9 rounded-lg flex items-center justify-center', accent)}>
          {icon}
        </div>
      </div>
      <p className="font-display text-2xl font-semibold text-cream-100 tracking-tight">{value}</p>
      <div className={cn(
        'flex items-center gap-1.5 mt-2 text-caption font-semibold',
        isUp ? 'text-success' : 'text-danger',
      )}>
        {isUp ? <TrendingUp size={13} /> : <TrendingDown size={13} />}
        {Math.abs(trend).toFixed(1)}% vs mois dernier
      </div>
    </Surface>
  );
}

function ChartTooltip({ active, payload, label }: { active?: boolean; payload?: { dataKey: string; value: number; color: string }[]; label?: string }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="surface-elevated rounded-lg px-3.5 py-2.5 shadow-lg">
      <p className="text-micro text-cream-500 mb-1.5">{label}</p>
      {payload.map((p) => (
        <p key={p.dataKey} className="text-callout font-semibold" style={{ color: p.color }}>
          {p.dataKey === 'revenue' ? formatCurrency(p.value) : `${p.value} commandes`}
        </p>
      ))}
    </div>
  );
}

export default function OverviewPage() {
  const { revenue, orders, customers, avgBasket, revenueChart, ordersByStatus, topProducts } = MOCK_ANALYTICS;
  const recentOrders = MOCK_ORDERS.slice(0, 5);

  return (
    <div className="flex flex-col min-h-0 bg-ink-base">
      <Header
        title="Vue d'ensemble"
        subtitle={new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })}
      />

      <main className="flex-1 overflow-y-auto px-8 py-8 ambient-ember">
        <PageHeader
          title="Tableau de bord"
          description="Résumé de l'activité de votre restaurant en temps réel."
          actions={
            <Link href="/dashboard/analytics">
              <Button variant="secondary" size="sm" rightIcon={<ArrowRight size={14} />}>
                Analytics
              </Button>
            </Link>
          }
        />

        {/* KPIs */}
        <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
          <StatCard label="Chiffre d'affaires" value={formatCurrency(revenue.thisMonth)} trend={revenue.trend}
            icon={<CreditCard size={16} className="text-success" />} accent="bg-success/10" />
          <StatCard label="Commandes" value={orders.thisMonth.toString()} trend={orders.trend}
            icon={<ShoppingCart size={16} className="text-[#5B8DEF]" />} accent="bg-[#5B8DEF]/10" />
          <StatCard label="Clients actifs" value={customers.active.toString()} trend={customers.trend}
            icon={<Users size={16} className="text-saffron" />} accent="bg-saffron-muted" />
          <StatCard label="Panier moyen" value={formatCurrency(avgBasket.value)} trend={avgBasket.trend}
            icon={<Package size={16} className="text-ember-bright" />} accent="bg-ember-muted" />
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 mb-6">
          <Surface variant="elevated" padding="md" className="xl:col-span-2 animate-enter animate-enter-delay-1">
            <div className="flex items-center justify-between mb-6">
              <div>
                <p className="font-display text-base font-semibold text-cream-100">Chiffre d'affaires</p>
                <p className="text-caption text-cream-500 mt-0.5">7 derniers jours</p>
              </div>
              <div className="text-right">
                <p className="font-display text-xl font-semibold text-cream-100">{formatCurrency(revenue.thisWeek)}</p>
                <p className="text-caption text-success flex items-center gap-1 justify-end mt-0.5">
                  <TrendingUp size={12} /> +{revenue.trend}%
                </p>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={180}>
              <AreaChart data={revenueChart} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="emberGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={EMBER} stopOpacity={0.22} />
                    <stop offset="95%" stopColor={EMBER} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="date" tick={{ fill: '#736D64', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#736D64', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `${v}€`} />
                <Tooltip content={<ChartTooltip />} />
                <Area type="monotone" dataKey="revenue" stroke={EMBER_BRIGHT} strokeWidth={2} fill="url(#emberGrad)" dot={false} />
              </AreaChart>
            </ResponsiveContainer>
          </Surface>

          <Surface variant="default" padding="md" className="animate-enter animate-enter-delay-2">
            <p className="font-display text-base font-semibold text-cream-100 mb-1">Commandes du jour</p>
            <p className="text-caption text-cream-500 mb-4">{orders.today} au total</p>
            <ResponsiveContainer width="100%" height={140}>
              <PieChart>
                <Pie data={ordersByStatus} cx="50%" cy="50%" innerRadius={42} outerRadius={62} dataKey="count" strokeWidth={0}>
                  {ordersByStatus.map((_, i) => <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />)}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-2 mt-3">
              {ordersByStatus.slice(0, 4).map((s, i) => (
                <div key={s.status} className="flex items-center justify-between text-caption">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full" style={{ background: CHART_COLORS[i] }} />
                    <span className="text-cream-500">{s.status}</span>
                  </div>
                  <span className="font-semibold text-cream-300">{s.count}</span>
                </div>
              ))}
            </div>
          </Surface>
        </div>

        {/* Bottom row */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
          <Surface variant="default" padding="none" className="xl:col-span-2 animate-enter animate-enter-delay-3 overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-[var(--border-subtle)]">
              <p className="font-display text-base font-semibold text-cream-100">Commandes récentes</p>
              <Link href="/dashboard/orders" className="text-caption text-ember-bright hover:underline font-semibold">
                Tout voir →
              </Link>
            </div>
            {recentOrders.map((order) => (
              <div key={order.id} className="flex items-center justify-between px-5 py-4 hover:bg-cream-100/[0.02] transition-colors border-b border-[var(--border-subtle)] last:border-0">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-cream-100/[0.05] flex items-center justify-center">
                    <ShoppingCart size={14} className="text-cream-500" />
                  </div>
                  <div>
                    <p className="text-callout font-semibold text-cream-100">{order.user?.fullName}</p>
                    <p className="text-caption text-cream-500">{order.orderNumber} · {formatRelativeTime(order.createdAt)}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <StatusBadge status={order.status} />
                  <span className="text-callout font-bold text-cream-100 tabular-nums">{formatCurrency(order.total)}</span>
                </div>
              </div>
            ))}
          </Surface>

          <Surface variant="default" padding="md" className="animate-enter animate-enter-delay-3">
            <div className="flex items-center justify-between mb-5">
              <p className="font-display text-base font-semibold text-cream-100">Top produits</p>
              <Link href="/dashboard/products" className="text-caption text-ember-bright hover:underline font-semibold">Voir →</Link>
            </div>
            <div className="space-y-4">
              {topProducts.map((p, i) => (
                <div key={p.id} className="flex items-center gap-3">
                  <span className="text-micro font-bold text-cream-600 w-4 tabular-nums">{i + 1}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-callout font-medium text-cream-100 truncate">{p.name}</p>
                    <div className="mt-1.5 h-1 bg-cream-100/[0.06] rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-ember-deep to-ember-bright"
                        style={{ width: `${(p.totalOrders / topProducts[0].totalOrders) * 100}%` }}
                      />
                    </div>
                  </div>
                  <span className="text-caption font-bold text-cream-400 tabular-nums">{p.totalOrders}</span>
                </div>
              ))}
            </div>
          </Surface>
        </div>
      </main>
    </div>
  );
}
