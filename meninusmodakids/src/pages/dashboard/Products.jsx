import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Plus, Edit, Trash2, Eye, EyeOff, Star, BadgePercent, Search, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import ProductForm from '@/components/dashboard/ProductForm';

export default function Products() {
  const [search, setSearch] = useState('');
  const [editingProduct, setEditingProduct] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(null);
  const qc = useQueryClient();

  const { data: products = [], isLoading } = useQuery({
    queryKey: ['products'],
    queryFn: () => base44.entities.Product.list('-created_date', 200),
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => base44.entities.Product.delete(id),
    onSuccess: () => { qc.invalidateQueries(['products']); toast.success('Produto excluído!'); setConfirmDelete(null); },
    onError: () => toast.error('Erro ao excluir'),
  });

  const toggleMutation = useMutation({
    mutationFn: ({ id, data }) => base44.entities.Product.update(id, data),
    onSuccess: () => qc.invalidateQueries(['products']),
    onError: () => toast.error('Erro ao atualizar'),
  });

  const filtered = products.filter((p) => p.name?.toLowerCase().includes(search.toLowerCase()));

  const handleSave = () => {
    setShowForm(false);
    setEditingProduct(null);
    qc.invalidateQueries(['products']);
  };

  if (showForm || editingProduct) {
    return (
      <ProductForm
        product={editingProduct}
        onSave={handleSave}
        onCancel={() => { setShowForm(false); setEditingProduct(null); }}
      />
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-heading font-bold text-lg">Produtos</h2>
          <p className="text-sm text-muted-foreground">{products.length} produto{products.length !== 1 ? 's' : ''}</p>
        </div>
        <Button onClick={() => setShowForm(true)} className="rounded-xl bg-primary text-white gap-2">
          <Plus className="w-4 h-4" /> Novo produto
        </Button>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Buscar produto..." className="pl-9 rounded-xl" />
        {search && <button onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2"><X className="w-4 h-4 text-muted-foreground" /></button>}
      </div>

      {isLoading ? (
        <div className="grid gap-3">
          {Array(5).fill(0).map((_, i) => <div key={i} className="h-20 bg-muted rounded-2xl animate-pulse" />)}
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-border overflow-hidden">
          {filtered.length === 0 ? (
            <div className="py-16 text-center">
              <p className="text-muted-foreground">Nenhum produto encontrado</p>
              <Button onClick={() => setShowForm(true)} className="mt-4 rounded-xl bg-primary text-white gap-2">
                <Plus className="w-4 h-4" /> Cadastrar primeiro produto
              </Button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border bg-muted/50">
                    <th className="text-left text-xs font-bold text-muted-foreground px-4 py-3">Produto</th>
                    <th className="text-left text-xs font-bold text-muted-foreground px-4 py-3 hidden sm:table-cell">Categoria</th>
                    <th className="text-left text-xs font-bold text-muted-foreground px-4 py-3">Preço</th>
                    <th className="text-left text-xs font-bold text-muted-foreground px-4 py-3 hidden md:table-cell">Estoque</th>
                    <th className="text-left text-xs font-bold text-muted-foreground px-4 py-3">Status</th>
                    <th className="text-right text-xs font-bold text-muted-foreground px-4 py-3">Ações</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((p) => (
                    <tr key={p.id} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl overflow-hidden bg-muted flex-shrink-0">
                            <img src={p.images?.[0] || 'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=60&h=60&fit=crop'} alt="" className="w-full h-full object-cover" onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=60&h=60&fit=crop'; }} />
                          </div>
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-foreground truncate max-w-[140px]">{p.name}</p>
                            <div className="flex gap-1 mt-0.5">
                              {p.is_featured && <Star className="w-3 h-3 text-yellow-500" />}
                              {p.is_promotion && <BadgePercent className="w-3 h-3 text-red-500" />}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 hidden sm:table-cell">
                        <span className="text-xs text-muted-foreground">{p.category || '—'}</span>
                      </td>
                      <td className="px-4 py-3">
                        <div>
                          {p.promotional_price ? (
                            <>
                              <p className="text-sm font-bold text-red-500">R$ {p.promotional_price.toFixed(2).replace('.', ',')}</p>
                              <p className="text-xs text-muted-foreground line-through">R$ {p.price.toFixed(2).replace('.', ',')}</p>
                            </>
                          ) : (
                            <p className="text-sm font-bold text-foreground">R$ {(p.price || 0).toFixed(2).replace('.', ',')}</p>
                          )}
                        </div>
                      </td>
                      <td className="px-4 py-3 hidden md:table-cell">
                        <Badge className={`text-xs ${(p.stock || 0) <= 0 ? 'bg-red-100 text-red-600' : (p.stock || 0) <= 5 ? 'bg-orange-100 text-orange-600' : 'bg-green-100 text-green-700'}`}>
                          {p.stock || 0} un.
                        </Badge>
                      </td>
                      <td className="px-4 py-3">
                        <button
                          onClick={() => toggleMutation.mutate({ id: p.id, data: { is_active: !p.is_active } })}
                          className="flex items-center gap-1"
                        >
                          <Badge className={`text-xs cursor-pointer hover:opacity-80 transition-opacity ${p.is_active ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                            {p.is_active ? <Eye className="w-3 h-3 inline mr-1" /> : <EyeOff className="w-3 h-3 inline mr-1" />}
                            {p.is_active ? 'Ativo' : 'Inativo'}
                          </Badge>
                        </button>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-end gap-1">
                          <Button size="sm" variant="ghost" className="w-8 h-8 p-0 rounded-lg" onClick={() => setEditingProduct(p)}>
                            <Edit className="w-3.5 h-3.5" />
                          </Button>
                          <Button size="sm" variant="ghost" className="w-8 h-8 p-0 rounded-lg text-destructive hover:bg-destructive/10" onClick={() => setConfirmDelete(p)}>
                            <Trash2 className="w-3.5 h-3.5" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Confirm delete */}
      {confirmDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-2xl">
            <h3 className="font-heading font-bold text-lg mb-2">Confirmar exclusão</h3>
            <p className="text-muted-foreground text-sm mb-6">
              Tem certeza que deseja excluir <strong>{confirmDelete.name}</strong>? Essa ação não pode ser desfeita.
            </p>
            <div className="flex gap-3">
              <Button variant="outline" className="flex-1 rounded-xl" onClick={() => setConfirmDelete(null)}>Cancelar</Button>
              <Button className="flex-1 rounded-xl bg-destructive hover:bg-destructive/90 text-white" onClick={() => deleteMutation.mutate(confirmDelete.id)}>
                Excluir
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}