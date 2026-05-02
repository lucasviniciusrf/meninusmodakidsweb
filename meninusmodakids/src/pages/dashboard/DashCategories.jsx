import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Plus, Edit, Trash2, GripVertical } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';

const emptyForm = { name: '', description: '', icon: '', is_active: true, sort_order: 0 };

export default function DashCategories() {
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(null);
  const qc = useQueryClient();

  const { data: categories = [] } = useQuery({
    queryKey: ['categories-admin'],
    queryFn: () => base44.entities.Category.list('sort_order', 100),
  });

  const saveMutation = useMutation({
    mutationFn: (data) => editingId ? base44.entities.Category.update(editingId, data) : base44.entities.Category.create(data),
    onSuccess: () => { qc.invalidateQueries(['categories-admin']); toast.success(editingId ? 'Categoria atualizada!' : 'Categoria criada!'); setShowForm(false); setEditingId(null); setForm(emptyForm); },
    onError: () => toast.error('Erro ao salvar'),
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => base44.entities.Category.delete(id),
    onSuccess: () => { qc.invalidateQueries(['categories-admin']); toast.success('Categoria excluída!'); setConfirmDelete(null); },
  });

  const handleEdit = (cat) => {
    setForm({ name: cat.name || '', description: cat.description || '', icon: cat.icon || '', is_active: cat.is_active ?? true, sort_order: cat.sort_order || 0 });
    setEditingId(cat.id);
    setShowForm(true);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-heading font-bold text-lg">Categorias</h2>
          <p className="text-sm text-muted-foreground">{categories.length} categoria{categories.length !== 1 ? 's' : ''}</p>
        </div>
        <Button onClick={() => { setForm(emptyForm); setEditingId(null); setShowForm(!showForm); }} className="rounded-xl bg-primary text-white gap-2">
          <Plus className="w-4 h-4" /> Nova categoria
        </Button>
      </div>

      {showForm && (
        <div className="bg-white rounded-2xl border border-border p-5 space-y-4">
          <h3 className="font-heading font-bold text-base">{editingId ? 'Editar categoria' : 'Nova categoria'}</h3>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <Label className="text-sm font-semibold mb-1.5 block">Nome *</Label>
              <Input value={form.name} onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))} placeholder="Ex: Bebês" className="rounded-xl" />
            </div>
            <div>
              <Label className="text-sm font-semibold mb-1.5 block">Ícone (emoji)</Label>
              <Input value={form.icon} onChange={(e) => setForm((p) => ({ ...p, icon: e.target.value }))} placeholder="👶" className="rounded-xl" />
            </div>
            <div className="sm:col-span-2">
              <Label className="text-sm font-semibold mb-1.5 block">Descrição</Label>
              <Input value={form.description} onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))} placeholder="Descrição breve" className="rounded-xl" />
            </div>
            <div>
              <Label className="text-sm font-semibold mb-1.5 block">Ordem</Label>
              <Input type="number" value={form.sort_order} onChange={(e) => setForm((p) => ({ ...p, sort_order: parseInt(e.target.value) || 0 }))} className="rounded-xl" />
            </div>
            <div className="flex items-center gap-2 mt-5">
              <Switch checked={form.is_active} onCheckedChange={(v) => setForm((p) => ({ ...p, is_active: v }))} />
              <Label className="text-sm">Ativa</Label>
            </div>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" onClick={() => { setShowForm(false); setEditingId(null); }} className="rounded-xl">Cancelar</Button>
            <Button onClick={() => saveMutation.mutate(form)} className="rounded-xl bg-primary text-white" disabled={saveMutation.isPending}>
              {saveMutation.isPending ? '...' : editingId ? 'Salvar' : 'Criar'}
            </Button>
          </div>
        </div>
      )}

      <div className="bg-white rounded-2xl border border-border overflow-hidden">
        {categories.length === 0 ? (
          <div className="py-16 text-center text-muted-foreground">Nenhuma categoria cadastrada</div>
        ) : (
          <div className="divide-y divide-border">
            {categories.map((cat) => (
              <div key={cat.id} className="flex items-center gap-4 px-5 py-4 hover:bg-muted/30 transition-colors">
                <div className="text-2xl w-8 text-center">{cat.icon || '📁'}</div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-sm text-foreground">{cat.name}</p>
                  {cat.description && <p className="text-xs text-muted-foreground">{cat.description}</p>}
                </div>
                <Badge className={`text-xs ${cat.is_active ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                  {cat.is_active ? 'Ativa' : 'Inativa'}
                </Badge>
                <div className="flex gap-1">
                  <Button size="sm" variant="ghost" className="w-8 h-8 p-0 rounded-lg" onClick={() => handleEdit(cat)}><Edit className="w-3.5 h-3.5" /></Button>
                  <Button size="sm" variant="ghost" className="w-8 h-8 p-0 rounded-lg text-destructive hover:bg-destructive/10" onClick={() => setConfirmDelete(cat)}><Trash2 className="w-3.5 h-3.5" /></Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {confirmDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full">
            <h3 className="font-heading font-bold text-lg mb-2">Excluir categoria?</h3>
            <p className="text-sm text-muted-foreground mb-6">Tem certeza que deseja excluir <strong>{confirmDelete.name}</strong>?</p>
            <div className="flex gap-3">
              <Button variant="outline" className="flex-1 rounded-xl" onClick={() => setConfirmDelete(null)}>Cancelar</Button>
              <Button className="flex-1 rounded-xl bg-destructive text-white" onClick={() => deleteMutation.mutate(confirmDelete.id)}>Excluir</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}