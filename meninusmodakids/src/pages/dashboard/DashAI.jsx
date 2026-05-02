import { useState, useEffect } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Save, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';

export default function DashAI() {
  const qc = useQueryClient();
  const [settingId, setSettingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    enabled: true,
    assistant_name: 'Assistente Meninus',
    welcome_message: 'Olá! Sou a Assistente Meninus! ✨ Como posso te ajudar a encontrar o look perfeito?',
    tone: 'Simpática e acolhedora',
    rules: 'Recomendar apenas produtos ativos do catálogo. Nunca inventar produtos. Sugerir o WhatsApp se não encontrar produto adequado.',
    faq: '',
  });

  const { data: aiList = [] } = useQuery({
    queryKey: ['ai-settings-admin'],
    queryFn: () => base44.entities.AiSettings.list(),
  });

  useEffect(() => {
    if (aiList.length > 0) {
      const s = aiList[0];
      setSettingId(s.id);
      setForm({
        enabled: s.enabled ?? true,
        assistant_name: s.assistant_name || 'Assistente Meninus',
        welcome_message: s.welcome_message || '',
        tone: s.tone || 'Simpática e acolhedora',
        rules: s.rules || '',
        faq: s.faq || '',
      });
    }
  }, [aiList]);

  const set = (key, val) => setForm((p) => ({ ...p, [key]: val }));

  const handleSave = async () => {
    setLoading(true);
    try {
      if (settingId) await base44.entities.AiSettings.update(settingId, form);
      else await base44.entities.AiSettings.create(form);
      qc.invalidateQueries(['ai-settings-admin']);
      toast.success('Configurações da IA salvas! ✅');
    } catch {
      toast.error('Erro ao salvar');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 max-w-3xl">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-heading font-bold text-lg flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-primary" />
            IA da Loja
          </h2>
          <p className="text-sm text-muted-foreground">Configure a assistente virtual</p>
        </div>
        <Button onClick={handleSave} disabled={loading} className="rounded-xl bg-primary text-white gap-2">
          <Save className="w-4 h-4" />
          Salvar
        </Button>
      </div>

      <div className="bg-white rounded-2xl border border-border p-5 space-y-4">
        <div className="flex items-center gap-3">
          <Switch checked={form.enabled} onCheckedChange={(v) => set('enabled', v)} />
          <div>
            <Label className="text-sm font-semibold cursor-pointer">Assistente IA ativada</Label>
            <p className="text-xs text-muted-foreground">{form.enabled ? 'A IA está ativa no site' : 'A IA está desativada'}</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-border p-5 space-y-4">
        <h3 className="font-heading font-bold text-sm text-muted-foreground uppercase tracking-wide">Identidade da IA</h3>
        <div>
          <Label className="text-sm font-semibold mb-1.5 block">Nome da assistente</Label>
          <Input value={form.assistant_name} onChange={(e) => set('assistant_name', e.target.value)} className="rounded-xl" placeholder="Assistente Meninus" />
        </div>
        <div>
          <Label className="text-sm font-semibold mb-1.5 block">Tom de voz</Label>
          <Select value={form.tone} onValueChange={(v) => set('tone', v)}>
            <SelectTrigger className="rounded-xl">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Simpática e acolhedora">Simpática e acolhedora</SelectItem>
              <SelectItem value="Profissional e objetiva">Profissional e objetiva</SelectItem>
              <SelectItem value="Divertida e animada">Divertida e animada</SelectItem>
              <SelectItem value="Carinhosa e maternal">Carinhosa e maternal</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label className="text-sm font-semibold mb-1.5 block">Mensagem de boas-vindas</Label>
          <Textarea value={form.welcome_message} onChange={(e) => set('welcome_message', e.target.value)} className="rounded-xl resize-none" rows={3} placeholder="Olá! Como posso te ajudar?" />
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-border p-5 space-y-4">
        <h3 className="font-heading font-bold text-sm text-muted-foreground uppercase tracking-wide">Regras de atendimento</h3>
        <Textarea
          value={form.rules}
          onChange={(e) => set('rules', e.target.value)}
          className="rounded-xl resize-none"
          rows={5}
          placeholder="Ex: Recomendar apenas produtos ativos. Nunca inventar produtos. Sugerir WhatsApp se não encontrar o produto ideal..."
        />
        <p className="text-xs text-muted-foreground">Essas regras guiam o comportamento da IA nas conversas com clientes.</p>
      </div>

      <div className="bg-white rounded-2xl border border-border p-5 space-y-4">
        <h3 className="font-heading font-bold text-sm text-muted-foreground uppercase tracking-wide">Perguntas frequentes (FAQ)</h3>
        <Textarea
          value={form.faq}
          onChange={(e) => set('faq', e.target.value)}
          className="rounded-xl resize-none"
          rows={6}
          placeholder="P: Como faço para trocar uma peça?&#10;R: Basta entrar em contato pelo WhatsApp em até 7 dias...&#10;&#10;P: Vocês fazem entregas?&#10;R: Sim! Trabalhamos com Correios e motoboy..."
        />
      </div>

      <Button onClick={handleSave} disabled={loading} size="lg" className="w-full rounded-xl bg-primary text-white gap-2">
        {loading ? <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <Save className="w-4 h-4" />}
        Salvar configurações da IA
      </Button>
    </div>
  );
}