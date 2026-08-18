'use client';

import { useState } from 'react';
import { Search, TrendingUp, Users, ShoppingCart, Calendar } from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { PageHeader } from '@/components/layout/PageHeader';
import { Modal } from '@/components/ui/Modal';
import { StatusBadge } from '@/components/ui/Badge';
import { Table, Th, Td, Tr } from '@/components/ui/Table';
import { EmptyState } from '@/components/ui/EmptyState';
import { MOCK_CUSTOMERS, MOCK_ORDERS } from '@/lib/mock-data';
import { formatDate, formatRelativeTime, formatCurrency } from '@/lib/utils';
import type { User, Order } from '@/types';

function CustomerModal({ customer, onClose }: { customer: User; onClose: () => void }) {
  const orders = MOCK_ORDERS.filter(o => o.userId === customer.id);
  const totalSpent = orders.filter(o => o.status === 'DELIVERED').reduce((s, o) => s + o.total, 0);

  return (
    <Modal
      open
      onClose={onClose}
      title={customer.fullName}
      description={customer.email}
      size="lg"
      footer={<></>}
    >
      <div className="space-y-5">
        {/* Stats row */}
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-bg rounded-xl p-3.5">
            <p className="text-xs text-text-muted">Commandes</p>
            <p className="text-xl font-bold text-text-primary mt-1">{customer._count?.orders}</p>
          </div>
          <div className="bg-bg rounded-xl p-3.5">
            <p className="text-xs text-text-muted">Total dépensé</p>
            <p className="text-xl font-bold text-text-primary mt-1">{formatCurrency(totalSpent)}</p>
          </div>
          <div className="bg-bg rounded-xl p-3.5">
            <p className="text-xs text-text-muted">Panier moyen</p>
            <p className="text-xl font-bold text-text-primary mt-1">
              {orders.length > 0 ? formatCurrency(totalSpent / orders.length) : '—'}
            </p>
          </div>
        </div>

        {/* Contact */}
        <div>
          <p className="text-xs font-medium text-text-muted uppercase tracking-wide mb-2">Coordonnées</p>
          <div className="bg-bg rounded-lg p-3 space-y-1.5">
            {customer.email && <div className="flex justify-between text-sm"><span className="text-text-muted">Email</span><span className="text-text-primary">{customer.email}</span></div>}
            {customer.phone && <div className="flex justify-between text-sm"><span className="text-text-muted">Téléphone</span><span className="text-text-primary">{customer.phone}</span></div>}
            <div className="flex justify-between text-sm"><span className="text-text-muted">Client depuis</span><span className="text-text-primary">{formatDate(customer.createdAt)}</span></div>
          </div>
        </div>

        {/* Order history */}
        <div>
          <p className="text-xs font-medium text-text-muted uppercase tracking-wide mb-2">Historique des commandes</p>
          {orders.length === 0 ? (
            <p className="text-sm text-text-muted text-center py-4">Aucune commande récente.</p>
          ) : (
            <div className="space-y-1.5">
              {orders.slice(0, 5).map(o => (
                <div key={o.id} className="flex items-center justify-between bg-bg rounded-lg px-3 py-2.5">
                  <div>
                    <p className="text-xs font-mono font-medium text-text-primary">{o.orderNumber}</p>
                    <p className="text-xs text-text-muted">{formatRelativeTime(o.createdAt)}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <StatusBadge status={o.status} />
                    <span className="text-sm font-semibold text-text-primary">{formatCurrency(o.total)}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </Modal>
  );
}

export default function CustomersPage() {
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<User | null>(null);

  const filtered = MOCK_CUSTOMERS.filter(c =>
    !search || c.fullName.toLowerCase().includes(search.toLowerCase()) || c.email.toLowerCase().includes(search.toLowerCase())
  );

  const totalOrders = MOCK_CUSTOMERS.reduce((s, c) => s + (c._count?.orders ?? 0), 0);
  const avgOrders = Math.round(totalOrders / MOCK_CUSTOMERS.length);

  return (
    <div className="flex flex-col min-h-0">
      <Header title="Clients" subtitle={`${MOCK_CUSTOMERS.length} clients enregistrés`} />

      <main className="flex-1 overflow-y-auto p-6">
        <PageHeader
          title="Base clients"
          description="Consultez vos clients, leur historique de commandes et leurs dépenses."
        />

        {/* Stats */}
        <div className="grid grid-cols-4 gap-4 mb-6">
          {[
            { label: 'Total clients', value: MOCK_CUSTOMERS.length, icon: <Users size={15} className="text-blue-400" />, bg: 'bg-blue-500/10' },
            { label: 'Commandes totales', value: totalOrders, icon: <ShoppingCart size={15} className="text-green-400" />, bg: 'bg-green-500/10' },
            { label: 'Moy. commandes/client', value: avgOrders, icon: <TrendingUp size={15} className="text-purple-400" />, bg: 'bg-purple-500/10' },
            { label: 'Nouveaux ce mois', value: 23, icon: <Calendar size={15} className="text-orange-400" />, bg: 'bg-orange-500/10' },
          ].map(s => (
            <div key={s.label} className="bg-surface border border-white/[0.07] rounded-xl p-4">
              <div className="flex items-start justify-between mb-3">
                <p className="text-xs text-text-muted">{s.label}</p>
                <div className={`w-7 h-7 rounded-lg flex items-center justify-center ${s.bg}`}>{s.icon}</div>
              </div>
              <p className="text-2xl font-bold text-text-primary">{s.value}</p>
            </div>
          ))}
        </div>

        {/* Search */}
        <div className="relative mb-5 max-w-sm">
          <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
          <input
            placeholder="Rechercher un client..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="h-8 pl-8 pr-3 w-full text-xs bg-surface border border-white/[0.09] rounded-lg text-text-primary placeholder:text-text-muted focus:outline-none focus:border-brand/40"
          />
        </div>

        {/* Table */}
        <div className="bg-surface border border-white/[0.07] rounded-xl overflow-hidden">
          <Table>
            <thead>
              <Tr>
                <Th>Client</Th>
                <Th>Téléphone</Th>
                <Th align="right">Commandes</Th>
                <Th>Inscrit le</Th>
                <Th>Dernière activité</Th>
              </Tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr><td colSpan={5}><EmptyState icon="👤" title="Aucun client trouvé" /></td></tr>
              ) : (
                filtered.map(customer => (
                  <Tr key={customer.id} onClick={() => setSelected(customer)}>
                    <Td>
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-brand/20 to-brand-orange/20 flex items-center justify-center text-brand font-bold text-sm shrink-0">
                          {customer.fullName.charAt(0)}
                        </div>
                        <div>
                          <p className="text-sm font-medium text-text-primary">{customer.fullName}</p>
                          <p className="text-xs text-text-muted">{customer.email}</p>
                        </div>
                      </div>
                    </Td>
                    <Td muted>{customer.phone ?? '—'}</Td>
                    <Td align="right">
                      <span className="text-sm font-semibold text-text-primary">{customer._count?.orders ?? 0}</span>
                    </Td>
                    <Td muted>{formatDate(customer.createdAt)}</Td>
                    <Td muted>{formatRelativeTime(customer.updatedAt)}</Td>
                  </Tr>
                ))
              )}
            </tbody>
          </Table>
        </div>
      </main>

      {selected && <CustomerModal customer={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}
