'use client';

import { useState } from 'react';
import { Plus, Truck, Star, MapPin, Phone, CheckCircle, XCircle } from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { PageHeader } from '@/components/layout/PageHeader';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Modal } from '@/components/ui/Modal';
import { Select } from '@/components/ui/Select';
import { Badge } from '@/components/ui/Badge';
import { Table, Th, Td, Tr } from '@/components/ui/Table';
import { EmptyState } from '@/components/ui/EmptyState';
import { MOCK_DRIVERS, MOCK_ORDERS } from '@/lib/mock-data';
import { formatDate, cn } from '@/lib/utils';
import type { Driver } from '@/types';

const VEHICLE_LABELS: Record<string, string> = { BIKE: '🚲 Vélo', SCOOTER: '🛵 Scooter', CAR: '🚗 Voiture' };

function DriverCard({ driver }: { driver: Driver }) {
  const activeOrder = MOCK_ORDERS.find(o => o.id === driver.currentOrderId);

  return (
    <div className="bg-surface border border-white/[0.07] rounded-xl p-4">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brand/30 to-brand-orange/30 flex items-center justify-center text-brand font-bold">
              {driver.fullName.charAt(0)}
            </div>
            <div className={cn(
              'absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-surface',
              driver.isOnline ? 'bg-green-400' : 'bg-text-subtle'
            )} />
          </div>
          <div>
            <p className="text-sm font-semibold text-text-primary">{driver.fullName}</p>
            <p className="text-xs text-text-muted">{VEHICLE_LABELS[driver.vehicleType]}</p>
          </div>
        </div>
        <div className="flex flex-col items-end gap-1">
          <Badge variant={driver.isOnline ? 'success' : 'muted'} dot>
            {driver.isOnline ? 'En ligne' : 'Hors ligne'}
          </Badge>
          {!driver.isVerified && <Badge variant="warning">Non vérifié</Badge>}
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-2 mb-4">
        <div className="bg-bg rounded-lg p-2.5 text-center">
          <p className="text-xs text-text-muted">Note</p>
          <p className="text-sm font-bold text-text-primary flex items-center justify-center gap-1">
            <Star size={11} className="text-yellow-400 fill-yellow-400" /> {driver.rating}
          </p>
        </div>
        <div className="bg-bg rounded-lg p-2.5 text-center">
          <p className="text-xs text-text-muted">Livraisons</p>
          <p className="text-sm font-bold text-text-primary">{driver.totalDeliveries}</p>
        </div>
        <div className="bg-bg rounded-lg p-2.5 text-center">
          <p className="text-xs text-text-muted">Plaque</p>
          <p className="text-xs font-mono font-bold text-text-primary">{driver.vehiclePlate}</p>
        </div>
      </div>

      {/* Active order */}
      {activeOrder ? (
        <div className="bg-brand/[0.08] border border-brand/20 rounded-lg px-3 py-2 flex items-center justify-between">
          <div>
            <p className="text-xs text-brand font-medium">Livraison en cours</p>
            <p className="text-xs text-text-muted">{activeOrder.orderNumber}</p>
          </div>
          <Button variant="ghost" size="xs">Suivre</Button>
        </div>
      ) : driver.isOnline ? (
        <div className="bg-green-500/[0.07] border border-green-500/15 rounded-lg px-3 py-2">
          <p className="text-xs text-green-400">Disponible pour livraison</p>
        </div>
      ) : (
        <div className="bg-white/[0.03] rounded-lg px-3 py-2">
          <p className="text-xs text-text-subtle">Déconnecté</p>
        </div>
      )}

      {/* Contact */}
      <div className="flex gap-2 mt-3">
        <a href={`tel:${driver.phone}`} className="flex-1">
          <Button variant="ghost" size="xs" fullWidth leftIcon={<Phone size={11} />}>
            Appeler
          </Button>
        </a>
        {driver.isVerified ? (
          <Badge variant="success"><CheckCircle size={11} /> Vérifié</Badge>
        ) : (
          <Button variant="secondary" size="xs" leftIcon={<CheckCircle size={11} />}>Vérifier</Button>
        )}
      </div>
    </div>
  );
}

function AddDriverModal({ onClose, onSave }: {
  onClose: () => void;
  onSave: (d: Partial<Driver>) => void;
}) {
  const [form, setForm] = useState({ fullName: '', email: '', phone: '', vehicleType: 'SCOOTER', vehiclePlate: '' });
  const [loading, setLoading] = useState(false);
  const set = (k: string, v: string) => setForm(p => ({ ...p, [k]: v }));

  const handleSave = async () => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 500));
    onSave({ ...form, isOnline: false, isVerified: false, rating: 0, totalDeliveries: 0, joinedAt: new Date().toISOString() });
    setLoading(false);
    onClose();
  };

  return (
    <Modal
      open
      onClose={onClose}
      title="Ajouter un livreur"
      footer={
        <>
          <Button variant="ghost" size="sm" onClick={onClose}>Annuler</Button>
          <Button variant="primary" size="sm" loading={loading} onClick={handleSave}>Ajouter</Button>
        </>
      }
    >
      <div className="space-y-4">
        <Input label="Nom complet" placeholder="Karim Benzali" value={form.fullName} onChange={e => set('fullName', e.target.value)} />
        <Input label="Email" type="email" placeholder="karim@bbfood.fr" value={form.email} onChange={e => set('email', e.target.value)} />
        <Input label="Téléphone" type="tel" placeholder="+33 6 12 34 56 78" value={form.phone} onChange={e => set('phone', e.target.value)} />
        <div className="grid grid-cols-2 gap-3">
          <Select
            label="Véhicule"
            options={[{ label: '🚲 Vélo', value: 'BIKE' }, { label: '🛵 Scooter', value: 'SCOOTER' }, { label: '🚗 Voiture', value: 'CAR' }]}
            value={form.vehicleType}
            onChange={e => set('vehicleType', e.target.value)}
          />
          <Input label="Immatriculation" placeholder="AB-123-CD" value={form.vehiclePlate} onChange={e => set('vehiclePlate', e.target.value)} />
        </div>
      </div>
    </Modal>
  );
}

export default function DriversPage() {
  const [drivers, setDrivers] = useState<Driver[]>(MOCK_DRIVERS);
  const [adding, setAdding] = useState(false);
  const [view, setView] = useState<'grid' | 'table'>('grid');

  const online = drivers.filter(d => d.isOnline);
  const offline = drivers.filter(d => !d.isOnline);

  const handleAdd = (data: Partial<Driver>) => {
    setDrivers(prev => [...prev, { id: `drv-${Date.now()}`, ...data } as Driver]);
  };

  return (
    <div className="flex flex-col min-h-0">
      <Header title="Livreurs" subtitle={`${online.length} en ligne · ${offline.length} hors ligne`} />

      <main className="flex-1 overflow-y-auto p-6">
        <PageHeader
          title="Gestion des livreurs"
          description="Suivez la disponibilité et les performances de votre équipe de livraison."
          actions={
            <Button variant="primary" size="sm" leftIcon={<Plus size={14} />} onClick={() => setAdding(true)}>
              Ajouter un livreur
            </Button>
          }
        />

        {/* Summary */}
        <div className="grid grid-cols-4 gap-4 mb-6">
          {[
            { label: 'En ligne', value: online.length, color: 'text-green-400', bg: 'bg-green-500/10' },
            { label: 'Hors ligne', value: offline.length, color: 'text-text-muted', bg: 'bg-white/[0.05]' },
            { label: 'En livraison', value: drivers.filter(d => d.currentOrderId).length, color: 'text-blue-400', bg: 'bg-blue-500/10' },
            { label: 'Non vérifiés', value: drivers.filter(d => !d.isVerified).length, color: 'text-yellow-400', bg: 'bg-yellow-500/10' },
          ].map(s => (
            <div key={s.label} className={cn('rounded-xl p-4 border border-white/[0.07]', s.bg)}>
              <p className="text-xs text-text-muted">{s.label}</p>
              <p className={cn('text-2xl font-bold mt-1', s.color)}>{s.value}</p>
            </div>
          ))}
        </div>

        {drivers.length === 0 ? (
          <EmptyState icon="🛵" title="Aucun livreur" description="Ajoutez votre premier livreur pour commencer les livraisons." />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-4">
            {drivers.map(driver => (
              <DriverCard key={driver.id} driver={driver} />
            ))}
          </div>
        )}
      </main>

      {adding && <AddDriverModal onClose={() => setAdding(false)} onSave={handleAdd} />}
    </div>
  );
}
