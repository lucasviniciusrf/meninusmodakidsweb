import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Package, Star, Tag, ShoppingCart, TrendingUp, AlertTriangle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

function StatCard({ title, value, icon: Icon, color, subtitle }) {
  return (
    <div className="bg-white rounded-2xl border border-border p-5 hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between mb-3">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${color}`}>
          {Icon && <Icon className="w-5 h-5" />}
        </div>
      </div>
      <p className="font-heading font-bold text-2xl text-foreground">{value}</p>
      <p className="text-sm font-semibold text-foreground mt-0.5">{title}</p>
      {subtitle && <p className="text-xs text-muted-foreground mt-0.5">{subtitle}</p>}
    </div>
  );
}

export default function Overview() {
  const { data: products = [] } = useQuery({
    queryKey: ['products'],
    queryFn: () => base44.entities.Product.list('-created_date', 200),
  });
  const { data: orders = [] } = useQuery({
    queryKey: ['orders'],
    queryFn: () => base44.entities.Order.list('-created_date', 200),
  });

  const activeProducts = products.filter((p) => p.is_active);
  const featuredProducts = products.filter((p) => p.is_featured);
  const promoProducts = products.filter((p) => p.is_promotion);
  const lowStockProducts = products.filter((p) => (p.stock || 0) > 0 && (p.stock || 0) <= 5);
  const newOrders = orders.filter((o) => o.status === 'Novo');
  const totalRevenue = orders.reduce((sum, o) => sum + (o.total || 0), 0);

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <StatCard title="Total produtos" value={products.length} icon={Package} color="bg-blue-100 text-blue-600" />
        <StatCard title="Ativos" value={activeProducts.length} icon={TrendingUp} color="bg-green-100 text-green-600" />
        <StatCard title="Em destaque" value={featuredProducts.length} icon={Star} color="bg-yellow-100 text-yellow-600" />
        <StatCard title="Promoções" value={promoProducts.length} icon={Tag} color="bg-red-100 text-red-600" />
        <StatCard title="Pedidos" value={orders.length} icon={ShoppingCart} color="bg-purple-100 text-purple-600" subtitle={`${newOrders.length} novos`} />
        <StatCard title="Receita estimada" value={`R$ ${totalRevenue.toFixed(2).replace('.', ',')}`} icon={TrendingUp} color="bg-primary/10 text-primary" />
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Recent products */}
        <div className="bg-white rounded-2xl border border-border p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-heading font-bold text-base">Últimos produtos</h2>
            <Link to="/dashboard/produtos">
              <Button variant="ghost" size="sm" className="text-xs rounded-xl">Ver todos</Button>
            </Link>
          </div>
          <div className="space-y-3">
            {products.slice(0, 5).map((p) => (
              <div key={p.id} className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl overflow-hidden bg-muted flex-shrink-0">
                  <img src={p.images?.[0] || 'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=60&h=60&fit=crop'} alt="" className="w-full h-full object-cover" onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=60&h=60&fit=crop'; }} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-foreground truncate">{p.name}</p>
                  <p className="text-xs text-muted-foreground">{p.category} · R$ {(p.promotional_price || p.price || 0).toFixed(2).replace('.', ',')}</p>
                </div>
                <div className="flex gap-1">
                  {p.is_featured && <Badge className="bg-yellow-100 text-yellow-700 text-xs px-1.5">⭐</Badge>}
                  {p.is_promotion && <Badge className="bg-red-100 text-red-700 text-xs px-1.5">%</Badge>}
                  <Badge className={`text-xs px-1.5 ${p.is_active ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                    {p.is_active ? 'Ativo' : 'Inativo'}
                  </Badge>
                </div>
              </div>
            ))}
            {products.length === 0 && <p className="text-sm text-muted-foreground text-center py-4">Nenhum produto cadastrado</p>}
          </div>
        </div>

        {/* Orders + Low stock */}
        <div className="space-y-4">
          {/* Low stock */}
          {lowStockProducts.length > 0 && (
            <div className="bg-orange-50 border border-orange-100 rounded-2xl p-5">
              <div className="flex items-center gap-2 mb-3">
                <AlertTriangle className="w-4 h-4 text-orange-500" />
                <h2 className="font-heading font-bold text-sm text-orange-700">Estoque baixo ({lowStockProducts.length})</h2>
              </div>
              <div className="space-y-2">
                {lowStockProducts.slice(0, 4).map((p) => (
                  <div key={p.id} className="flex items-center justify-between text-sm">
                    <span className="font-medium text-foreground truncate max-w-[180px]">{p.name}</span>
                    <Badge className="bg-orange-200 text-orange-700 ml-2">{p.stock} restantes</Badge>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Recent orders */}
          <div className="bg-white rounded-2xl border border-border p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-heading font-bold text-base">Últimos pedidos</h2>
              <Link to="/dashboard/pedidos">
                <Button variant="ghost" size="sm" className="text-xs rounded-xl">Ver todos</Button>
              </Link>
            </div>
            <div className="space-y-3">
              {orders.slice(0, 5).map((o) => (
                <div key={o.id} className="flex items-center justify-between text-sm">
                  <div>
                    <p className="font-semibold text-foreground">{o.customer_name}</p>
                    <p className="text-xs text-muted-foreground">R$ {(o.total || 0).toFixed(2).replace('.', ',')}</p>
                  </div>
                  <Badge className={`text-xs ${
                    o.status === 'Novo' ? 'bg-blue-100 text-blue-700' :
                    o.status === 'Finalizado' ? 'bg-green-100 text-green-700' :
                    o.status === 'Cancelado' ? 'bg-red-100 text-red-700' :
                    'bg-yellow-100 text-yellow-700'
                  }`}>
                    {o.status}
                  </Badge>
                </div>
              ))}
              {orders.length === 0 && <p className="text-sm text-muted-foreground text-center py-4">Nenhum pedido ainda</p>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}