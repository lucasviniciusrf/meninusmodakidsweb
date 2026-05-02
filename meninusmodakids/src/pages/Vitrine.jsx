import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X, MessageCircle } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import ProductCard from '@/components/shared/ProductCard';
import { useStoreSettings } from '@/lib/useStoreSettings';
import { motion, AnimatePresence } from 'framer-motion';

const CATEGORIES = ['Bebês','Meninas','Meninos','Teens','Conjuntos','Bodies','Vestidos','Bermudas e Shorts','Moda Praia','Acessórios','Promoções'];
const SIZES = ['RN','P','M','G','GG','1','2','3','4','6','8','10','12','14','16','18'];

export default function Vitrine() {
  const [searchParams] = useSearchParams();
  const [search, setSearch] = useState(searchParams.get('busca') || '');
  const [category, setCategory] = useState(searchParams.get('categoria') || '');
  const [size, setSize] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [onlyPromo, setOnlyPromo] = useState(false);
  const [onlyNew, setOnlyNew] = useState(false);
  const [sortBy, setSortBy] = useState('recentes');
  const [filtersOpen, setFiltersOpen] = useState(false);
  const { settings } = useStoreSettings();

  const { data: products = [], isLoading } = useQuery({
    queryKey: ['all-products'],
    queryFn: () => base44.entities.Product.filter({ is_active: true }, '-created_date', 200),
  });

  const filteredProducts = products
    .filter((p) => {
      if (search && !p.name.toLowerCase().includes(search.toLowerCase())) return false;
      if (category && p.category !== category) return false;
      if (size && !p.sizes?.includes(size)) return false;
      if (minPrice && (p.promotional_price || p.price) < parseFloat(minPrice)) return false;
      if (maxPrice && (p.promotional_price || p.price) > parseFloat(maxPrice)) return false;
      if (onlyPromo && !p.is_promotion) return false;
      if (onlyNew && !p.is_new) return false;
      return true;
    })
    .sort((a, b) => {
      const pa = a.promotional_price || a.price;
      const pb = b.promotional_price || b.price;
      if (sortBy === 'menor_preco') return pa - pb;
      if (sortBy === 'maior_preco') return pb - pa;
      if (sortBy === 'nome_az') return a.name.localeCompare(b.name);
      return 0;
    });

  const activeFiltersCount = [category, size, minPrice, maxPrice, onlyPromo, onlyNew].filter(Boolean).length;

  const clearFilters = () => {
    setCategory(''); setSize(''); setMinPrice(''); setMaxPrice('');
    setOnlyPromo(false); setOnlyNew(false); setSearch('');
  };

  const waLink = `https://wa.me/${settings.whatsapp?.replace(/\D/g, '')}`;

  const FilterPanel = () => (
    <div className="space-y-7">
      <div>
        <p className="text-[10px] uppercase tracking-[0.15em] text-muted-foreground font-body mb-3">Categoria</p>
        <div className="flex flex-wrap gap-1.5">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(category === c ? '' : c)}
              className={`px-3 py-1 rounded-full text-xs font-body transition-all border ${
                category === c
                  ? 'bg-foreground text-background border-foreground'
                  : 'bg-transparent text-muted-foreground border-border hover:border-foreground/40'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>
      <div>
        <p className="text-[10px] uppercase tracking-[0.15em] text-muted-foreground font-body mb-3">Tamanho</p>
        <div className="flex flex-wrap gap-1.5">
          {SIZES.map((s) => (
            <button
              key={s}
              onClick={() => setSize(size === s ? '' : s)}
              className={`w-9 h-8 rounded-lg text-xs font-body border transition-all ${
                size === s
                  ? 'bg-foreground text-background border-foreground'
                  : 'border-border hover:border-foreground/40 text-muted-foreground'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>
      <div>
        <p className="text-[10px] uppercase tracking-[0.15em] text-muted-foreground font-body mb-3">Faixa de preço</p>
        <div className="flex gap-2 items-center">
          <Input placeholder="Mín" type="number" value={minPrice} onChange={(e) => setMinPrice(e.target.value)} className="rounded-lg text-sm h-9 font-body" />
          <span className="text-muted-foreground">—</span>
          <Input placeholder="Máx" type="number" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} className="rounded-lg text-sm h-9 font-body" />
        </div>
      </div>
      <div className="space-y-3">
        <label className="flex items-center gap-3 cursor-pointer group">
          <Checkbox checked={onlyPromo} onCheckedChange={setOnlyPromo} />
          <span className="text-sm font-body text-muted-foreground group-hover:text-foreground transition-colors">Somente promoções</span>
        </label>
        <label className="flex items-center gap-3 cursor-pointer group">
          <Checkbox checked={onlyNew} onCheckedChange={setOnlyNew} />
          <span className="text-sm font-body text-muted-foreground group-hover:text-foreground transition-colors">Novidades</span>
        </label>
      </div>
      {activeFiltersCount > 0 && (
        <button onClick={clearFilters} className="flex items-center gap-2 text-sm font-body text-muted-foreground hover:text-foreground transition-colors">
          <X className="w-3.5 h-3.5" /> Limpar filtros
        </button>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-background pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <div className="mb-10 pt-4">
          <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground font-body mb-2">Meninus Moda Kids</p>
          <h1 className="font-heading text-5xl sm:text-6xl text-foreground mb-1">
            {category ? category : 'Todos os looks'}
          </h1>
          <p className="font-body text-muted-foreground">
            {isLoading ? 'Carregando...' : `${filteredProducts.length} peça${filteredProducts.length !== 1 ? 's' : ''}`}
          </p>
        </div>

        {/* Toolbar */}
        <div className="flex gap-3 mb-8 flex-wrap items-center border-b border-border pb-6">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
            <Input
              placeholder="Buscar peça..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 rounded-full h-9 font-body text-sm border-border"
            />
          </div>
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-40 rounded-full h-9 font-body text-sm border-border">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="recentes">Mais recentes</SelectItem>
              <SelectItem value="menor_preco">Menor preço</SelectItem>
              <SelectItem value="maior_preco">Maior preço</SelectItem>
              <SelectItem value="nome_az">A — Z</SelectItem>
            </SelectContent>
          </Select>
          <button
            onClick={() => setFiltersOpen(!filtersOpen)}
            className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-body border transition-all md:hidden ${
              filtersOpen || activeFiltersCount > 0 ? 'bg-foreground text-background border-foreground' : 'border-border text-muted-foreground hover:border-foreground/40'
            }`}
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            Filtros {activeFiltersCount > 0 && `(${activeFiltersCount})`}
          </button>
        </div>

        {/* Active filter chips */}
        {activeFiltersCount > 0 && (
          <div className="flex flex-wrap gap-2 mb-6">
            {category && (
              <span className="flex items-center gap-1.5 px-3 py-1 bg-muted rounded-full text-xs font-body text-foreground">
                {category}
                <button onClick={() => setCategory('')}><X className="w-3 h-3" /></button>
              </span>
            )}
            {size && (
              <span className="flex items-center gap-1.5 px-3 py-1 bg-muted rounded-full text-xs font-body text-foreground">
                Tam {size}
                <button onClick={() => setSize('')}><X className="w-3 h-3" /></button>
              </span>
            )}
            {onlyPromo && (
              <span className="flex items-center gap-1.5 px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-body">
                Promoção <button onClick={() => setOnlyPromo(false)}><X className="w-3 h-3" /></button>
              </span>
            )}
            {onlyNew && (
              <span className="flex items-center gap-1.5 px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-body">
                Novidades <button onClick={() => setOnlyNew(false)}><X className="w-3 h-3" /></button>
              </span>
            )}
          </div>
        )}

        <div className="flex gap-8">
          {/* Sidebar — desktop */}
          <div className="hidden md:block w-56 flex-shrink-0">
            <div className="sticky top-24">
              <div className="flex items-center justify-between mb-6">
                <p className="font-body font-medium text-sm text-foreground">Filtros</p>
                {activeFiltersCount > 0 && (
                  <span className="text-[10px] font-body bg-foreground text-background px-2 py-0.5 rounded-full">{activeFiltersCount}</span>
                )}
              </div>
              <FilterPanel />
            </div>
          </div>

          {/* Mobile filters */}
          <AnimatePresence>
            {filtersOpen && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="md:hidden fixed inset-0 z-50 bg-black/40 backdrop-blur-sm"
                onClick={() => setFiltersOpen(false)}
              >
                <motion.div
                  initial={{ x: '100%' }}
                  animate={{ x: 0 }}
                  exit={{ x: '100%' }}
                  transition={{ type: 'spring', damping: 30, stiffness: 300 }}
                  className="absolute right-0 top-0 bottom-0 w-80 bg-background p-6 overflow-y-auto"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="flex items-center justify-between mb-6">
                    <p className="font-body font-medium text-foreground">Filtros</p>
                    <button onClick={() => setFiltersOpen(false)} className="p-1 hover:bg-muted rounded-full transition-colors">
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  <FilterPanel />
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Grid */}
          <div className="flex-1 min-w-0">
            {isLoading ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
                {Array(12).fill(0).map((_, i) => (
                  <div key={i} className="aspect-[3/4] bg-muted rounded-xl animate-pulse" />
                ))}
              </div>
            ) : filteredProducts.length === 0 ? (
              <div className="text-center py-24">
                <p className="font-heading text-4xl text-foreground mb-3">Nenhuma peça</p>
                <p className="font-body text-muted-foreground mb-8 max-w-sm mx-auto">
                  Não encontramos resultados para esses filtros. Fale com a gente pelo WhatsApp.
                </p>
                <div className="flex flex-wrap gap-3 justify-center">
                  <button onClick={clearFilters} className="px-5 py-2.5 border border-border text-sm font-body rounded-full hover:border-foreground/40 transition-colors">
                    Limpar filtros
                  </button>
                  <a href={waLink} target="_blank" rel="noreferrer">
                    <button className="flex items-center gap-2 px-5 py-2.5 bg-green-500 text-white text-sm font-body rounded-full hover:bg-green-600 transition-colors">
                      <MessageCircle className="w-4 h-4" /> WhatsApp
                    </button>
                  </a>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
                {filteredProducts.map((p, i) => (
                  <ProductCard key={p.id} product={p} index={i % 12} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}