'use client';

import { useState } from 'react';
import { Plus, Pencil, Trash2, Search, Upload, Star } from 'lucide-react';
import Image from 'next/image';
import { Header } from '@/components/layout/Header';
import { PageHeader } from '@/components/layout/PageHeader';
import { Button } from '@/components/ui/Button';
import { Input, Textarea } from '@/components/ui/Input';
import { Modal } from '@/components/ui/Modal';
import { Select } from '@/components/ui/Select';
import { Toggle } from '@/components/ui/Toggle';
import { Badge } from '@/components/ui/Badge';
import { Table, Th, Td, Tr } from '@/components/ui/Table';
import { EmptyState } from '@/components/ui/EmptyState';
import { MOCK_PRODUCTS, MOCK_CATEGORIES } from '@/lib/mock-data';
import { formatCurrency } from '@/lib/utils';
import type { MenuItem } from '@/types';

function ProductModal({ product, onClose, onSave }: {
  product: MenuItem | null;
  onClose: () => void;
  onSave: (data: Partial<MenuItem>) => void;
}) {
  const [form, setForm] = useState({
    name: product?.name ?? '',
    description: product?.description ?? '',
    price: product?.price?.toString() ?? '',
    categoryId: product?.categoryId ?? '',
    calories: product?.calories?.toString() ?? '',
    isAvailable: product?.isAvailable ?? true,
    isHalal: product?.isHalal ?? false,
    isVegetarian: product?.isVegetarian ?? false,
    imageUrl: product?.imageUrl ?? '',
  });
  const [loading, setLoading] = useState(false);

  const set = (k: string, v: string | boolean) => setForm(prev => ({ ...prev, [k]: v }));

  const handleSave = async () => {
    if (!form.name || !form.price) return;
    setLoading(true);
    await new Promise(r => setTimeout(r, 500));
    onSave({ ...form, price: parseFloat(form.price), calories: form.calories ? parseInt(form.calories) : undefined });
    setLoading(false);
    onClose();
  };

  return (
    <Modal
      open
      onClose={onClose}
      title={product ? 'Modifier le produit' : 'Nouveau produit'}
      size="xl"
      footer={
        <>
          <Button variant="ghost" size="sm" onClick={onClose}>Annuler</Button>
          <Button variant="primary" size="sm" loading={loading} onClick={handleSave}>
            {product ? 'Enregistrer' : 'Créer le produit'}
          </Button>
        </>
      }
    >
      <div className="grid grid-cols-2 gap-4">
        {/* Left */}
        <div className="space-y-4">
          <Input label="Nom du produit" placeholder="BB Burger Classic" value={form.name} onChange={e => set('name', e.target.value)} />
          <Textarea label="Description" placeholder="Décrivez votre produit..." value={form.description} onChange={e => set('description', e.target.value)} rows={3} />
          <div className="grid grid-cols-2 gap-3">
            <Input label="Prix (€)" type="number" step="0.10" placeholder="12.90" value={form.price} onChange={e => set('price', e.target.value)} />
            <Input label="Calories" type="number" placeholder="650" value={form.calories} onChange={e => set('calories', e.target.value)} />
          </div>
          <Select
            label="Catégorie"
            options={MOCK_CATEGORIES.map(c => ({ label: `${c.emoji} ${c.name}`, value: c.id }))}
            placeholder="Choisir une catégorie"
            value={form.categoryId}
            onChange={e => set('categoryId', e.target.value)}
          />
        </div>

        {/* Right */}
        <div className="space-y-4">
          {/* Image upload */}
          <div>
            <p className="text-sm font-medium text-text-secondary mb-1.5">Image du produit</p>
            <div className="relative">
              {form.imageUrl ? (
                <div className="relative h-40 rounded-xl overflow-hidden border border-white/[0.09]">
                  <Image src={form.imageUrl} alt="product" fill className="object-cover" />
                  <button
                    onClick={() => set('imageUrl', '')}
                    className="absolute top-2 right-2 w-7 h-7 bg-black/60 rounded-lg flex items-center justify-center text-white hover:bg-black/80 transition-colors"
                  >
                    ✕
                  </button>
                </div>
              ) : (
                <label className="flex flex-col items-center justify-center h-40 rounded-xl border-2 border-dashed border-white/[0.12] hover:border-brand/40 bg-white/[0.02] cursor-pointer transition-colors">
                  <Upload size={22} className="text-text-muted mb-2" />
                  <p className="text-sm font-medium text-text-secondary">Glissez une image ici</p>
                  <p className="text-xs text-text-muted mt-1">PNG, JPG jusqu'à 5MB</p>
                  <input type="file" accept="image/*" className="hidden" />
                </label>
              )}
            </div>
            <Input placeholder="Ou entrez une URL..." value={form.imageUrl} onChange={e => set('imageUrl', e.target.value)} className="mt-2" />
          </div>

          {/* Toggles */}
          <div className="space-y-3 bg-bg rounded-lg p-3.5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-text-secondary">Disponible</p>
                <p className="text-xs text-text-muted">Visible dans le menu</p>
              </div>
              <Toggle checked={form.isAvailable} onChange={v => set('isAvailable', v)} size="sm" />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-text-secondary">Halal ✅</p>
              </div>
              <Toggle checked={form.isHalal} onChange={v => set('isHalal', v)} size="sm" />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-text-secondary">Végétarien 🌱</p>
              </div>
              <Toggle checked={form.isVegetarian} onChange={v => set('isVegetarian', v)} size="sm" />
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
}

export default function ProductsPage() {
  const [products, setProducts] = useState<MenuItem[]>(MOCK_PRODUCTS);
  const [editing, setEditing] = useState<MenuItem | null | 'new'>(null);
  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState('all');

  const filtered = products.filter(p => {
    if (catFilter !== 'all' && p.categoryId !== catFilter) return false;
    if (search) return p.name.toLowerCase().includes(search.toLowerCase());
    return true;
  });

  const handleToggleAvailability = (id: string) => {
    setProducts(prev => prev.map(p => p.id === id ? { ...p, isAvailable: !p.isAvailable } : p));
  };

  const handleSave = (data: Partial<MenuItem>) => {
    if (editing === 'new') {
      setProducts(prev => [...prev, { id: `item-${Date.now()}`, restaurantId: 'rest-1', categoryId: data.categoryId!, name: data.name!, price: data.price!, isAvailable: data.isAvailable ?? true, isHalal: data.isHalal ?? false, isVegetarian: data.isVegetarian ?? false, allergens: [], rating: 0, totalRatings: 0, sortOrder: prev.length + 1, ...data }]);
    } else if (editing) {
      setProducts(prev => prev.map(p => p.id === editing.id ? { ...p, ...data } : p));
    }
  };

  return (
    <div className="flex flex-col min-h-0">
      <Header title="Produits" subtitle={`${products.length} produits au total`} />

      <main className="flex-1 overflow-y-auto p-6">
        <PageHeader
          title="Gestion des produits"
          description="Gérez votre catalogue de produits, leurs prix et leur disponibilité."
          actions={
            <Button variant="primary" size="sm" leftIcon={<Plus size={14} />} onClick={() => setEditing('new')}>
              Ajouter un produit
            </Button>
          }
        />

        {/* Filters */}
        <div className="flex items-center gap-3 mb-5">
          <div className="relative">
            <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
            <input
              placeholder="Rechercher un produit..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="h-8 pl-8 pr-3 text-xs bg-surface border border-white/[0.09] rounded-lg text-text-primary placeholder:text-text-muted focus:outline-none focus:border-brand/40 w-52"
            />
          </div>
          <select
            value={catFilter}
            onChange={e => setCatFilter(e.target.value)}
            className="h-8 px-3 text-xs bg-surface border border-white/[0.09] rounded-lg text-text-primary focus:outline-none"
          >
            <option value="all">Toutes les catégories</option>
            {MOCK_CATEGORIES.map(c => <option key={c.id} value={c.id}>{c.emoji} {c.name}</option>)}
          </select>
        </div>

        {/* Table */}
        <div className="bg-surface border border-white/[0.07] rounded-xl overflow-hidden">
          <Table>
            <thead>
              <Tr>
                <Th>Produit</Th>
                <Th>Catégorie</Th>
                <Th align="right">Prix</Th>
                <Th>Note</Th>
                <Th>Labels</Th>
                <Th>Disponible</Th>
                <Th>Actions</Th>
              </Tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr><td colSpan={7}><EmptyState icon="📦" title="Aucun produit" description="Aucun produit ne correspond à votre recherche." /></td></tr>
              ) : (
                filtered.map(p => {
                  const cat = MOCK_CATEGORIES.find(c => c.id === p.categoryId);
                  return (
                    <Tr key={p.id}>
                      <Td>
                        <div className="flex items-center gap-3">
                          {p.imageUrl ? (
                            <div className="w-10 h-10 rounded-lg overflow-hidden relative shrink-0">
                              <Image src={p.imageUrl} alt={p.name} fill className="object-cover" />
                            </div>
                          ) : (
                            <div className="w-10 h-10 rounded-lg bg-white/[0.06] flex items-center justify-center text-lg shrink-0">🍔</div>
                          )}
                          <div>
                            <p className="text-sm font-medium text-text-primary">{p.name}</p>
                            {p.calories && <p className="text-xs text-text-muted">{p.calories} kcal</p>}
                          </div>
                        </div>
                      </Td>
                      <Td muted>{cat?.emoji} {cat?.name}</Td>
                      <Td align="right"><span className="font-semibold text-text-primary">{formatCurrency(p.price)}</span></Td>
                      <Td>
                        <div className="flex items-center gap-1">
                          <Star size={12} className="text-yellow-400 fill-yellow-400" />
                          <span className="text-xs text-text-secondary">{p.rating.toFixed(1)}</span>
                          <span className="text-xs text-text-muted">({p.totalRatings})</span>
                        </div>
                      </Td>
                      <Td>
                        <div className="flex gap-1">
                          {p.isHalal && <Badge variant="success" dot>Halal</Badge>}
                          {p.isVegetarian && <Badge variant="info" dot>Végé</Badge>}
                        </div>
                      </Td>
                      <Td>
                        <Toggle checked={p.isAvailable} onChange={() => handleToggleAvailability(p.id)} size="sm" />
                      </Td>
                      <Td>
                        <div className="flex gap-1">
                          <Button variant="ghost" size="xs" onClick={() => setEditing(p)}>
                            <Pencil size={12} />
                          </Button>
                          <Button variant="danger" size="xs">
                            <Trash2 size={12} />
                          </Button>
                        </div>
                      </Td>
                    </Tr>
                  );
                })
              )}
            </tbody>
          </Table>
        </div>
      </main>

      {editing !== null && (
        <ProductModal
          product={editing === 'new' ? null : editing}
          onClose={() => setEditing(null)}
          onSave={handleSave}
        />
      )}
    </div>
  );
}
