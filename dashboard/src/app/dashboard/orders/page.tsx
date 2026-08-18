'use client';

import { useState } from 'react';
import { Search, Filter, RefreshCw, ChevronDown } from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { PageHeader } from '@/components/layout/PageHeader';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { Select } from '@/components/ui/Select';
import { StatusBadge } from '@/components/ui/Badge';
import { Table, Th, Td, Tr } from '@/components/ui/Table';
import { EmptyState } from '@/components/ui/EmptyState';
import { MOCK_ORDERS, MOCK_DRIVERS } from '@/lib/mock-data';
import { formatCurrency, formatRelativeTime, ORDER_STATUS_CONFIG, ORDER_NEXT_STATUS } from '@/lib/utils';
import type { Order, OrderStatus } from '@/types';

const STATUS_FILTERS: { label: string; value: string }[] = [
  { label: 'Toutes', value: 'all' },
  { label: 'En attente', value: 'PENDING' },
  { label: 'Confirmées', value: 'CONFIRMED' },
  { label: 'En préparation', value: 'PREPARING' },
  { label: 'Prêtes', value: 'READY' },
  { label: 'En livraison', value: 'OUT_FOR_DELIVERY' },
  { label: 'Livrées', value: 'DELIVERED' },
  { label: 'Annulées', value: 'CANCELLED' },
];

function OrderRow({ order, onView }: { order: Order; onView: (o: Order) => void }) {
  return (
    <Tr onClick={() => onView(order)}>
      <Td>
        <span className="font-mono text-xs font-medium text-text-primary">{order.orderNumber}</span>
      </Td>
      <Td>
        <div>
          <p className="font-medium text-text-primary text-sm">{order.user?.fullName}</p>
          <p className="text-xs text-text-muted">{order.user?.email}</p>
        </div>
      </Td>
      <Td>
        <StatusBadge status={order.status} />
      </Td>
      <Td muted>
        {order.type === 'DELIVERY' ? '🚚 Livraison' : order.type === 'TAKEAWAY' ? '🥡 À emporter' : '🍽 Sur place'}
      </Td>
      <Td>
        <span className="text-sm font-semibold text-text-primary">{formatCurrency(order.total)}</span>
      </Td>
      <Td muted>{order.items.length} article{order.items.length > 1 ? 's' : ''}</Td>
      <Td muted>{formatRelativeTime(order.createdAt)}</Td>
      <Td>
        {order.driver ? (
          <span className="text-xs text-text-secondary">{order.driver.fullName}</span>
        ) : order.status === 'READY' || order.status === 'OUT_FOR_DELIVERY' ? (
          <span className="text-xs text-yellow-400">Non assigné</span>
        ) : (
          <span className="text-xs text-text-subtle">—</span>
        )}
      </Td>
    </Tr>
  );
}

function OrderDetailModal({ order, onClose }: { order: Order; onClose: () => void }) {
  const [status, setStatus] = useState<OrderStatus>(order.status);
  const [driverId, setDriverId] = useState(order.driverId ?? '');
  const [updating, setUpdating] = useState(false);

  const nextStatus = ORDER_NEXT_STATUS[status];
  const cfg = ORDER_STATUS_CONFIG[status];

  const handleAdvance = async () => {
    if (!nextStatus) return;
    setUpdating(true);
    await new Promise(r => setTimeout(r, 600)); // TODO: call PATCH /orders/:id/status
    setStatus(nextStatus);
    setUpdating(false);
  };

  const handleAssignDriver = async () => {
    if (!driverId) return;
    setUpdating(true);
    await new Promise(r => setTimeout(r, 400));
    setUpdating(false);
  };

  return (
    <Modal
      open
      onClose={onClose}
      title={`Commande ${order.orderNumber}`}
      size="lg"
      footer={
        <>
          <Button variant="ghost" size="sm" onClick={onClose}>Fermer</Button>
          {nextStatus && (
            <Button variant="primary" size="sm" loading={updating} onClick={handleAdvance}>
              → {ORDER_STATUS_CONFIG[nextStatus].label}
            </Button>
          )}
        </>
      }
    >
      <div className="space-y-5">
        {/* Status */}
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-text-muted mb-1">Statut actuel</p>
            <StatusBadge status={status} />
          </div>
          <div className="text-right">
            <p className="text-xs text-text-muted mb-1">Type</p>
            <p className="text-sm text-text-primary">
              {order.type === 'DELIVERY' ? '🚚 Livraison' : order.type === 'TAKEAWAY' ? '🥡 À emporter' : '🍽 Sur place'}
            </p>
          </div>
        </div>

        {/* Customer */}
        <div className="bg-bg rounded-lg p-3.5">
          <p className="text-xs font-medium text-text-muted mb-2 uppercase tracking-wide">Client</p>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-brand/20 flex items-center justify-center text-brand font-bold text-sm">
              {order.user?.fullName?.charAt(0)}
            </div>
            <div>
              <p className="text-sm font-medium text-text-primary">{order.user?.fullName}</p>
              <p className="text-xs text-text-muted">{order.user?.email} · {order.user?.phone}</p>
            </div>
          </div>
          {order.deliveryAddress && (
            <p className="text-xs text-text-muted mt-2 pl-11">
              📍 {order.deliveryAddress.street}, {order.deliveryAddress.city} {order.deliveryAddress.postalCode}
            </p>
          )}
        </div>

        {/* Items */}
        <div>
          <p className="text-xs font-medium text-text-muted mb-2 uppercase tracking-wide">Articles</p>
          <div className="space-y-1.5">
            {order.items.map(item => (
              <div key={item.id} className="flex items-center justify-between py-1.5 border-b border-white/[0.05] last:border-0">
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded bg-white/[0.06] flex items-center justify-center text-xs font-bold text-text-muted">{item.quantity}</span>
                  <span className="text-sm text-text-primary">{item.name}</span>
                </div>
                <span className="text-sm font-medium text-text-secondary">{formatCurrency(item.totalPrice)}</span>
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-3 pt-3 border-t border-white/[0.07]">
            <span className="text-sm text-text-muted">Livraison</span>
            <span className="text-sm text-text-secondary">{formatCurrency(order.deliveryFee)}</span>
          </div>
          <div className="flex justify-between mt-1.5">
            <span className="text-sm font-semibold text-text-primary">Total</span>
            <span className="text-sm font-bold text-text-primary">{formatCurrency(order.total)}</span>
          </div>
        </div>

        {/* Assign driver */}
        {(order.type === 'DELIVERY') && (
          <div>
            <p className="text-xs font-medium text-text-muted mb-2 uppercase tracking-wide">Assignation livreur</p>
            <div className="flex gap-2">
              <Select
                options={MOCK_DRIVERS.filter(d => d.isOnline).map(d => ({ label: `${d.fullName} (${d.vehicleType})`, value: d.id }))}
                placeholder="Choisir un livreur..."
                value={driverId}
                onChange={e => setDriverId(e.target.value)}
                className="flex-1"
              />
              <Button variant="secondary" size="md" loading={updating} onClick={handleAssignDriver}>
                Assigner
              </Button>
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
}

export default function OrdersPage() {
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const filtered = MOCK_ORDERS.filter(o => {
    if (filter !== 'all' && o.status !== filter) return false;
    if (search) {
      const q = search.toLowerCase();
      return o.orderNumber.toLowerCase().includes(q) || o.user?.fullName?.toLowerCase().includes(q);
    }
    return true;
  });

  return (
    <div className="flex flex-col min-h-0">
      <Header title="Commandes" subtitle={`${MOCK_ORDERS.length} commandes aujourd'hui`} />

      <main className="flex-1 overflow-y-auto p-6">
        <PageHeader
          title="Gestion des commandes"
          description="Suivez et gérez toutes les commandes en temps réel."
          actions={
            <Button variant="secondary" size="sm" leftIcon={<RefreshCw size={13} />}>
              Actualiser
            </Button>
          }
        />

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-2 mb-5">
          {STATUS_FILTERS.map(f => (
            <button
              key={f.value}
              onClick={() => setFilter(f.value)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                filter === f.value
                  ? 'bg-brand/15 text-brand border border-brand/25'
                  : 'bg-white/[0.05] text-text-muted border border-white/[0.07] hover:border-white/[0.12]'
              }`}
            >
              {f.label}
              {f.value !== 'all' && (
                <span className="ml-1.5 text-text-subtle">
                  {MOCK_ORDERS.filter(o => o.status === f.value).length}
                </span>
              )}
            </button>
          ))}

          <div className="ml-auto relative">
            <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
            <input
              placeholder="N° commande, client..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="h-8 pl-8 pr-3 text-xs bg-surface border border-white/[0.09] rounded-lg text-text-primary placeholder:text-text-muted focus:outline-none focus:border-brand/40 w-52"
            />
          </div>
        </div>

        {/* Table */}
        <div className="bg-surface border border-white/[0.07] rounded-xl overflow-hidden">
          <Table>
            <thead>
              <Tr>
                <Th>N° Commande</Th>
                <Th>Client</Th>
                <Th>Statut</Th>
                <Th>Type</Th>
                <Th align="right">Total</Th>
                <Th>Articles</Th>
                <Th>Reçue</Th>
                <Th>Livreur</Th>
              </Tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={8}>
                    <EmptyState icon="🔍" title="Aucune commande" description="Aucune commande ne correspond à vos filtres." />
                  </td>
                </tr>
              ) : (
                filtered.map(order => (
                  <OrderRow key={order.id} order={order} onView={setSelectedOrder} />
                ))
              )}
            </tbody>
          </Table>
        </div>
      </main>

      {selectedOrder && (
        <OrderDetailModal order={selectedOrder} onClose={() => setSelectedOrder(null)} />
      )}
    </div>
  );
}
