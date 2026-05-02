import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Link } from 'react-router-dom';
import { ShoppingBag, MessageCircle, Minus, Plus, ArrowLeft, Share2, Sparkles, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { addToCart } from '@/lib/cartStore';
import { useStoreSettings } from '@/lib/useStoreSettings';
import { toast } from 'sonner';
import { motion } from 'framer-motion';
import ProductCard from '../components/shared/ProductCard';

export default function ProductDetail() {
  const productId = window.location.pathname.split('/produto/')[1]?.split('?')[0];
  const { settings } = useStoreSettings();

  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);

  const { data: product, isLoading } = useQuery({
    queryKey: ['product', productId],
    queryFn: async () => {
      const list = await base44.entities.Product.list('-created_date', 500);
      return list.find(p => p.id === productId);
    },
    enabled: !!productId,
  });

  const { data: related = [] } = useQuery({
    queryKey: ['related-products', product?.category],
    queryFn: () => base44.entities.Product.filter({ is_active: true, category: product.category }, '-created_date', 4),
    enabled: !!product?.category,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl font-heading font-bold mb-2">Produto não encontrado</p>
          <Button asChild variant="outline"><Link to="/vitrine"><ArrowLeft className="w-4 h-4 mr-2" />Voltar à vitrine</Link></Button>
        </div>
      </div>
    );
  }

  const images = product.images?.length > 0 ? product.images : ['https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=600&h=800&fit=crop'];
  const hasPromo = product.promotional_price && product.promotional_price < product.price;
  const displayPrice = hasPromo ? product.promotional_price : product.price;

  const handleAddToCart = () => {
    const size = selectedSize || product.sizes?.[0] || 'Único';
    const color = selectedColor || product.colors?.[0] || 'Padrão';
    addToCart(product, size, color, quantity);
    toast.success(`${product.name} adicionado ao carrinho!`);
  };

  const handleWhatsApp = () => {
    const size = selectedSize || product.sizes?.[0] || '';
    const color = selectedColor || product.colors?.[0] || '';
    const msg = `Olá, Meninus Moda Kids! Tenho interesse no produto:\n\n*${product.name}*\nTamanho: ${size}\nCor: ${color}\nPreço: R$ ${displayPrice?.toFixed(2)}\n\nGostaria de mais informações!`;
    window.open(`https://wa.me/${settings.whatsapp}?text=${encodeURIComponent(msg)}`, '_blank');
  };

  const handleShare = () => {
    const url = window.location.href;
    const msg = `Olha esse look da Meninus Moda Kids! ${product.name} - R$ ${displayPrice?.toFixed(2)} ${url}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, '_blank');
  };

  const relatedFiltered = related.filter(p => p.id !== product.id).slice(0, 4);

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
          <Link to="/vitrine" className="hover:text-primary flex items-center gap-1">
            <ArrowLeft className="w-4 h-4" /> Vitrine
          </Link>
          <span>/</span>
          <span className="text-foreground">{product.name}</span>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Gallery */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
            <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-muted mb-3">
              <img src={images[activeImage]} alt={product.name} className="w-full h-full object-cover" />
              {images.length > 1 && (
                <>
                  <button
                    onClick={() => setActiveImage(i => (i > 0 ? i - 1 : images.length - 1))}
                    className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/80 rounded-full p-2 hover:bg-white"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => setActiveImage(i => (i < images.length - 1 ? i + 1 : 0))}
                    className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/80 rounded-full p-2 hover:bg-white"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
              {/* Badges */}
              <div className="absolute top-4 left-4 flex flex-col gap-1.5">
                {product.is_new && <Badge className="bg-accent text-accent-foreground text-xs rounded-full">Novo</Badge>}
                {hasPromo && <Badge className="bg-destructive text-destructive-foreground text-xs rounded-full">Promoção</Badge>}
                {product.is_featured && <Badge className="bg-yellow-400 text-yellow-900 text-xs rounded-full">Destaque</Badge>}
              </div>
            </div>
            {images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto pb-2">
                {images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImage(i)}
                    className={`shrink-0 w-16 h-20 rounded-xl overflow-hidden border-2 transition-colors ${i === activeImage ? 'border-primary' : 'border-transparent'}`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </motion.div>

          {/* Details */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
            <div>
              <p className="text-sm text-muted-foreground font-medium uppercase tracking-wide mb-1">{product.category}</p>
              <h1 className="text-2xl md:text-3xl font-heading font-bold text-foreground mb-2">{product.name}</h1>
              {product.brand && <p className="text-sm text-muted-foreground">Marca: {product.brand}</p>}
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-heading font-bold text-primary">R$ {displayPrice?.toFixed(2)}</span>
              {hasPromo && <span className="text-lg text-muted-foreground line-through">R$ {product.price?.toFixed(2)}</span>}
            </div>

            {product.short_description && <p className="text-muted-foreground">{product.short_description}</p>}

            {/* Sizes */}
            {product.sizes?.length > 0 && (
              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">Tamanho</label>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map(s => (
                    <button
                      key={s}
                      onClick={() => setSelectedSize(s)}
                      className={`px-4 py-2 rounded-xl text-sm font-medium border transition-all ${selectedSize === s ? 'bg-primary text-primary-foreground border-primary' : 'bg-card text-foreground border-border hover:border-primary/40'}`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Colors */}
            {product.colors?.length > 0 && (
              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">Cor</label>
                <div className="flex flex-wrap gap-2">
                  {product.colors.map(c => (
                    <button
                      key={c}
                      onClick={() => setSelectedColor(c)}
                      className={`px-4 py-2 rounded-xl text-sm font-medium border transition-all ${selectedColor === c ? 'bg-primary text-primary-foreground border-primary' : 'bg-card text-foreground border-border hover:border-primary/40'}`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">Quantidade</label>
              <div className="inline-flex items-center border rounded-xl">
                <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="p-3 hover:bg-muted transition-colors">
                  <Minus className="w-4 h-4" />
                </button>
                <span className="px-6 text-sm font-medium">{quantity}</span>
                <button onClick={() => setQuantity(q => q + 1)} className="p-3 hover:bg-muted transition-colors">
                  <Plus className="w-4 h-4" />
                </button>
              </div>
              {product.stock && <span className="ml-4 text-sm text-muted-foreground">{product.stock} em estoque</span>}
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-3">
              <Button size="lg" className="flex-1 rounded-xl text-base" onClick={handleAddToCart}>
                <ShoppingBag className="w-5 h-5 mr-2" />
                Adicionar ao carrinho
              </Button>
              <Button size="lg" variant="outline" className="flex-1 rounded-xl text-base" onClick={handleWhatsApp}>
                <MessageCircle className="w-5 h-5 mr-2" />
                Comprar pelo WhatsApp
              </Button>
            </div>

            <div className="flex gap-3">
              <Button variant="ghost" size="sm" onClick={handleShare}>
                <Share2 className="w-4 h-4 mr-1" /> Compartilhar
              </Button>
              <Button asChild variant="ghost" size="sm">
                <Link to="/ia-kids"><Sparkles className="w-4 h-4 mr-1" /> Dúvida sobre tamanho?</Link>
              </Button>
            </div>

            {/* Full description */}
            {product.full_description && (
              <div className="pt-6 border-t">
                <h3 className="font-heading font-semibold mb-3">Descrição</h3>
                <p className="text-muted-foreground leading-relaxed whitespace-pre-line">{product.full_description}</p>
              </div>
            )}
          </motion.div>
        </div>

        {/* Related products */}
        {relatedFiltered.length > 0 && (
          <div className="mt-16">
            <h2 className="text-xl md:text-2xl font-heading font-bold text-foreground mb-6">Você também pode gostar</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {relatedFiltered.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}