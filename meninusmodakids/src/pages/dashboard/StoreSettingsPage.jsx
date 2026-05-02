import React, { useState, useEffect } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Save } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';

export default function StoreSettingsPage() {
  const queryClient = useQueryClient();
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    store_name: 'Meninus Moda Kids',
    slogan: 'Moda infantil com estilo, conforto e diversão.',
    whatsapp: '',
    instagram: 'meninusmodakids',
    address: '',
    opening_hours: '',
    logo_url: '',
    banner_url: '',
    home_title: 'Looks infantis para todas as fases, do bebê ao teen',
    home_subtitle: '',
    footer_text: '© Meninus Moda Kids - Todos os direitos reservados',
    exchange_policy: '',
  });
  const [settingsId, setSettingsId] = useState(null);

  const { data: settings } = useQuery({
    queryKey: ['admin-store-settings'],
    queryFn: () => base44.entities.StoreSettings.list(),
  });

  useEffect(() => {
    if (settings?.length > 0) {
      const s = settings[0];
      setSettingsId(s.id);
      setForm(f => ({
        ...f,
        ...Object.fromEntries(Object.entries(s).filter(([_, v]) => v !== null && v !== undefined)),
      }));
    }
  }, [settings]);

  const set = (field, value) => setForm(f => ({ ...f, [field]: value }));

  const handleSave = async () => {
    setSaving(true);
    if (settingsId) {
      await base44.entities.StoreSettings.update(settingsId, form);
    } else {
      const created = await base44.entities.StoreSettings.create(form);
      setSettingsId(created.id);
    }
    queryClient.invalidateQueries({ queryKey: ['store-settings'] });
    queryClient.invalidateQueries({ queryKey: ['admin-store-settings'] });
    toast.success('Configurações salvas!');
    setSaving(false);
  };

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-heading font-bold">Configurações da Loja</h1>
        <p className="text-sm text-muted-foreground">Personalize as informações do seu site</p>
      </div>

      <div className="bg-card rounded-2xl border p-6 space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div><Label>Nome da loja</Label><Input value={form.store_name} onChange={e => set('store_name', e.target.value)} className="mt-1 rounded-xl" /></div>
          <div><Label>Slogan</Label><Input value={form.slogan} onChange={e => set('slogan', e.target.value)} className="mt-1 rounded-xl" /></div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div><Label>WhatsApp (com DDI, sem +)</Label><Input value={form.whatsapp} onChange={e => set('whatsapp', e.target.value)} className="mt-1 rounded-xl" placeholder="5511999999999" /></div>
          <div><Label>Instagram (sem @)</Label><Input value={form.instagram} onChange={e => set('instagram', e.target.value)} className="mt-1 rounded-xl" /></div>
        </div>
        <div><Label>Endereço</Label><Input value={form.address} onChange={e => set('address', e.target.value)} className="mt-1 rounded-xl" /></div>
        <div><Label>Horário de funcionamento</Label><Input value={form.opening_hours} onChange={e => set('opening_hours', e.target.value)} className="mt-1 rounded-xl" /></div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div><Label>URL do Logo</Label><Input value={form.logo_url} onChange={e => set('logo_url', e.target.value)} className="mt-1 rounded-xl" /></div>
          <div><Label>URL do Banner</Label><Input value={form.banner_url} onChange={e => set('banner_url', e.target.value)} className="mt-1 rounded-xl" /></div>
        </div>
        <div><Label>Título da Home</Label><Input value={form.home_title} onChange={e => set('home_title', e.target.value)} className="mt-1 rounded-xl" /></div>
        <div><Label>Subtítulo da Home</Label><Textarea value={form.home_subtitle} onChange={e => set('home_subtitle', e.target.value)} className="mt-1 rounded-xl" rows={2} /></div>
        <div><Label>Texto do rodapé</Label><Input value={form.footer_text} onChange={e => set('footer_text', e.target.value)} className="mt-1 rounded-xl" /></div>
        <div><Label>Política de troca</Label><Textarea value={form.exchange_policy} onChange={e => set('exchange_policy', e.target.value)} className="mt-1 rounded-xl" rows={4} /></div>

        <div className="flex justify-end pt-4 border-t">
          <Button onClick={handleSave} disabled={saving} className="rounded-xl">
            <Save className="w-4 h-4 mr-2" /> {saving ? 'Salvando...' : 'Salvar Configurações'}
          </Button>
        </div>
      </div>
    </div>
  );
}