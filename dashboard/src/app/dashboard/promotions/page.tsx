'use client';

import { useState } from 'react';
import { Plus, Pencil, Trash2, Percent, Tag, Clock, Users } from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { PageHeader } from '@/components/layout/PageHeader';
import { Button } from '@/components/ui/Button';
import { Input, Textarea } from '@/components/ui/Input';
import { Modal } from '@/components/ui/Modal';
import { Select } from '@/components/ui/Select';
import { Toggle } from '@/components/ui/Toggle';
import { Badge } from '@/components/ui/Badge';
import { EmptyState } from '@/components/ui/EmptyState';
import { MOCK_PROMOTIONS } from '@/lib/mock-data';
import { formatDate, formatCurrency } from '@/lib/utils';
import type { Promotion } from '@/types';

function PromotionCard({ promo, onEdit, onDelete, onToggle }: {
  promo: Promotion;
  onEdit: (p: Promotion) => void;
  onDelete: (id: string) => void;
  onToggle: (id: string, active: boolean) => void;
}) {
  const isExpired = new Date(promo.endsAt) < new Date();
  const usagePercent = promo.maxUses ? Math.round((promo.usedCount / promo.maxUses) * 100) : 0;

  return (
    <div className={`bg-surface border rounded-xl p-5 space-y-4 transition-colors ${promo.isActive && !isExpired ? 'border-white/[0.09]' : 'border-white/[0.04] opacity-60'}`}>
      {/* Header row */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${promo.discountType === 'PERCENTAGE' ? 'bg-purple-500/10' : 'bg-green-500/10'}`}>
            {promo.discountType === 'PERCENTAGE'
              ? <Percent size={18} className="text-purple-400" />
              : <Tag size={18} className="text-green-400" />
            }
          </div>
          <div>
            <p className="text-sm font-semibold text-text-primary">{promo.title}</p>
            <p className="text-xs text-text-muted mt-0.5">
              {promo.discountType === 'PERCENTAGE'
                ? `-${promo.discountValue}% de réduction`
                : `-${formatCurrency(promo.discountValue)} de réduction`
              }
              {promo.minOrderAmount ? ` · min. ${formatCurrency(promo.minOrderAmount)}` : ''}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {isExpired ? (
            <Badge variant="muted">Expirée</Badge>
          ) : promo.isActive ? (
            <Badge variant="success" dot>Active</Badge>
          ) : (
            <Badge variant="muted">Inactive</Badge>
          )}
        </div>
      </div>

      {/* Code */}
      {promo.code && (
        <div className="flex items-center gap-2">
          <span className="font-mono text-xs font-bold px-2.5 py-1 bg-white/[0.07] rounded-md text-text-primary tracking-widest border border-white/[0.10]">
            {promo.code}
          </span>
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        <div className="bg-bg rounded-lg px-3 py-2.5">
          <p className="text-xs text-text-muted">Utilisations</p>
          <p className="text-sm font-bold text-text-primary mt-0.5">
            {promo.usedCount}{promo.maxUses ? `/${promo.maxUses}` : ''}
          </p>
        </div>
        <div className="bg-bg rounded-lg px-3 py-2.5">
          <p className="text-xs text-text-muted">Début</p>
          <p className="text-sm font-bold text-text-primary mt-0.5">{formatDate(promo.startsAt, { day: '2-digit', month: 'short' })}</p>
        </div>
        <div className="bg-bg rounded-lg px-3 py-2.5">
          <p className="text-xs text-text-muted">Fin</p>
          <p className={`text-sm font-bold mt-0.5 ${isExpired ? 'text-red-400' : 'text-text-primary'}`}>{formatDate(promo.endsAt, { day: '2-digit', month: 'short' })}</p>
        </div>
      </div>

      {/* Progress */}
      {promo.maxUses && (
        <div>
          <div className="h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-brand to-brand-orange rounded-full transition-all"
              style={{ width: `${Math.min(usagePercent, 100)}%` }}
            />
          </div>
          <p className="text-xs text-text-muted mt-1">{usagePercent}% du quota utilisé</p>
        </div>
      )}

      {/* Actions */}
      <div className="flex items-center justify-between pt-1 border-t border-white/[0.06]">
        <Toggle
          checked={promo.isActive && !isExpired}
          onChange={v => onToggle(promo.id, v)}
          label="Activée"
          disabled={isExpired}
          size="sm"
        />
        <div className="flex gap-1">
          <Button variant="ghost" size="xs" onClick={() => onEdit(promo)}><Pencil size={12} /></Button>
          <Button variant="danger" size="xs" onClick={() => onDelete(promo.id)}><Trash2 size={12} /></Button>
        </div>
      </div>
    </div>
  );
}

function PromotionModal({ promo, onClose, onSave }: {
  promo: Promotion | null;
  onClose: () => void;
  onSave: (data: Partial<Promotion>) => void;
}) {
  const [form, setForm] = useState({
    title: promo?.title ?? '',
    description: promo?.description ?? '',
    discountType: promo?.discountType ?? 'PERCENTAGE',
    discountValue: promo?.discountValue?.toString() ?? '',
    code: promo?.code ?? '',
    minOrderAmount: promo?.minOrderAmount?.toString() ?? '',
    maxUses: promo?.maxUses?.toString() ?? '',
    startsAt: promo?.startsAt?.split('T')[0] ?? new Date().toISOString().split('T')[0],
    endsAt: promo?.endsAt?.split('T')[0] ?? '',
    isActive: promo?.isActive ?? true,
  });
  const [loading, setLoading] = useState(false);
  const set = (k: string, v: string | boolean) => setForm(p => ({ ...p, [k]: v }));

  const handleSave = async () => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 500));
    onSave({ ...form, discountValue: parseFloat(form.discountValue), minOrderAmount: form.minOrderAmount ? parseFloat(form.minOrderAmount) : undefined, maxUses: form.maxUses ? parseInt(form.maxUses) : undefined });
    setLoading(false);
    onClose();
  };

  return (
    <Modal
      open
      onClose={onClose}
      title={promo ? 'Modifier la promotion' : 'Nouvelle promotion'}
      size="lg"
      footer={
        <>
          <Button variant="ghost" size="sm" onClick={onClose}>Annuler</Button>
          <Button variant="primary" size="sm" loading={loading} onClick={handleSave}>{promo ? 'Enregistrer' : 'Créer'}</Button>
        </>
      }
    >
      <div className="space-y-4">
        <Input label="Titre de la promotion" placeholder="Happy Hour, Livraison gratuite..." value={form.title} onChange={e => set('title', e.target.value)} />
        <Textarea label="Description (optionnel)" value={form.description} onChange={e => set('description', e.target.value)} rows={2} />
        <div className="grid grid-cols-2 gap-3">
          <Select
            label="Type de réduction"
            options={[{ label: 'Pourcentage (%)', value: 'PERCENTAGE' }, { label: 'Montant fixe (€)', value: 'FIXED' }]}
            value={form.discountType}
            onChange={e => set('discountType', e.target.value)}
          />
          <Input label={`Valeur (${form.discountType === 'PERCENTAGE' ? '%' : '€'})`} type="number" step="0.5" placeholder={form.discountType === 'PERCENTAGE' ? '20' : '3.50'} value={form.discountValue} onChange={e => set('discountValue', e.target.value)} />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Input label="Code promo (optionnel)" placeholder="HAPPY20" value={form.code} onChange={e => set('code', e.target.value.toUpperCase())} className="font-mono tracking-widest" />
          <Input label="Commande minimum (€)" type="number" placeholder="15.00" value={form.minOrderAmount} onChange={e => set('minOrderAmount', e.target.value)} />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Input label="Date de début" type="date" value={form.startsAt} onChange={e => set('startsAt', e.target.value)} />
          <Input label="Date de fin" type="date" value={form.endsAt} onChange={e => set('endsAt', e.target.value)} />
        </div>
        <Input label="Nb. max d'utilisations (optionnel)" type="number" placeholder="500" value={form.maxUses} onChange={e => set('maxUses', e.target.value)} />
      </div>
    </Modal>
  );
}

export default function PromotionsPage() {
  const [promos, setPromos] = useState<Promotion[]>(MOCK_PROMOTIONS);
  const [editing, setEditing] = useState<Promotion | null | 'new'>(null);

  const handleSave = (data: Partial<Promotion>) => {
    if (editing === 'new') {
      setPromos(prev => [...prev, { id: `promo-${Date.now()}`, restaurantId: 'rest-1', usedCount: 0, createdAt: new Date().toISOString(), ...data } as Promotion]);
    } else if (editing) {
      setPromos(prev => prev.map(p => p.id === editing.id ? { ...p, ...data } : p));
    }
  };

  const handleToggle = (id: string, active: boolean) => {
    setPromos(prev => prev.map(p => p.id === id ? { ...p, isActive: active } : p));
  };

  const handleDelete = (id: string) => {
    setPromos(prev => prev.filter(p => p.id !== id));
  };

  const active = promos.filter(p => p.isActive && new Date(p.endsAt) >= new Date());

  return (
    <div className="flex flex-col min-h-0">
      <Header title="Promotions" subtitle={`${active.length} promotion${active.length > 1 ? 's' : ''} active${active.length > 1 ? 's' : ''}`} />

      <main className="flex-1 overflow-y-auto p-6">
        <PageHeader
          title="Promotions & Codes promo"
          description="Créez des réductions pour attirer et fidéliser vos clients."
          actions={
            <Button variant="primary" size="sm" leftIcon={<Plus size={14} />} onClick={() => setEditing('new')}>
              Nouvelle promotion
            </Button>
          }
        />

        {promos.length === 0 ? (
          <EmptyState
            icon="🏷️"
            title="Aucune promotion"
            description="Créez votre première promotion pour booster vos ventes."
            action={<Button variant="primary" size="sm" leftIcon={<Plus size={14} />} onClick={() => setEditing('new')}>Créer une promotion</Button>}
          />
        ) : (
          <div className="grid grid-cols-1 xl:grid-cols-2 2xl:grid-cols-3 gap-4">
            {promos.map(promo => (
              <PromotionCard
                key={promo.id}
                promo={promo}
                onEdit={setEditing}
                onDelete={handleDelete}
                onToggle={handleToggle}
              />
            ))}
          </div>
        )}
      </main>

      {editing !== null && (
        <PromotionModal
          promo={editing === 'new' ? null : editing}
          onClose={() => setEditing(null)}
          onSave={handleSave}
        />
      )}
    </div>
  );
}
