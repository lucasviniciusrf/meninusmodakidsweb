import { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Save, Upload } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';

export default function DashSettings() {
  const qc = useQueryClient();
  const [form, setForm] = useState({
    store_name: '', slogan: '', whatsapp: '', instagram: '', address: '',
    opening_hours: '', logo_url: '', banner_url: '', home_title: '', home_subtitle: '',
    footer_text: '', exchange_policy: '',
  });
  const [loading, setLoading] = useState(false);
  const [settingsId, setSettingsId] = useState(null);

  const { data: settingsList = [] } = useQuery({
    queryKey: ['store-settings-admin'],
    queryFn: () => base44.entities.StoreSettings.list(),
  });

  useEffect(() => {
    if (settingsList.length > 0) {
      const s = settingsList[0];
      setSettingsId(s.id);
      setForm({
        store_name: s.store_name || 'Meninus Moda Kids',
        slogan: s.slogan || 'Moda infantil com estilo, conforto e diversão.',
        whatsapp: s.whatsapp || '',
        instagram: s.instagram || '',
        address: s.address || '',
        opening_hours: s.opening_hours || '',
        logo_url: s.logo_url || '',
        banner_url: s.banner_url || '',
        home_title: s.home_title || '',
        home_subtitle: s.home_subtitle || '',
        footer_text: s.footer_text || '',
        exchange_policy: s.exchange_policy || '',
      });
    }
  }, [settingsList]);

  const set = (key, val) => setForm((p) => ({ ...p, [key]: val }));

  const handleSave = async () => {
    setLoading(true);
    try {
      if (settingsId) {
        await base44.entities.StoreSettings.update(settingsId, form);
      } else {
        await base44.entities.StoreSettings.create(form);
      }
      qc.invalidateQueries(['store-settings']);
      qc.invalidateQueries(['store-settings-admin']);
      toast.success('Configurações salvas! ✅');
    } catch {
      toast.error('Erro ao salvar');
    } finally {
      setLoading(false);
    }
  };

  const Field = ({ label, field, type = 'text', placeholder = '', multiline = false }) => (
    <div>
      <Label className="text-sm font-semibold mb-1.5 block">{label}</Label>
      {multiline ? (
        <Textarea value={form[field]} onChange={(e) => set(field, e.target.value)} placeholder={placeholder} className="rounded-xl resize-none" rows={4} />
      ) : (
        <Input type={type} value={form[field]} onChange={(e) => set(field, e.target.value)} placeholder={placeholder} className="rounded-xl" />
      )}
    </div>
  );

  return (
    <div className="space-y-6 max-w-3xl">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-heading font-bold text-lg">Configurações da Loja</h2>
          <p className="text-sm text-muted-foreground">Personalize sua loja</p>
        </div>
        <Button onClick={handleSave} disabled={loading} className="rounded-xl bg-primary text-white gap-2">
          {loading ? <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <Save className="w-4 h-4" />}
          Salvar
        </Button>
      </div>

      <div className="bg-white rounded-2xl border border-border p-5 space-y-4">
        <h3 className="font-heading font-bold text-sm text-muted-foreground uppercase tracking-wide">Informações básicas</h3>
        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="Nome da loja" field="store_name" placeholder="Meninus Moda Kids" />
          <Field label="Slogan" field="slogan" placeholder="Moda infantil com estilo..." />
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-border p-5 space-y-4">
        <h3 className="font-heading font-bold text-sm text-muted-foreground uppercase tracking-wide">Contato e redes sociais</h3>
        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="WhatsApp (com DDI)" field="whatsapp" placeholder="5511999999999" />
          <Field label="Instagram (sem @)" field="instagram" placeholder="meninusmodakids" />
          <Field label="Endereço" field="address" placeholder="Rua, número, cidade" />
          <Field label="Horário de funcionamento" field="opening_hours" placeholder="Seg-Sex 9h-18h" />
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-border p-5 space-y-4">
        <h3 className="font-heading font-bold text-sm text-muted-foreground uppercase tracking-wide">Textos da Home</h3>
        <Field label="Título principal" field="home_title" placeholder="Looks infantis para todas as fases..." />
        <Field label="Subtítulo" field="home_subtitle" multiline placeholder="Na Meninus Moda Kids você encontra..." />
        <Field label="Texto do rodapé" field="footer_text" placeholder="© Meninus Moda Kids..." />
      </div>

      <div className="bg-white rounded-2xl border border-border p-5 space-y-4">
        <h3 className="font-heading font-bold text-sm text-muted-foreground uppercase tracking-wide">Imagens</h3>
        <Field label="URL do Logo" field="logo_url" placeholder="https://..." />
        <Field label="URL do Banner" field="banner_url" placeholder="https://..." />
      </div>

      <div className="bg-white rounded-2xl border border-border p-5 space-y-4">
        <h3 className="font-heading font-bold text-sm text-muted-foreground uppercase tracking-wide">Política de Troca</h3>
        <Field label="" field="exchange_policy" multiline placeholder="Descreva a política de trocas da loja..." />
      </div>

      <Button onClick={handleSave} disabled={loading} size="lg" className="w-full rounded-xl bg-primary text-white gap-2">
        {loading ? <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <Save className="w-4 h-4" />}
        Salvar todas as configurações
      </Button>
    </div>
  );
}