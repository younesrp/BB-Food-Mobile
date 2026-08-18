'use client';

import { useState } from 'react';
import { Plus, Pencil, Trash2, GripVertical, Eye, EyeOff } from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { PageHeader } from '@/components/layout/PageHeader';
import { Button } from '@/components/ui/Button';
import { Input, Textarea } from '@/components/ui/Input';
import { Modal } from '@/components/ui/Modal';
import { Toggle } from '@/components/ui/Toggle';
import { Badge } from '@/components/ui/Badge';
import { EmptyState } from '@/components/ui/EmptyState';
import { MOCK_CATEGORIES } from '@/lib/mock-data';
import type { MenuCategory } from '@/types';

function CategoryCard({ cat, onEdit, onDelete, onToggle }: {
  cat: MenuCategory;
  onEdit: (c: MenuCategory) => void;
  onDelete: (id: string) => void;
  onToggle: (id: string, active: boolean) => void;
}) {
  return (
    <div className="group bg-surface border border-white/[0.07] rounded-xl p-4 flex items-center gap-4 hover:border-white/[0.12] transition-colors">
      <div className="text-text-subtle cursor-grab active:cursor-grabbing">
        <GripVertical size={16} />
      </div>

      {/* Emoji / icon */}
      <div className="w-11 h-11 rounded-xl bg-white/[0.06] flex items-center justify-center text-2xl shrink-0">
        {cat.emoji ?? '🍽'}
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <p className="text-sm font-semibold text-text-primary">{cat.name}</p>
          {!cat.isActive && <Badge variant="muted">Masquée</Badge>}
        </div>
        <p className="text-xs text-text-muted mt-0.5">{cat._count?.items ?? 0} produit{(cat._count?.items ?? 0) > 1 ? 's' : ''}</p>
      </div>

      <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <Toggle
          checked={cat.isActive}
          onChange={v => onToggle(cat.id, v)}
          size="sm"
        />
        <Button variant="ghost" size="xs" onClick={() => onEdit(cat)}>
          <Pencil size={13} />
        </Button>
        <Button variant="danger" size="xs" onClick={() => onDelete(cat.id)}>
          <Trash2 size={13} />
        </Button>
      </div>
    </div>
  );
}

function CategoryModal({ category, onClose, onSave }: {
  category: MenuCategory | null;
  onClose: () => void;
  onSave: (data: Partial<MenuCategory>) => void;
}) {
  const [name, setName] = useState(category?.name ?? '');
  const [emoji, setEmoji] = useState(category?.emoji ?? '');
  const [description, setDescription] = useState(category?.description ?? '');
  const [isActive, setIsActive] = useState(category?.isActive ?? true);
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    if (!name.trim()) return;
    setLoading(true);
    await new Promise(r => setTimeout(r, 500));
    onSave({ name, emoji, description, isActive });
    setLoading(false);
    onClose();
  };

  return (
    <Modal
      open
      onClose={onClose}
      title={category ? 'Modifier la catégorie' : 'Nouvelle catégorie'}
      description="Les catégories organisent votre menu par type de plat."
      footer={
        <>
          <Button variant="ghost" size="sm" onClick={onClose}>Annuler</Button>
          <Button variant="primary" size="sm" loading={loading} onClick={handleSave}>
            {category ? 'Enregistrer' : 'Créer'}
          </Button>
        </>
      }
    >
      <div className="space-y-4">
        <div className="flex gap-3">
          <Input
            label="Emoji"
            placeholder="🍔"
            value={emoji}
            onChange={e => setEmoji(e.target.value)}
            className="w-20 text-center text-xl"
          />
          <div className="flex-1">
            <Input
              label="Nom de la catégorie"
              placeholder="Burgers, Salades, Boissons..."
              value={name}
              onChange={e => setName(e.target.value)}
            />
          </div>
        </div>
        <Textarea
          label="Description (optionnel)"
          placeholder="Décrivez brièvement cette catégorie..."
          value={description}
          onChange={e => setDescription(e.target.value)}
          rows={2}
        />
        <div className="flex items-center justify-between py-3 border-t border-white/[0.07]">
          <div>
            <p className="text-sm font-medium text-text-secondary">Visible sur le menu</p>
            <p className="text-xs text-text-muted">Les clients verront cette catégorie</p>
          </div>
          <Toggle checked={isActive} onChange={setIsActive} />
        </div>
      </div>
    </Modal>
  );
}

export default function CategoriesPage() {
  const [categories, setCategories] = useState<MenuCategory[]>(MOCK_CATEGORIES);
  const [editing, setEditing] = useState<MenuCategory | null | 'new'>( null);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const handleSave = (data: Partial<MenuCategory>) => {
    if (editing === 'new') {
      setCategories(prev => [...prev, {
        id: `cat-${Date.now()}`, restaurantId: 'rest-1',
        name: data.name!, slug: data.name!.toLowerCase(),
        emoji: data.emoji, description: data.description,
        sortOrder: prev.length + 1, isActive: data.isActive ?? true,
        _count: { items: 0 },
      }]);
    } else if (editing) {
      setCategories(prev => prev.map(c => c.id === editing.id ? { ...c, ...data } : c));
    }
  };

  const handleToggle = (id: string, active: boolean) => {
    setCategories(prev => prev.map(c => c.id === id ? { ...c, isActive: active } : c));
  };

  const handleDelete = () => {
    if (deleteId) setCategories(prev => prev.filter(c => c.id !== deleteId));
    setDeleteId(null);
  };

  return (
    <div className="flex flex-col min-h-0">
      <Header title="Catégories" subtitle={`${categories.length} catégories`} />

      <main className="flex-1 overflow-y-auto p-6">
        <PageHeader
          title="Catégories du menu"
          description="Organisez vos plats par catégorie. Glissez-déposez pour réordonner."
          actions={
            <Button variant="primary" size="sm" leftIcon={<Plus size={14} />} onClick={() => setEditing('new')}>
              Nouvelle catégorie
            </Button>
          }
        />

        {categories.length === 0 ? (
          <EmptyState
            icon="🏷️"
            title="Aucune catégorie"
            description="Créez votre première catégorie pour organiser votre menu."
            action={<Button variant="primary" size="sm" leftIcon={<Plus size={14} />} onClick={() => setEditing('new')}>Créer une catégorie</Button>}
          />
        ) : (
          <div className="space-y-2 max-w-2xl">
            {categories.map(cat => (
              <CategoryCard
                key={cat.id}
                cat={cat}
                onEdit={setEditing}
                onDelete={setDeleteId}
                onToggle={handleToggle}
              />
            ))}
          </div>
        )}
      </main>

      {/* Create/Edit modal */}
      {editing !== null && (
        <CategoryModal
          category={editing === 'new' ? null : editing}
          onClose={() => setEditing(null)}
          onSave={handleSave}
        />
      )}

      {/* Delete confirm */}
      {deleteId && (
        <Modal
          open
          onClose={() => setDeleteId(null)}
          title="Supprimer la catégorie ?"
          description="Cette action est irréversible. Les produits associés ne seront pas supprimés."
          footer={
            <>
              <Button variant="ghost" size="sm" onClick={() => setDeleteId(null)}>Annuler</Button>
              <Button variant="danger" size="sm" onClick={handleDelete}>Supprimer</Button>
            </>
          }
        >
          <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-3">
            <p className="text-sm text-red-400">⚠️ Cette catégorie sera définitivement supprimée.</p>
          </div>
        </Modal>
      )}
    </div>
  );
}
