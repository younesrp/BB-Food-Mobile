'use client';

import { useState } from 'react';
import { Plus, Pencil, Trash2, ChevronDown, ChevronRight } from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { PageHeader } from '@/components/layout/PageHeader';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Modal } from '@/components/ui/Modal';
import { Select } from '@/components/ui/Select';
import { Toggle } from '@/components/ui/Toggle';
import { Badge } from '@/components/ui/Badge';
import { MOCK_PRODUCTS, MOCK_SUPPLEMENT_GROUPS } from '@/lib/mock-data';
import { formatCurrency } from '@/lib/utils';
import type { SupplementGroup, SupplementOption } from '@/types';

function OptionRow({ option, onEdit, onDelete }: {
  option: SupplementOption;
  onEdit: (o: SupplementOption) => void;
  onDelete: (id: string) => void;
}) {
  return (
    <div className="flex items-center justify-between py-2 pl-6 pr-3 group hover:bg-white/[0.02] rounded-lg">
      <div className="flex items-center gap-3">
        <span className="w-1.5 h-1.5 rounded-full bg-text-subtle" />
        <span className="text-sm text-text-primary">{option.name}</span>
        {option.isDefault && <Badge variant="info">Défaut</Badge>}
      </div>
      <div className="flex items-center gap-2">
        <span className="text-sm font-medium text-text-secondary">
          {option.price > 0 ? `+${formatCurrency(option.price)}` : 'Inclus'}
        </span>
        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <Button variant="ghost" size="xs" onClick={() => onEdit(option)}><Pencil size={11} /></Button>
          <Button variant="danger" size="xs" onClick={() => onDelete(option.id)}><Trash2 size={11} /></Button>
        </div>
      </div>
    </div>
  );
}

function GroupCard({ group, productName, onAddOption }: {
  group: SupplementGroup;
  productName: string;
  onAddOption: (groupId: string) => void;
}) {
  const [open, setOpen] = useState(true);

  return (
    <div className="bg-surface border border-white/[0.07] rounded-xl overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-4 py-3.5 hover:bg-white/[0.02] transition-colors"
      >
        <div className="flex items-center gap-3">
          {open ? <ChevronDown size={15} className="text-text-muted" /> : <ChevronRight size={15} className="text-text-muted" />}
          <div className="text-left">
            <p className="text-sm font-semibold text-text-primary">{group.name}</p>
            <p className="text-xs text-text-muted mt-0.5">{productName}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {group.required && <Badge variant="warning">Requis</Badge>}
          {group.multiple && <Badge variant="info">Multiple</Badge>}
          <Badge variant="muted">{group.options.length} options</Badge>
        </div>
      </button>

      {open && (
        <div className="border-t border-white/[0.06] px-3 py-2">
          {group.options.map(opt => (
            <OptionRow
              key={opt.id}
              option={opt}
              onEdit={() => {}}
              onDelete={() => {}}
            />
          ))}
          <div className="mt-2 pl-6">
            <Button variant="ghost" size="xs" leftIcon={<Plus size={11} />} onClick={() => onAddOption(group.id)}>
              Ajouter une option
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

function AddOptionModal({ groupId, onClose, onSave }: {
  groupId: string;
  onClose: () => void;
  onSave: (groupId: string, option: Partial<SupplementOption>) => void;
}) {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('0');
  const [isDefault, setIsDefault] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    if (!name.trim()) return;
    setLoading(true);
    await new Promise(r => setTimeout(r, 400));
    onSave(groupId, { name, price: parseFloat(price), isDefault });
    setLoading(false);
    onClose();
  };

  return (
    <Modal
      open
      onClose={onClose}
      title="Ajouter une option"
      size="sm"
      footer={
        <>
          <Button variant="ghost" size="sm" onClick={onClose}>Annuler</Button>
          <Button variant="primary" size="sm" loading={loading} onClick={handleSave}>Ajouter</Button>
        </>
      }
    >
      <div className="space-y-3">
        <Input label="Nom de l'option" placeholder="Double viande, Sauce piquante..." value={name} onChange={e => setName(e.target.value)} />
        <Input label="Prix supplémentaire (€)" type="number" step="0.50" placeholder="0.00" value={price} onChange={e => setPrice(e.target.value)} />
        <div className="flex items-center justify-between py-2">
          <p className="text-sm text-text-secondary">Option par défaut</p>
          <Toggle checked={isDefault} onChange={setIsDefault} size="sm" />
        </div>
      </div>
    </Modal>
  );
}

function AddGroupModal({ onClose, onSave }: {
  onClose: () => void;
  onSave: (group: Partial<SupplementGroup>) => void;
}) {
  const [form, setForm] = useState({ name: '', menuItemId: '', required: false, multiple: false, minSelect: '0', maxSelect: '1' });
  const [loading, setLoading] = useState(false);
  const set = (k: string, v: string | boolean) => setForm(p => ({ ...p, [k]: v }));

  const handleSave = async () => {
    if (!form.name || !form.menuItemId) return;
    setLoading(true);
    await new Promise(r => setTimeout(r, 400));
    onSave({ ...form, minSelect: parseInt(form.minSelect), maxSelect: parseInt(form.maxSelect) });
    setLoading(false);
    onClose();
  };

  return (
    <Modal
      open
      onClose={onClose}
      title="Nouveau groupe de suppléments"
      description="Un groupe contient des options (ex: Cuisson, Extras, Sauces)."
      footer={
        <>
          <Button variant="ghost" size="sm" onClick={onClose}>Annuler</Button>
          <Button variant="primary" size="sm" loading={loading} onClick={handleSave}>Créer</Button>
        </>
      }
    >
      <div className="space-y-4">
        <Input label="Nom du groupe" placeholder="Cuisson, Suppléments, Sauces..." value={form.name} onChange={e => set('name', e.target.value)} />
        <Select
          label="Produit associé"
          options={MOCK_PRODUCTS.map(p => ({ label: p.name, value: p.id }))}
          placeholder="Choisir un produit"
          value={form.menuItemId}
          onChange={e => set('menuItemId', e.target.value)}
        />
        <div className="grid grid-cols-2 gap-3">
          <Input label="Min. sélections" type="number" min="0" value={form.minSelect} onChange={e => set('minSelect', e.target.value)} />
          <Input label="Max. sélections" type="number" min="1" value={form.maxSelect} onChange={e => set('maxSelect', e.target.value)} />
        </div>
        <div className="flex gap-4">
          <div className="flex items-center justify-between flex-1 bg-bg rounded-lg px-3 py-2.5">
            <p className="text-sm text-text-secondary">Obligatoire</p>
            <Toggle checked={form.required} onChange={v => set('required', v)} size="sm" />
          </div>
          <div className="flex items-center justify-between flex-1 bg-bg rounded-lg px-3 py-2.5">
            <p className="text-sm text-text-secondary">Choix multiple</p>
            <Toggle checked={form.multiple} onChange={v => set('multiple', v)} size="sm" />
          </div>
        </div>
      </div>
    </Modal>
  );
}

export default function SupplementsPage() {
  const [groups, setGroups] = useState<SupplementGroup[]>(MOCK_SUPPLEMENT_GROUPS);
  const [addingOption, setAddingOption] = useState<string | null>(null);
  const [addingGroup, setAddingGroup] = useState(false);

  const handleAddOption = (groupId: string, option: Partial<SupplementOption>) => {
    setGroups(prev => prev.map(g => g.id === groupId
      ? { ...g, options: [...g.options, { id: `so-${Date.now()}`, name: option.name!, price: option.price ?? 0, isDefault: option.isDefault ?? false }] }
      : g
    ));
  };

  const handleAddGroup = (group: Partial<SupplementGroup>) => {
    setGroups(prev => [...prev, {
      id: `sg-${Date.now()}`, menuItemId: group.menuItemId!, name: group.name!,
      required: group.required ?? false, multiple: group.multiple ?? false,
      minSelect: group.minSelect ?? 0, maxSelect: group.maxSelect ?? 1, options: [],
    }]);
  };

  return (
    <div className="flex flex-col min-h-0">
      <Header title="Suppléments" subtitle={`${groups.length} groupes de suppléments`} />

      <main className="flex-1 overflow-y-auto p-6">
        <PageHeader
          title="Suppléments & Options"
          description="Définissez les options personnalisables pour vos produits (cuisson, extras, sauces...)."
          actions={
            <Button variant="primary" size="sm" leftIcon={<Plus size={14} />} onClick={() => setAddingGroup(true)}>
              Nouveau groupe
            </Button>
          }
        />

        <div className="space-y-3 max-w-2xl">
          {groups.map(group => {
            const product = MOCK_PRODUCTS.find(p => p.id === group.menuItemId);
            return (
              <GroupCard
                key={group.id}
                group={group}
                productName={product?.name ?? 'Produit inconnu'}
                onAddOption={setAddingOption}
              />
            );
          })}
        </div>
      </main>

      {addingOption && (
        <AddOptionModal
          groupId={addingOption}
          onClose={() => setAddingOption(null)}
          onSave={handleAddOption}
        />
      )}

      {addingGroup && (
        <AddGroupModal
          onClose={() => setAddingGroup(false)}
          onSave={handleAddGroup}
        />
      )}
    </div>
  );
}
