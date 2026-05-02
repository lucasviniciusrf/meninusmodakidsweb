import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { MessageCircle, Trash2, Eye, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';
import { useStoreSettings } from '@/lib/useStoreSettings';

const STATUS_COLORS = {
  'Novo': 'bg-blue-100 text-blue-700',
  'Em atendimento': 'bg-yellow-100 text-yellow-700',
  'Separado': 'bg-purple-100 text-purple-700',
  'Finalizado': 'bg-green-100 text-green-700',
  'Cancelado': 'bg-red-100 text-red-700',
};

export default function DashOrders() {
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(null);
  const qc = useQueryClient();
  const { settings } = useStoreSettings();

  const { data: orders = [], isLoading } = useQuery({
    queryKey: ['orders'],
    queryFn: () => base44.entities.Order.list('-created_date', 200),
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }) => base44.entities.Order.update(id, data),
    onSuccess: () => { qc.invalidateQueries(['orders']); toast.success('Status atualizado!'); },
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => base44.entities.Order.delete(id),
    onSuccess: () => { qc.invalidateQueries(['orders']); toast.success('Pedido excluído!'); setConfirmDelete(null); },
  });

  const sendWhatsApp = (order) => {
    const phone = settings.whatsapp?.replace(/\D/g, '') || '';
    const items = (order.items || []).map((i, idx) => `${i.quantity}x ${i.product_name}${i.size ? ` - Tam: ${i.size}` : ''}${i.color ? ` - Cor: ${i.color}` : ''} - R$ ${((i.price || 0) * (i.quantity || 1)).toFixed(2).replace('.', ',')}`).join('\n');
    const msg = `*Pedido Meninus Moda Kids*\nCliente: ${order.customer_name}\nTelefone: ${order.customer_phone}\n\n*Itens:*\n${items}\n\n*Total:* R$ ${(order.total || 0).toFixed(2).replace('.', ',')}\n*Entrega:* ${order.delivery_type || 'N/A'}${order.address ? `\nEndereço: ${order.address}` : ''}${order.notes ? `\nObs: ${order.notes}` : ''}`;
    window.open(`https://wa.me/${order.customer_phone?.replace(/\D/g, '')}?text=${encodeURIComponent(msg)}`, '_blank');
  };

  return (
    <div className="space-y-4">
      <div>
        <h2 className="font-heading font-bold text-lg">Pedidos</h2>
        <p className="text-sm text-muted-foreground">{orders.length} pedido{orders.length !== 1 ? 's' : ''}</p>
      </div>

      {isLoading ? (
        <div className="space-y-3">{Array(4).fill(0).map((_, i) => <div key={i} className="h-20 bg-muted rounded-2xl animate-pulse" />)}</div>
      ) : orders.length === 0 ? (
        <div className="bg-white rounded-2xl border border-border py-16 text-center text-muted-foreground">
          Nenhum pedido recebido ainda
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-muted/50">
                  <th className="text-left text-xs font-bold text-muted-foreground px-4 py-3">Cliente</th>
                  <th className="text-left text-xs font-bold text-muted-foreground px-4 py-3 hidden sm:table-cell">Total</th>
                  <th className="text-left text-xs font-bold text-muted-foreground px-4 py-3 hidden md:table-cell">Entrega</th>
                  <th className="text-left text-xs font-bold text-muted-foreground px-4 py-3">Status</th>
                  <th className="text-right text-xs font-bold text-muted-foreground px-4 py-3">Ações</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order.id} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                    <td className="px-4 py-3">
                      <p className="text-sm font-semibold text-foreground">{order.customer_name}</p>
                      <p className="text-xs text-muted-foreground">{order.customer_phone}</p>
                    </td>
                    <td className="px-4 py-3 hidden sm:table-cell">
                      <p className="text-sm font-bold text-primary">R$ {(order.total || 0).toFixed(2).replace('.', ',')}</p>
                      <p className="text-xs text-muted-foreground">{(order.items || []).length} {(order.items || []).length === 1 ? 'item' : 'itens'}</p>
                    </td>
                    <td className="px-4 py-3 hidden md:table-cell">
                      <span className="text-xs text-muted-foreground">{order.delivery_type || 'N/A'}</span>
                    </td>
                    <td className="px-4 py-3">
                      <Select value={order.status || 'Novo'} onValueChange={(v) => updateMutation.mutate({ id: order.id, data: { status: v } })}>
                        <SelectTrigger className="w-36 h-7 text-xs rounded-lg border-0 p-0">
                          <Badge className={`text-xs ${STATUS_COLORS[order.status] || 'bg-gray-100 text-gray-500'}`}>
                            {order.status || 'Novo'}
                          </Badge>
                        </SelectTrigger>
                        <SelectContent>
                          {Object.keys(STATUS_COLORS).map((s) => <SelectItem key={s} value={s} className="text-xs">{s}</SelectItem>)}
                        </SelectContent>
                      </Select>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-1">
                        <Button size="sm" variant="ghost" className="w-8 h-8 p-0 rounded-lg" onClick={() => setSelectedOrder(order)}>
                          <Eye className="w-3.5 h-3.5" />
                        </Button>
                        <Button size="sm" variant="ghost" className="w-8 h-8 p-0 rounded-lg text-green-600 hover:bg-green-50" onClick={() => sendWhatsApp(order)}>
                          <MessageCircle className="w-3.5 h-3.5" />
                        </Button>
                        <Button size="sm" variant="ghost" className="w-8 h-8 p-0 rounded-lg text-destructive hover:bg-destructive/10" onClick={() => setConfirmDelete(order)}>
                          <Trash2 className="w-3.5 h-3.5" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Order detail modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4" onClick={() => setSelectedOrder(null)}>
          <div className="bg-white rounded-2xl p-6 max-w-lg w-full max-h-[80vh] overflow-y-auto shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-heading font-bold text-lg">Detalhes do pedido</h3>
              <button onClick={() => setSelectedOrder(null)}><X className="w-5 h-5" /></button>
            </div>
            <div className="space-y-3 text-sm">
              <div className="grid grid-cols-2 gap-3">
                <div><p className="text-xs text-muted-foreground">Cliente</p><p className="font-semibold">{selectedOrder.customer_name}</p></div>
                <div><p className="text-xs text-muted-foreground">Telefone</p><p className="font-semibold">{selectedOrder.customer_phone}</p></div>
                <div><p className="text-xs text-muted-foreground">Entrega</p><p className="font-semibold">{selectedOrder.delivery_type}</p></div>
                <div><p className="text-xs text-muted-foreground">Status</p><Badge className={`text-xs ${STATUS_COLORS[selectedOrder.status]}`}>{selectedOrder.status}</Badge></div>
              </div>
              {selectedOrder.address && <div><p className="text-xs text-muted-foreground">Endereço</p><p className="font-semibold">{selectedOrder.address}</p></div>}
              {selectedOrder.notes && <div><p className="text-xs text-muted-foreground">Observações</p><p className="font-semibold">{selectedOrder.notes}</p></div>}
              <div className="border-t border-border pt-3">
                <p className="font-bold mb-2">Itens do pedido</p>
                <div className="space-y-2">
                  {(selectedOrder.items || []).map((item, i) => (
                    <div key={i} className="flex justify-between items-start text-xs bg-muted rounded-xl p-2">
                      <div>
                        <p className="font-semibold">{item.quantity}x {item.product_name}</p>
                        {item.size && <p className="text-muted-foreground">Tamanho: {item.size}</p>}
                        {item.color && <p className="text-muted-foreground">Cor: {item.color}</p>}
                      </div>
                      <p className="font-bold">R$ {((item.price || 0) * (item.quantity || 1)).toFixed(2).replace('.', ',')}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex justify-between font-heading font-bold text-base border-t border-border pt-2">
                <span>Total</span>
                <span className="text-primary">R$ {(selectedOrder.total || 0).toFixed(2).replace('.', ',')}</span>
              </div>
            </div>
            <Button onClick={() => sendWhatsApp(selectedOrder)} className="w-full mt-4 rounded-xl bg-green-500 hover:bg-green-600 text-white gap-2">
              <MessageCircle className="w-4 h-4" />
              Reenviar no WhatsApp
            </Button>
          </div>
        </div>
      )}

      {confirmDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full">
            <h3 className="font-heading font-bold text-lg mb-2">Excluir pedido?</h3>
            <p className="text-sm text-muted-foreground mb-6">Excluir o pedido de <strong>{confirmDelete.customer_name}</strong>?</p>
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