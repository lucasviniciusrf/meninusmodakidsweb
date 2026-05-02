import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, MessageCircle, Trash2, Plus, Minus, ArrowLeft, Package, MapPin, User, Phone, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { toast } from 'sonner';
import { useCart } from '@/lib/useCart';
import { useStoreSettings } from '@/lib/useStoreSettings';
import { base44 } from '@/api/base44Client';

export default function Cart() {
  const { items, count, total, removeFromCart, updateQuantity, clearCart } = useCart();
  const { settings } = useStoreSettings();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [deliveryType, setDeliveryType] = useState('Retirada');
  const [address, setAddress] = useState('');
  const [loading, setLoading] = useState(false);

  const handleFinalize = async () => {
    if (!name.trim()) { toast.error('Informe seu nome'); return; }
    if (!phone.trim()) { toast.error('Informe seu telefone'); return; }
    if (deliveryType === 'Entrega' && !address.trim()) { toast.error('Informe seu endereço'); return; }
    if (items.length === 0) { toast.error('Carrinho vazio'); return; }

    setLoading(true);
    try {
      const storePhone = settings.whatsapp?.replace(/\D/g, '') || '';
      const itemLines = items.map((item, i) =>
        `${i + 1}x ${item.product_name}${item.size ? ` - Tam: ${item.size}` : ''}${item.color ? ` - Cor: ${item.color}` : ''} - R$ ${(item.price * item.quantity).toFixed(2).replace('.', ',')}`
      ).join('\n');

      const msg = `Olá, Meninus Moda Kids! Quero finalizar meu pedido 🛍️\n\n*Cliente:* ${name}\n*Telefone:* ${phone}\n\n*Produtos:*\n${itemLines}\n\n*Total:* R$ ${total.toFixed(2).replace('.', ',')}\n*Entrega:* ${deliveryType}${deliveryType === 'Entrega' ? `\n*Endereço:* ${address}` : ''}${notes ? `\n*Observação:* ${notes}` : ''}\n\nAguardo confirmação! 😊`;

      // Save order
      await base44.entities.Order.create({
        customer_name: name,
        customer_phone: phone,
        items: items.map((i) => ({ product_id: i.product_id, product_name: i.product_name, size: i.size, color: i.color, quantity: i.quantity, price: i.price })),
        total,
        delivery_type: deliveryType,
        address: deliveryType === 'Entrega' ? address : '',
        notes,
        status: 'Novo',
      });

      clearCart();
      window.open(`https://wa.me/${storePhone}?text=${encodeURIComponent(msg)}`, '_blank');
      toast.success('Pedido enviado! Redirecionando para o WhatsApp 🎉');
    } catch (err) {
      toast.error('Erro ao finalizar pedido. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center py-20 px-4">
        <div className="text-7xl mb-4">🛒</div>
        <h2 className="font-heading font-bold text-2xl text-foreground mb-2">Carrinho vazio</h2>
        <p className="text-muted-foreground mb-8 text-center max-w-md">Adicione produtos à vitrine para montar seu pedido e finalizar pelo WhatsApp!</p>
        <Link to="/vitrine">
          <Button size="lg" className="rounded-2xl bg-primary hover:bg-primary/90 text-white gap-2">
            <ShoppingBag className="w-5 h-5" />
            Ver Vitrine
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="mb-6 flex items-center gap-3">
          <Link to="/vitrine">
            <Button variant="ghost" size="sm" className="rounded-xl gap-1 text-muted-foreground">
              <ArrowLeft className="w-4 h-4" /> Continuar comprando
            </Button>
          </Link>
        </div>
        <h1 className="font-heading font-bold text-2xl sm:text-3xl mb-8">
          Carrinho de compras <span className="text-primary">({count} {count === 1 ? 'item' : 'itens'})</span>
        </h1>

        <div className="grid lg:grid-cols-[1fr_380px] gap-8">
          {/* Items */}
          <div className="space-y-4">
            {items.map((item, index) => (
              <div key={index} className="bg-white rounded-2xl border border-border p-4 flex gap-4">
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl overflow-hidden bg-muted flex-shrink-0">
                  <img
                    src={item.image || 'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=100&h=100&fit=crop'}
                    alt={item.product_name}
                    className="w-full h-full object-cover"
                    onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=100&h=100&fit=crop'; }}
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-heading font-bold text-sm sm:text-base text-foreground leading-tight line-clamp-2">{item.product_name}</h3>
                  <div className="flex flex-wrap gap-2 mt-1">
                    {item.size && <span className="text-xs bg-muted px-2 py-0.5 rounded-lg text-muted-foreground">Tam: {item.size}</span>}
                    {item.color && <span className="text-xs bg-muted px-2 py-0.5 rounded-lg text-muted-foreground">Cor: {item.color}</span>}
                  </div>
                  <div className="flex items-center justify-between mt-3 flex-wrap gap-2">
                    <div className="flex items-center gap-2">
                      <button onClick={() => updateQuantity(index, item.quantity - 1)} className="w-8 h-8 rounded-lg border border-border flex items-center justify-center hover:bg-muted transition-colors">
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-8 text-center font-bold text-sm">{item.quantity}</span>
                      <button onClick={() => updateQuantity(index, item.quantity + 1)} className="w-8 h-8 rounded-lg border border-border flex items-center justify-center hover:bg-muted transition-colors">
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-heading font-bold text-base text-primary">
                        R$ {(item.price * item.quantity).toFixed(2).replace('.', ',')}
                      </span>
                      <button onClick={() => removeFromCart(index)} className="w-8 h-8 rounded-lg text-destructive hover:bg-destructive/10 flex items-center justify-center transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Checkout */}
          <div className="space-y-4">
            {/* Summary */}
            <div className="bg-white rounded-2xl border border-border p-5">
              <h2 className="font-heading font-bold text-lg mb-4">Resumo do pedido</h2>
              {items.map((item, i) => (
                <div key={i} className="flex justify-between text-sm py-1.5 border-b border-border last:border-0">
                  <span className="text-muted-foreground truncate max-w-[180px]">{item.quantity}x {item.product_name}</span>
                  <span className="font-semibold ml-2">R$ {(item.price * item.quantity).toFixed(2).replace('.', ',')}</span>
                </div>
              ))}
              <div className="flex justify-between font-heading font-bold text-lg mt-4 pt-4 border-t border-border">
                <span>Total</span>
                <span className="text-primary">R$ {total.toFixed(2).replace('.', ',')}</span>
              </div>
            </div>

            {/* Customer form */}
            <div className="bg-white rounded-2xl border border-border p-5 space-y-4">
              <h2 className="font-heading font-bold text-lg">Seus dados</h2>
              <div>
                <Label className="text-sm font-semibold mb-1.5 flex items-center gap-1">
                  <User className="w-3.5 h-3.5" /> Nome completo *
                </Label>
                <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Seu nome" className="rounded-xl" />
              </div>
              <div>
                <Label className="text-sm font-semibold mb-1.5 flex items-center gap-1">
                  <Phone className="w-3.5 h-3.5" /> Telefone *
                </Label>
                <Input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="(00) 00000-0000" className="rounded-xl" />
              </div>

              <div>
                <Label className="text-sm font-semibold mb-2 flex items-center gap-1">
                  <Package className="w-3.5 h-3.5" /> Tipo de entrega
                </Label>
                <RadioGroup value={deliveryType} onValueChange={setDeliveryType} className="flex gap-4">
                  <div className="flex items-center gap-2">
                    <RadioGroupItem value="Retirada" id="retirada" />
                    <Label htmlFor="retirada" className="cursor-pointer">Retirada</Label>
                  </div>
                  <div className="flex items-center gap-2">
                    <RadioGroupItem value="Entrega" id="entrega" />
                    <Label htmlFor="entrega" className="cursor-pointer">Entrega</Label>
                  </div>
                </RadioGroup>
              </div>

              {deliveryType === 'Entrega' && (
                <div>
                  <Label className="text-sm font-semibold mb-1.5 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" /> Endereço *
                  </Label>
                  <Input value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Rua, número, bairro, cidade" className="rounded-xl" />
                </div>
              )}

              <div>
                <Label className="text-sm font-semibold mb-1.5 flex items-center gap-1">
                  <FileText className="w-3.5 h-3.5" /> Observações
                </Label>
                <Textarea value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Alguma observação sobre o pedido?" className="rounded-xl resize-none" rows={3} />
              </div>

              <Button
                onClick={handleFinalize}
                disabled={loading}
                size="lg"
                className="w-full rounded-2xl bg-green-500 hover:bg-green-600 text-white gap-2 h-12 font-bold"
              >
                {loading ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <MessageCircle className="w-5 h-5" />
                    Finalizar pelo WhatsApp
                  </>
                )}
              </Button>
              <p className="text-xs text-muted-foreground text-center">
                Você será redirecionado para o WhatsApp para confirmar seu pedido 💬
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}