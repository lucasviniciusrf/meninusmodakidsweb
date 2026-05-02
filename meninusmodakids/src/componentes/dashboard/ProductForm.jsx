import { useState } from 'react';
import { ArrowLeft, Plus, X, Upload } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';
import { base44 } from '@/api/base44Client';

const CATEGORIES = ['Bebês','Meninas','Meninos','Teens','Conjuntos','Bodies','Vestidos','Bermudas e Shorts','Moda Praia','Acessórios','Promoções'];
const SIZES = ['RN','P','M','G','GG','1','2','3','4','6','8','10','12','14','16','18'];
const COLORS = ['Rosa','Azul','Verde','Amarelo','Vermelho','Branco','Preto','Lilás','Laranja','Cinza','Coral','Turquesa','Roxo','Bege','Marrom'];

export default function ProductForm({ product, onSave, onCancel }) {
  const isEdit = !!product;
  const [loading, setLoading] = useState(false);
  const [imageInput, setImageInput] = useState('');
  const [form, setForm] = useState({
    name: product?.name || '',
    slug: product?.slug || '',
    short_description: product?.short_description || '',
    full_description: product?.full_description || '',
    category: product?.category || '',
    gender: product?.gender || '',
    age_range: product?.age_range || '',
    brand: product?.brand || '',
    price: product?.price || '',
    promotional_price: product?.promotional_price || '',
    stock: product?.stock ?? 0,
    images: product?.images || [],
    sizes: product?.sizes || [],
    colors: product?.colors || [],
    tags: product?.tags || [],
    is_active: product?.is_active ?? true,
    is_featured: product?.is_featured ?? false,
    is_promotion: product?.is_promotion ?? false,
    is_new: product?.is_new ?? false,
  });

  const set = (key, val) => setForm((prev) => ({ ...prev, [key]: val }));

  const generateSlug = (name) => name.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');

  const handleNameChange = (val) => {
    set('name', val);
    if (!isEdit) set('slug', generateSlug(val));
  };

  const addImage = () => {
    if (!imageInput.trim()) return;
    set('images', [...form.images, imageInput.trim()]);
    setImageInput('');
  };

  const removeImage = (i) => set('images', form.images.filter((_, idx) => idx !== i));

  const toggleSize = (s) => set('sizes', form.sizes.includes(s) ? form.sizes.filter((x) => x !== s) : [...form.sizes, s]);
  const toggleColor = (c) => set('colors', form.colors.includes(c) ? form.colors.filter((x) => x !== c) : [...form.colors, c]);

  const handleUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setLoading(true);
    try {
      const { file_url } = await base44.integrations.Core.UploadFile({ file });
      set('images', [...form.images, file_url]);
      toast.success('Imagem enviada!');
    } catch {
      toast.error('Erro ao enviar imagem');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!form.name.trim()) { toast.error('Nome obrigatório'); return; }
    if (!form.price) { toast.error('Preço obrigatório'); return; }
    setLoading(true);
    try {
      const data = {
        ...form,
        price: parseFloat(form.price),
        promotional_price: form.promotional_price ? parseFloat(form.promotional_price) : null,
        stock: parseInt(form.stock) || 0,
      };
      if (isEdit) await base44.entities.Product.update(product.id, data);
      else await base44.entities.Product.create(data);
      toast.success(isEdit ? 'Produto atualizado!' : 'Produto criado!');
      onSave();
    } catch {
      toast.error('Erro ao salvar produto');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4 max-w-3xl">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="sm" onClick={onCancel} className="rounded-xl gap-1">
          <ArrowLeft className="w-4 h-4" /> Voltar
        </Button>
        <div>
          <h2 className="font-heading font-bold text-lg">{isEdit ? 'Editar produto' : 'Novo produto'}</h2>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-border p-5 space-y-5">
        {/* Basic info */}
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <Label className="text-sm font-semibold mb-1.5 block">Nome do produto *</Label>
            <Input value={form.name} onChange={(e) => handleNameChange(e.target.value)} placeholder="Ex: Vestido Floral Infantil" className="rounded-xl" />
          </div>
          <div>
            <Label className="text-sm font-semibold mb-1.5 block">Slug (URL)</Label>
            <Input value={form.slug} onChange={(e) => set('slug', e.target.value)} placeholder="vestido-floral-infantil" className="rounded-xl text-sm" />
          </div>
          <div>
            <Label className="text-sm font-semibold mb-1.5 block">Marca</Label>
            <Input value={form.brand} onChange={(e) => set('brand', e.target.value)} placeholder="Ex: Malwee Kids" className="rounded-xl" />
          </div>
          <div>
            <Label className="text-sm font-semibold mb-1.5 block">Categoria</Label>
            <Select value={form.category} onValueChange={(v) => set('category', v)}>
              <SelectTrigger className="rounded-xl"><SelectValue placeholder="Selecione" /></SelectTrigger>
              <SelectContent>{CATEGORIES.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
            </Select>
          </div>
          <div>
            <Label className="text-sm font-semibold mb-1.5 block">Gênero</Label>
            <Select value={form.gender} onValueChange={(v) => set('gender', v)}>
              <SelectTrigger className="rounded-xl"><SelectValue placeholder="Selecione" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="Menina">Menina</SelectItem>
                <SelectItem value="Menino">Menino</SelectItem>
                <SelectItem value="Unissex">Unissex</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label className="text-sm font-semibold mb-1.5 block">Faixa etária</Label>
            <Select value={form.age_range} onValueChange={(v) => set('age_range', v)}>
              <SelectTrigger className="rounded-xl"><SelectValue placeholder="Selecione" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="Bebê">Bebê</SelectItem>
                <SelectItem value="Infantil">Infantil</SelectItem>
                <SelectItem value="Teen">Teen</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div>
          <Label className="text-sm font-semibold mb-1.5 block">Descrição curta</Label>
          <Textarea value={form.short_description} onChange={(e) => set('short_description', e.target.value)} placeholder="Resumo do produto..." className="rounded-xl resize-none" rows={2} />
        </div>
        <div>
          <Label className="text-sm font-semibold mb-1.5 block">Descrição completa</Label>
          <Textarea value={form.full_description} onChange={(e) => set('full_description', e.target.value)} placeholder="Descrição detalhada do produto..." className="rounded-xl resize-none" rows={4} />
        </div>

        {/* Prices */}
        <div className="grid grid-cols-3 gap-4">
          <div>
            <Label className="text-sm font-semibold mb-1.5 block">Preço *</Label>
            <Input type="number" step="0.01" value={form.price} onChange={(e) => set('price', e.target.value)} placeholder="0,00" className="rounded-xl" />
          </div>
          <div>
            <Label className="text-sm font-semibold mb-1.5 block">Preço promocional</Label>
            <Input type="number" step="0.01" value={form.promotional_price} onChange={(e) => set('promotional_price', e.target.value)} placeholder="0,00" className="rounded-xl" />
          </div>
          <div>
            <Label className="text-sm font-semibold mb-1.5 block">Estoque</Label>
            <Input type="number" value={form.stock} onChange={(e) => set('stock', e.target.value)} placeholder="0" className="rounded-xl" />
          </div>
        </div>

        {/* Images */}
        <div>
          <Label className="text-sm font-semibold mb-2 block">Imagens</Label>
          <div className="flex gap-2 mb-2">
            <Input value={imageInput} onChange={(e) => setImageInput(e.target.value)} placeholder="URL da imagem..." className="rounded-xl flex-1 text-sm" onKeyDown={(e) => e.key === 'Enter' && addImage()} />
            <Button type="button" onClick={addImage} variant="outline" className="rounded-xl gap-1 flex-shrink-0"><Plus className="w-4 h-4" /></Button>
            <label className="cursor-pointer">
              <input type="file" accept="image/*" onChange={handleUpload} className="hidden" />
              <Button type="button" variant="outline" className="rounded-xl gap-1 flex-shrink-0" asChild>
                <span><Upload className="w-4 h-4" /></span>
              </Button>
            </label>
          </div>
          {form.images.length > 0 && (
            <div className="flex gap-2 flex-wrap">
              {form.images.map((img, i) => (
                <div key={i} className="relative w-16 h-16 rounded-xl overflow-hidden border border-border group">
                  <img src={img} alt="" className="w-full h-full object-cover" onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=60&h=60&fit=crop'; }} />
                  <button onClick={() => removeImage(i)} className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                    <X className="w-4 h-4 text-white" />
                  </button>
                  {i === 0 && <span className="absolute bottom-0 left-0 right-0 text-center text-white text-[9px] font-bold bg-primary/80 py-0.5">Principal</span>}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Sizes */}
        <div>
          <Label className="text-sm font-semibold mb-2 block">Tamanhos disponíveis</Label>
          <div className="flex flex-wrap gap-2">
            {SIZES.map((s) => (
              <button key={s} type="button" onClick={() => toggleSize(s)} className={`px-3 py-1.5 rounded-xl text-xs font-semibold border-2 transition-all ${form.sizes.includes(s) ? 'border-primary bg-primary/10 text-primary' : 'border-border hover:border-primary'}`}>{s}</button>
            ))}
          </div>
        </div>

        {/* Colors */}
        <div>
          <Label className="text-sm font-semibold mb-2 block">Cores disponíveis</Label>
          <div className="flex flex-wrap gap-2">
            {COLORS.map((c) => (
              <button key={c} type="button" onClick={() => toggleColor(c)} className={`px-3 py-1.5 rounded-xl text-xs font-semibold border-2 transition-all ${form.colors.includes(c) ? 'border-primary bg-primary/10 text-primary' : 'border-border hover:border-primary'}`}>{c}</button>
            ))}
          </div>
        </div>

        {/* Flags */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2 border-t border-border">
          {[
            { key: 'is_active', label: 'Produto ativo' },
            { key: 'is_featured', label: 'Destaque' },
            { key: 'is_promotion', label: 'Promoção' },
            { key: 'is_new', label: 'Novo' },
          ].map(({ key, label }) => (
            <div key={key} className="flex items-center gap-2">
              <Switch checked={form[key]} onCheckedChange={(v) => set(key, v)} />
              <Label className="text-sm cursor-pointer">{label}</Label>
            </div>
          ))}
        </div>

        <div className="flex gap-3 pt-2">
          <Button variant="outline" onClick={onCancel} className="flex-1 rounded-xl">Cancelar</Button>
          <Button onClick={handleSave} disabled={loading} className="flex-1 rounded-xl bg-primary text-white">
            {loading ? <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> : isEdit ? 'Salvar alterações' : 'Criar produto'}
          </Button>
        </div>
      </div>
    </div>
  );
}