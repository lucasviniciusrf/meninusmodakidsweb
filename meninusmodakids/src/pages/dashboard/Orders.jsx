import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Eye, Trash2, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { useStoreSettings } from '@/lib/useStoreSettings';
import { toast } from 'sonner';
import moment from 'moment';

const statusColors = {
  'Novo': 'bg-blue-100 text-blue-700',
  'Em atendimento': 'bg-yellow-100 text-yellow-700',
  'Separado': 'bg-purple-100 text-purple-700',
  'Finalizado': 'bg-green-100 text-green-700',
  'Cancelado': 'bg-red-100 text-red-700',
};

export default function Orders() {
  const queryClient = useQueryClient();
  const { settings } = useStoreSettings();
  const [viewing, setViewing] = useState(null);

  const { data: orders = [] } = useQuery({
    queryKey: ['admin-orders'],
    queryFn: () => base44.entities.Order.list('-created_date', 200),
  });

  const updateStatus = useMutation({
    mutationFn: ({ id, status }) => base44.entities.Order.update(id, { status }),
    onSuccess: () => { queryClient.invalidateQueries({ queryKey: ['admin-orders'] }); toast.success('Status atualizado'); },
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => base44.entities.Order.delete(id),
    onSuccess: () => { queryClient.invalidateQueries({ queryKey: ['admin-orders'] }); toast.success('Pedido excluído'); },
  });

  const resendWhatsApp = (order) => {
    const items = order.items?.map(i => `${i.quantity}x ${i.product_name} - Tam: ${i.size} - Cor: ${i.color} - R$ ${(i.price * i.quantity).toFixed(2)}`).join('\n') || '';
    let msg = `Olá! Referente ao pedido de ${order.customer_name}:\n\n${items}\n\nTotal: R$ ${order.total?.toFixed(2)}`;
    if (order.notes) msg += `\nObs: ${order.notes}`;
    window.open(`https://wa.me/${settings.whatsapp}?text=${encodeURIComponent(msg)}`, '_blank');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-heading font-bold">Pedidos</h1>
        <p className="text-sm text-muted-foreground">{orders.length} pedido(s)</p>
      </div>

      <div className="bg-card rounded-2xl border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-muted/50">
                <th className="text-left p-4 font-medium">Cliente</th>
                <th className="text-left p-4 font-medium hidden sm:table-cell">Data</th>
                <th className="text-left p-4 font-medium">Total</th>
                <th className="text-left p-4 font-medium">Status</th>
                <th className="text-right p-4 font-medium">Ações</th>
              </tr>
            </thead>
            <tbody>
              {orders.map(order => (
                <tr key={order.id} className="border-b last:border-0 hover:bg-muted/30">
                  <td className="p-4">
                    <p className="font-medium">{order.customer_name}</p>
                    <p className="text-xs text-muted-foreground">{order.customer_phone}</p>
                  </td>
                  <td className="p-4 text-muted-foreground hidden sm:table-cell">{moment(order.created_date).format('DD/MM/YY HH:mm')}</td>
                  <td className="p-4 font-bold">R$ {order.total?.toFixed(2)}</td>
                  <td className="p-4">
                    <Select value={order.status || 'Novo'} onValueChange={s => updateStatus.mutate({ id: order.id, status: s })}>
                      <SelectTrigger className="w-40 rounded-lg h-8 text-xs">
                        <Badge className={`${statusColors[order.status || 'Novo']} text-xs`}>{order.status || 'Novo'}</Badge>
                      </SelectTrigger>
                      <SelectContent>
                        {Object.keys(statusColors).map(s => (
                          <SelectItem key={s} value={s}>{s}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </td>
                  <td className="p-4 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <Button variant="ghost" size="icon" onClick={() => setViewing(order)}><Eye className="w-4 h-4" /></Button>
                      <Button variant="ghost" size="icon" onClick={() => resendWhatsApp(order)}><MessageCircle className="w-4 h-4" /></Button>
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button variant="ghost" size="icon" className="text-destructive"><Trash2 className="w-4 h-4" /></Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>Excluir pedido?</AlertDialogTitle>
                            <AlertDialogDescription>Essa ação não pode ser desfeita.</AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>Cancelar</AlertDialogCancel>
                            <AlertDialogAction onClick={() => deleteMutation.mutate(order.id)} className="bg-destructive">Excluir</AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {orders.length === 0 && <div className="text-center py-12 text-muted-foreground">Nenhum pedido registrado</div>}
      </div>

      {/* Order detail dialog */}
      <Dialog open={!!viewing} onOpenChange={() => setViewing(null)}>
        <DialogContent className="max-w-lg">
          <DialogHeader><DialogTitle>Detalhes do Pedido</DialogTitle></DialogHeader>
          {viewing && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div><span className="text-muted-foreground">Cliente:</span><p className="font-medium">{viewing.customer_name}</p></div>
                <div><span className="text-muted-foreground">Telefone:</span><p className="font-medium">{viewing.customer_phone}</p></div>
                <div><span className="text-muted-foreground">Tipo:</span><p className="font-medium">{viewing.delivery_type}</p></div>
                <div><span className="text-muted-foreground">Status:</span><Badge className={statusColors[viewing.status || 'Novo']}>{viewing.status || 'Novo'}</Badge></div>
              </div>
              {viewing.address && <div className="text-sm"><span className="text-muted-foreground">Endereço:</span><p>{viewing.address}</p></div>}
              {viewing.notes && <div className="text-sm"><span className="text-muted-foreground">Observação:</span><p>{viewing.notes}</p></div>}
              <div className="border-t pt-3">
                <p className="text-sm font-medium mb-2">Itens:</p>
                {viewing.items?.map((item, i) => (
                  <div key={i} className="flex justify-between text-sm py-1">
                    <span>{item.quantity}x {item.product_name} ({item.size}, {item.color})</span>
                    <span className="font-medium">R$ {(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
                <div className="flex justify-between font-bold text-lg mt-3 pt-3 border-t">
                  <span>Total</span>
                  <span className="text-primary">R$ {viewing.total?.toFixed(2)}</span>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}