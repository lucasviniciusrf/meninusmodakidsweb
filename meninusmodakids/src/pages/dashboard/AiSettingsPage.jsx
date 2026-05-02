import React, { useState, useEffect } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Save, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { toast } from 'sonner';

export default function AiSettingsPage() {
  const queryClient = useQueryClient();
  const [saving, setSaving] = useState(false);
  const [settingsId, setSettingsId] = useState(null);
  const [form, setForm] = useState({
    enabled: true,
    assistant_name: 'Assistente Meninus',
    welcome_message: 'Olá! 👋 Eu sou a Assistente Meninus! Posso te ajudar a escolher looks incríveis para os pequenos.',
    tone: 'Simpática, acolhedora, objetiva e carinhosa. Use linguagem leve adequada para público infantil.',
    rules: 'Nunca invente produtos. Recomende apenas produtos ativos da loja. Sempre reforce que a confirmação final é pelo WhatsApp.',
    faq: '',
  });

  const { data: settings } = useQuery({
    queryKey: ['admin-ai-settings'],
    queryFn: () => base44.entities.AiSettings.list(),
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
      await base44.entities.AiSettings.update(settingsId, form);
    } else {
      const created = await base44.entities.AiSettings.create(form);
      setSettingsId(created.id);
    }
    queryClient.invalidateQueries({ queryKey: ['admin-ai-settings'] });
    toast.success('Configurações da IA salvas!');
    setSaving(false);
  };

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-heading font-bold flex items-center gap-2">
          <Sparkles className="w-6 h-6 text-primary" /> IA da Loja
        </h1>
        <p className="text-sm text-muted-foreground">Configure a assistente virtual da sua loja</p>
      </div>

      <div className="bg-card rounded-2xl border p-6 space-y-5">
        <div className="flex items-center gap-3">
          <Switch checked={form.enabled} onCheckedChange={v => set('enabled', v)} />
          <Label className="text-base font-medium">IA Ativada</Label>
        </div>

        <div><Label>Nome da assistente</Label><Input value={form.assistant_name} onChange={e => set('assistant_name', e.target.value)} className="mt-1 rounded-xl" /></div>
        <div><Label>Mensagem de boas-vindas</Label><Textarea value={form.welcome_message} onChange={e => set('welcome_message', e.target.value)} className="mt-1 rounded-xl" rows={3} /></div>
        <div><Label>Tom de voz</Label><Textarea value={form.tone} onChange={e => set('tone', e.target.value)} className="mt-1 rounded-xl" rows={2} /></div>
        <div><Label>Regras de atendimento</Label><Textarea value={form.rules} onChange={e => set('rules', e.target.value)} className="mt-1 rounded-xl" rows={3} /></div>
        <div><Label>Perguntas frequentes</Label><Textarea value={form.faq} onChange={e => set('faq', e.target.value)} className="mt-1 rounded-xl" rows={4} placeholder="Pergunta: Resposta (uma por linha)" /></div>

        <div className="flex justify-end pt-4 border-t">
          <Button onClick={handleSave} disabled={saving} className="rounded-xl">
            <Save className="w-4 h-4 mr-2" /> {saving ? 'Salvando...' : 'Salvar Configurações'}
          </Button>
        </div>
      </div>
    </div>
  );
}