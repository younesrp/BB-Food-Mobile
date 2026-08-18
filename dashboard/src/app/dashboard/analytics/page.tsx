'use client';

import { useState } from 'react';
import { TrendingUp, TrendingDown, CreditCard, ShoppingCart, Users, Package } from 'lucide-react';
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line,
  XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid,
  PieChart, Pie, Cell, Legend,
} from 'recharts';
import { Header } from '@/components/layout/Header';
import { PageHeader } from '@/components/layout/PageHeader';
import { MOCK_ANALYTICS } from '@/lib/mock-data';
import { formatCurrency, cn } from '@/lib/utils';

const PERIODS = ['7 jours', '30 jours', '3 mois', '12 mois'];
const PIE_COLORS = ['#22C55E', '#3B82F6', '#F59E0B', '#E8341C', '#A855F7', '#71717A'];

function CustomTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-elevated border border-white/[0.12] rounded-lg px-3 py-2.5 shadow-2xl">
      <p className="text-xs text-text-muted mb-1.5">{label}</p>
      {payload.map((p: any) => (
        <div key={p.dataKey} className="flex items-center gap-2 text-sm">
          <div className="w-2 h-2 rounded-full" style={{ background: p.color }} />
          <span className="text-text-secondary">{p.name}:</span>
          <span className="font-semibold text-text-primary" style={{ color: p.color }}>
            {p.dataKey === 'revenue' ? formatCurrency(p.value) : p.value}
          </span>
        </div>
      ))}
    </div>
  );
}

function KPI({ label, value, trend, icon, iconBg, sub }: {
  label: string; value: string; trend: number;
  icon: React.ReactNode; iconBg: string; sub?: string;
}) {
  const up = trend >= 0;
  return (
    <div className="bg-surface border border-white/[0.07] rounded-xl p-5">
      <div className="flex items-start justify-between mb-4">
        <p className="text-xs font-medium text-text-muted uppercase tracking-wide">{label}</p>
        <div className={cn('w-8 h-8 rounded-lg flex items-center justify-center', iconBg)}>{icon}</div>
      </div>
      <p className="text-2xl font-bold text-text-primary">{value}</p>
      {sub && <p className="text-xs text-text-muted mt-0.5">{sub}</p>}
      <div className={cn('flex items-center gap-1 mt-2 text-xs font-medium', up ? 'text-green-400' : 'text-red-400')}>
        {up ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
        {Math.abs(trend).toFixed(1)}% vs période précédente
      </div>
    </div>
  );
}

// Generate 30-day revenue data
const generate30Days = () => {
  const pts = [];
  for (let i = 29; i >= 0; i--) {
    const d = new Date(Date.now() - i * 86400000);
    const isWeekend = d.getDay() === 0 || d.getDay() === 6;
    pts.push({
      date: d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' }),
      revenue: Math.round((isWeekend ? 1200 : 900 + Math.random() * 600) * 100) / 100,
      orders: Math.floor(isWeekend ? 35 + Math.random() * 20 : 20 + Math.random() * 25),
    });
  }
  return pts;
};

const data30 = generate30Days();

export default function AnalyticsPage() {
  const [period, setPeriod] = useState(0);
  const { revenue, orders, customers, avgBasket, topProducts, topCategories, ordersByStatus } = MOCK_ANALYTICS;

  return (
    <div className="flex flex-col min-h-0">
      <Header title="Analytics" subtitle="Analyse approfondie de votre activité" />

      <main className="flex-1 overflow-y-auto p-6">
        <PageHeader
          title="Analytics & Rapports"
          description="Vue détaillée des performances de votre restaurant."
          actions={
            <div className="flex gap-1 bg-surface border border-white/[0.07] rounded-lg p-1">
              {PERIODS.map((p, i) => (
                <button
                  key={p}
                  onClick={() => setPeriod(i)}
                  className={cn(
                    'px-3 py-1 rounded-md text-xs font-medium transition-colors',
                    period === i ? 'bg-brand text-white' : 'text-text-muted hover:text-text-secondary',
                  )}
                >
                  {p}
                </button>
              ))}
            </div>
          }
        />

        {/* KPIs */}
        <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
          <KPI label="Chiffre d'affaires" value={formatCurrency(revenue.thisMonth)} trend={revenue.trend} icon={<CreditCard size={14} className="text-green-400" />} iconBg="bg-green-500/10" sub="Ce mois-ci" />
          <KPI label="Commandes" value={orders.thisMonth.toString()} trend={orders.trend} icon={<ShoppingCart size={14} className="text-blue-400" />} iconBg="bg-blue-500/10" sub={`${orders.today} aujourd'hui`} />
          <KPI label="Clients actifs" value={customers.active.toString()} trend={customers.trend} icon={<Users size={14} className="text-purple-400" />} iconBg="bg-purple-500/10" sub={`${customers.new} nouveaux`} />
          <KPI label="Panier moyen" value={formatCurrency(avgBasket.value)} trend={avgBasket.trend} icon={<Package size={14} className="text-orange-400" />} iconBg="bg-orange-500/10" />
        </div>

        {/* Revenue + Orders chart */}
        <div className="bg-surface border border-white/[0.07] rounded-xl p-5 mb-4">
          <div className="flex items-center justify-between mb-5">
            <div>
              <p className="text-sm font-semibold text-text-primary">Chiffre d'affaires & Commandes</p>
              <p className="text-xs text-text-muted mt-0.5">Évolution sur 30 jours</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <AreaChart data={data30} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="revGrad2" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#E8341C" stopOpacity={0.18} />
                  <stop offset="95%" stopColor="#E8341C" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="ordGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.12} />
                  <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="rgba(255,255,255,0.04)" strokeDasharray="4 4" />
              <XAxis dataKey="date" tick={{ fill: '#71717A', fontSize: 10 }} axisLine={false} tickLine={false} interval={4} />
              <YAxis yAxisId="left" tick={{ fill: '#71717A', fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={v => `${v}€`} />
              <YAxis yAxisId="right" orientation="right" tick={{ fill: '#71717A', fontSize: 10 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Area yAxisId="left" type="monotone" dataKey="revenue" name="CA" stroke="#E8341C" strokeWidth={2} fill="url(#revGrad2)" dot={false} />
              <Area yAxisId="right" type="monotone" dataKey="orders" name="Commandes" stroke="#3B82F6" strokeWidth={1.5} fill="url(#ordGrad)" dot={false} strokeDasharray="4 2" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* 2-col row */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 mb-4">
          {/* Top products bar */}
          <div className="bg-surface border border-white/[0.07] rounded-xl p-5">
            <p className="text-sm font-semibold text-text-primary mb-1">Top 5 produits</p>
            <p className="text-xs text-text-muted mb-5">Par nombre de commandes</p>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={topProducts} layout="vertical" margin={{ left: 0, right: 20 }}>
                <XAxis type="number" tick={{ fill: '#71717A', fontSize: 10 }} axisLine={false} tickLine={false} />
                <YAxis type="category" dataKey="name" tick={{ fill: '#A1A1AA', fontSize: 11 }} width={130} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="totalOrders" name="Commandes" radius={[0, 4, 4, 0]}>
                  {topProducts.map((_, i) => (
                    <Cell key={i} fill={i === 0 ? '#E8341C' : i === 1 ? '#FF7A35' : '#3F3F5A'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Order status donut */}
          <div className="bg-surface border border-white/[0.07] rounded-xl p-5">
            <p className="text-sm font-semibold text-text-primary mb-1">Répartition des commandes</p>
            <p className="text-xs text-text-muted mb-3">Statuts du jour</p>
            <div className="flex items-center justify-between gap-4">
              <ResponsiveContainer width={160} height={160}>
                <PieChart>
                  <Pie data={ordersByStatus} cx="50%" cy="50%" innerRadius={48} outerRadius={70} dataKey="count" strokeWidth={0}>
                    {ordersByStatus.map((_, i) => <Cell key={i} fill={PIE_COLORS[i]} />)}
                  </Pie>
                  <Tooltip formatter={(v: number, _n: string, e: any) => [`${v}`, e.payload.status]} />
                </PieChart>
              </ResponsiveContainer>
              <div className="flex-1 space-y-2">
                {ordersByStatus.map((s, i) => (
                  <div key={s.status} className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full" style={{ background: PIE_COLORS[i] }} />
                      <span className="text-text-muted truncate">{s.status}</span>
                    </div>
                    <span className="font-semibold text-text-secondary ml-2">{s.count}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Top categories */}
        <div className="bg-surface border border-white/[0.07] rounded-xl p-5">
          <p className="text-sm font-semibold text-text-primary mb-1">Performance par catégorie</p>
          <p className="text-xs text-text-muted mb-5">Répartition des ventes</p>
          <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
            {topCategories.map((cat, i) => (
              <div key={cat.id} className="bg-bg rounded-xl p-4">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-2xl">{cat.emoji}</span>
                  <span className="text-xs font-bold text-text-muted">#{i + 1}</span>
                </div>
                <p className="text-sm font-semibold text-text-primary">{cat.name}</p>
                <p className="text-xs text-text-muted mt-0.5">{cat.totalOrders} commandes</p>
                <div className="mt-3">
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-text-muted">Part de marché</span>
                    <span className="font-bold text-text-primary">{cat.percentage}%</span>
                  </div>
                  <div className="h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{ width: `${cat.percentage}%`, background: PIE_COLORS[i] }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
