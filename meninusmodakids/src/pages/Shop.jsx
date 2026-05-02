import React, { useState, useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Search, SlidersHorizontal, X, MessageCircle } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { Checkbox } from '@/components/ui/checkbox';
import ProductCard from '../components/shared/ProductCard';
import { motion } from 'framer-motion';
import { useStoreSettings } from '@/lib/useStoreSettings';

export default function Shop() {
  const { settings } = useStoreSettings();
  const params = new URLSearchParams(window.location.search);

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState(params.get('category') || '');
  const [gender, setGender] = useState('');
  const [ageRange, setAgeRange] = useState('');
  const [sort, setSort] = useState('-created_date');
  const [onlyPromo, setOnlyPromo] = useState(params.get('promo') === 'true');
  const [onlyFeatured, setOnlyFeatured] = useState(params.get('featured') === 'true');
  const [filtersOpen, setFiltersOpen] = useState(false);

  const { data: products = [], isLoading } = useQuery({
    queryKey: ['products'],
    queryFn: () => base44.entities.Product.filter({ is_active: true }, '-created_date', 200),
  });

  const { data: categories = [] } = useQuery({
    queryKey: ['categories'],
    queryFn: () => base44.entities.Category.list(),
  });

  const filtered = useMemo(() => {
    let result = [...products];
    if (search) result = result.filter(p => p.name?.toLowerCase().includes(search.toLowerCase()));
    if (category) result = result.filter(p => p.category === category);
    if (gender) result = result.filter(p => p.gender === gender);
    if (ageRange) result = result.filter(p => p.age_range === ageRange);
    if (onlyPromo) result = result.filter(p => p.is_promotion);
    if (onlyFeatured) result = result.filter(p => p.is_featured);

    if (sort === '-created_date') result.sort((a, b) => new Date(b.created_date) - new Date(a.created_date));
    else if (sort === 'price_asc') result.sort((a, b) => (a.promotional_price || a.price) - (b.promotional_price || b.price));
    else if (sort === 'price_desc') result.sort((a, b) => (b.promotional_price || b.price) - (a.promotional_price || a.price));
    else if (sort === 'name') result.sort((a, b) => a.name?.localeCompare(b.name));

    return result;
  }, [products, search, category, gender, ageRange, sort, onlyPromo, onlyFeatured]);

  const clearFilters = () => {
    setSearch(''); setCategory(''); setGender(''); setAgeRange('');
    setOnlyPromo(false); setOnlyFeatured(false); setSort('-created_date');
  };

  const hasFilters = search || category || gender || ageRange || onlyPromo || onlyFeatured;

  const FilterPanel = () => (
    <div className="space-y-6">
      <div>
        <label className="text-sm font-medium text-foreground mb-2 block">Categoria</label>
        <Select value={category} onValueChange={setCategory}>
          <SelectTrigger><SelectValue placeholder="Todas" /></SelectTrigger>
          <SelectContent>
            <SelectItem value={null}>Todas</SelectItem>
            {categories.filter(c => c.is_active !== false).map(c => (
              <SelectItem key={c.id} value={c.name}>{c.name}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div>
        <label className="text-sm font-medium text-foreground mb-2 block">Gênero</label>
        <Select value={gender} onValueChange={setGender}>
          <SelectTrigger><SelectValue placeholder="Todos" /></SelectTrigger>
          <SelectContent>
            <SelectItem value={null}>Todos</SelectItem>
            <SelectItem value="Menina">Menina</SelectItem>
            <SelectItem value="Menino">Menino</SelectItem>
            <SelectItem value="Unissex">Unissex</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div>
        <label className="text-sm font-medium text-foreground mb-2 block">Faixa etária</label>
        <Select value={ageRange} onValueChange={setAgeRange}>
          <SelectTrigger><SelectValue placeholder="Todas" /></SelectTrigger>
          <SelectContent>
            <SelectItem value={null}>Todas</SelectItem>
            <SelectItem value="Bebê">Bebê</SelectItem>
            <SelectItem value="Infantil">Infantil</SelectItem>
            <SelectItem value="Teen">Teen</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <Checkbox checked={onlyPromo} onCheckedChange={setOnlyPromo} id="promo" />
          <label htmlFor="promo" className="text-sm">Somente promoções</label>
        </div>
        <div className="flex items-center gap-2">
          <Checkbox checked={onlyFeatured} onCheckedChange={setOnlyFeatured} id="featured" />
          <label htmlFor="featured" className="text-sm">Somente destaques</label>
        </div>
      </div>
      {hasFilters && (
        <Button variant="ghost" onClick={clearFilters} className="w-full text-sm">
          <X className="w-4 h-4 mr-1" /> Limpar filtros
        </Button>
      )}
    </div>
  );

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-b from-secondary/40 to-background py-10 md:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="text-2xl md:text-4xl font-heading font-bold text-foreground mb-3">
            Nossa Vitrine ✨
          </h1>
          <p className="text-muted-foreground mb-6">Looks cheios de estilo para os pequenos brilharem</p>
          <div className="max-w-md mx-auto relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Buscar produtos..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="pl-10 rounded-xl bg-card"
            />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Toolbar */}
        <div className="flex items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-2">
            <Sheet open={filtersOpen} onOpenChange={setFiltersOpen}>
              <SheetTrigger asChild>
                <Button variant="outline" size="sm" className="rounded-xl md:hidden">
                  <SlidersHorizontal className="w-4 h-4 mr-1" /> Filtros
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-72">
                <SheetHeader><SheetTitle>Filtros</SheetTitle></SheetHeader>
                <div className="mt-6"><FilterPanel /></div>
              </SheetContent>
            </Sheet>
            <span className="text-sm text-muted-foreground">{filtered.length} produto(s)</span>
          </div>
          <Select value={sort} onValueChange={setSort}>
            <SelectTrigger className="w-44 rounded-xl"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="-created_date">Mais recentes</SelectItem>
              <SelectItem value="price_asc">Menor preço</SelectItem>
              <SelectItem value="price_desc">Maior preço</SelectItem>
              <SelectItem value="name">Nome A-Z</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-[240px_1fr] gap-8">
          {/* Desktop filters */}
          <div className="hidden md:block">
            <div className="sticky top-24 bg-card rounded-2xl border p-6">
              <h3 className="font-heading font-semibold mb-4">Filtros</h3>
              <FilterPanel />
            </div>
          </div>

          {/* Products */}
          <div>
            {isLoading ? (
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                {Array(6).fill(0).map((_, i) => (
                  <div key={i} className="bg-muted animate-pulse rounded-2xl aspect-[3/5]" />
                ))}
              </div>
            ) : filtered.length > 0 ? (
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                {filtered.map((product, i) => (
                  <ProductCard key={product.id} product={product} index={i} />
                ))}
              </div>
            ) : (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-20">
                <p className="text-lg font-heading font-semibold text-foreground mb-2">
                  Nenhum look encontrado 😕
                </p>
                <p className="text-muted-foreground mb-4">
                  Tente mudar a busca ou fale com a gente no WhatsApp
                </p>
                <Button asChild variant="outline" className="rounded-xl">
                  <a href={`https://wa.me/${settings.whatsapp}`} target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="w-4 h-4 mr-2" /> Falar no WhatsApp
                  </a>
                </Button>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}