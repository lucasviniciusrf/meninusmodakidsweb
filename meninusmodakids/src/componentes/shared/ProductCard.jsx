import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { addToCart } from '@/lib/cartStore';
import { toast } from 'sonner';

export default function ProductCard({ product, index = 0, featured = false }) {
  const hasPromo = product.promotional_price && product.promotional_price < product.price;
  const discount = hasPromo ? Math.round((1 - product.promotional_price / product.price) * 100) : 0;
  const displayPrice = hasPromo ? product.promotional_price : product.price;
  const mainImage = product.images?.[0] || 'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=600&h=750&fit=crop';

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const size = product.sizes?.[0] || 'Único';
    const color = product.colors?.[0] || 'Padrão';
    addToCart(product, size, color, 1);
    toast.success(`${product.name} adicionado!`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="h-full"
    >
      <Link to={`/produto/${product.id}`} className="group block h-full">
        <div className={`relative overflow-hidden rounded-xl bg-muted ${featured ? 'aspect-[3/4]' : 'aspect-[3/4]'}`}>
          <img
            src={mainImage}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
            loading="lazy"
            onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=600&h=750&fit=crop'; }}
          />

          {/* Overlay on hover */}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            {product.is_new && (
              <span className="flex items-center gap-1 text-[10px] font-body font-medium bg-background/90 backdrop-blur-sm text-foreground px-2.5 py-1 rounded-full">
                <Sparkles className="w-2.5 h-2.5 text-primary" /> Novo
              </span>
            )}
            {hasPromo && (
              <span className="text-[10px] font-body font-semibold bg-primary text-white px-2.5 py-1 rounded-full">
                -{discount}%
              </span>
            )}
            {product.is_featured && !product.is_new && (
              <span className="text-[10px] font-body font-medium bg-caramel/90 text-white px-2.5 py-1 rounded-full">
                Destaque
              </span>
            )}
          </div>

          {/* Quick add */}
          <div className="absolute bottom-3 right-3 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
            <button
              onClick={handleAddToCart}
              className="w-10 h-10 rounded-full bg-background text-foreground shadow-md flex items-center justify-center hover:bg-primary hover:text-white transition-all duration-200"
            >
              <ShoppingBag className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Info */}
        <div className="pt-3 pb-1">
          <p className="text-[10px] font-body tracking-[0.12em] uppercase text-muted-foreground mb-1">
            {product.category}
          </p>
          <h3 className={`font-body font-medium text-foreground leading-tight line-clamp-1 mb-2 ${featured ? 'text-base' : 'text-sm'}`}>
            {product.name}
          </h3>

          {/* Sizes */}
          {product.sizes?.length > 0 && (
            <div className="flex flex-wrap gap-1 mb-2.5">
              {product.sizes.slice(0, 4).map((s) => (
                <span key={s} className="text-[10px] font-body px-1.5 py-0.5 rounded bg-muted text-muted-foreground border border-border/60">
                  {s}
                </span>
              ))}
              {product.sizes.length > 4 && (
                <span className="text-[10px] text-muted-foreground font-body">+{product.sizes.length - 4}</span>
              )}
            </div>
          )}

          {/* Price */}
          <div className="flex items-baseline gap-2">
            <span className="font-body font-semibold text-foreground">
              R$ {displayPrice?.toFixed(2).replace('.', ',')}
            </span>
            {hasPromo && (
              <span className="text-xs text-muted-foreground line-through font-body">
                R$ {product.price?.toFixed(2).replace('.', ',')}
              </span>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}