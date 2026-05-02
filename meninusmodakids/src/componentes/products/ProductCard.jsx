import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Sparkles } from 'lucide-react';
import { toast } from 'sonner';
import { useCart } from '@/lib/useCart';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const [selectedSize, setSelectedSize] = useState(product.sizes?.[0] || '');
  const [selectedColor, setSelectedColor] = useState(product.colors?.[0] || '');

  const hasPromo = product.promotional_price && product.promotional_price < product.price;
  const discount = hasPromo ? Math.round(((product.price - product.promotional_price) / product.price) * 100) : 0;
  const displayPrice = hasPromo ? product.promotional_price : product.price;
  const imageUrl = product.images?.[0] || 'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=400&h=500&fit=crop&q=80';

  const handleAddToCart = (e) => {
    e.preventDefault();
    addToCart(product, selectedSize, selectedColor, 1);
    toast.success(`${product.name} adicionado!`);
  };

  return (
    <Link to={`/produto/${product.id}`} className="group block">
      <div className="relative overflow-hidden rounded-xl bg-muted aspect-[3/4] mb-3">
        <img
          src={imageUrl}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
          onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=400&h=500&fit=crop&q=80'; }}
        />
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
        </div>
        {/* Add to cart on hover */}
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
      <p className="text-[10px] font-body tracking-[0.12em] uppercase text-muted-foreground mb-1">{product.category}</p>
      <h3 className="font-body font-medium text-sm text-foreground leading-tight line-clamp-1 mb-2">{product.name}</h3>

      {product.sizes?.length > 0 && (
        <div className="flex flex-wrap gap-1 mb-2">
          {product.sizes.slice(0, 4).map((s) => (
            <button
              key={s}
              onClick={(e) => { e.preventDefault(); setSelectedSize(s); }}
              className={`text-[10px] font-body px-1.5 py-0.5 rounded border transition-all ${
                selectedSize === s ? 'border-foreground bg-muted text-foreground' : 'border-border text-muted-foreground hover:border-foreground/40'
              }`}
            >
              {s}
            </button>
          ))}
          {product.sizes.length > 4 && <span className="text-[10px] text-muted-foreground font-body">+{product.sizes.length - 4}</span>}
        </div>
      )}

      <div className="flex items-baseline gap-2">
        <span className="font-body font-semibold text-foreground text-sm">
          R$ {displayPrice?.toFixed(2).replace('.', ',')}
        </span>
        {hasPromo && (
          <span className="text-xs text-muted-foreground line-through font-body">
            R$ {product.price?.toFixed(2).replace('.', ',')}
          </span>
        )}
      </div>
    </Link>
  );
}