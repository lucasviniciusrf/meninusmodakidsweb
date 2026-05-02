import { useState, useRef, useEffect } from 'react';
import { Send, Sparkles, MessageCircle, RefreshCw, ArrowRight } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import { useStoreSettings } from '@/lib/useStoreSettings';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const SUGGESTIONS = [
  'Look para aniversário de menina 🎂',
  'Roupa confortável para o dia a dia',
  'Presente para bebê recém-nascido 👶',
  'Teen moderna e despojada',
  'Conjunto de verão para menino',
  'Roupa elegante para criança de 7 anos',
];

export default function IAKids() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const { settings } = useStoreSettings();
  const { data: products = [] } = useQuery({
    queryKey: ['active-products-ai'],
    queryFn: () => base44.entities.Product.filter({ is_active: true }, '-created_date', 100),
  });

  useEffect(() => {
    if (messages.length === 0) {
      setMessages([{
        role: 'assistant',
        content: `Olá! Sou a Consultora de Estilo Meninus. ✨\n\nConto com todo o catálogo da loja para sugerir looks perfeitos — por idade, ocasião, tamanho e preferência.\n\nComo posso te ajudar hoje?`,
      }]);
    }
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async (text) => {
    const userMsg = text || input.trim();
    if (!userMsg || loading) return;
    setInput('');
    setMessages((prev) => [...prev, { role: 'user', content: userMsg }]);
    setLoading(true);

    try {
      const productList = products.slice(0, 30).map((p) =>
        `- ${p.name} | ${p.category || ''} | ${p.gender || ''} | ${p.age_range || ''} | R$${(p.promotional_price || p.price || 0).toFixed(2)} | Tamanhos: ${(p.sizes || []).join(', ')} | ${(p.stock || 0) > 0 ? 'Disponível' : 'Indisponível'}`
      ).join('\n');

      const prompt = `Você é a "Consultora de Estilo Meninus" — uma especialista sofisticada, acolhedora e experiente em moda infantil da boutique "Meninus Moda Kids". Responda sempre em Português do Brasil.

PERFIL:
- Tom elegante, caloroso e direto. Sem excessos de emojis.
- Recomende APENAS produtos da lista abaixo com estoque disponível.
- Nunca invente produtos fora da lista.
- Se não houver produto adequado, sugira falar no WhatsApp: ${settings.whatsapp || ''}.
- Respostas concisas: máximo 3 parágrafos.
- Mencione produtos pelo nome exato quando recomendar.

CATÁLOGO:
${productList || 'Catálogo temporariamente indisponível.'}

HISTÓRICO:
${messages.slice(-4).map((m) => `${m.role === 'user' ? 'Cliente' : 'Consultora'}: ${m.content}`).join('\n')}

SOLICITAÇÃO: ${userMsg}`;

      const response = await base44.integrations.Core.InvokeLLM({ prompt });
      setMessages((prev) => [...prev, { role: 'assistant', content: response }]);
    } catch {
      setMessages((prev) => [...prev, { role: 'assistant', content: 'Ops! Um probleminha aqui. Mas pode falar com a gente direto pelo WhatsApp — respondemos rapidinho! 💬' }]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); }
  };

  return (
    <div className="min-h-screen bg-background pt-20">
      <div className="max-w-3xl mx-auto px-5 sm:px-8 py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10"
        >
          <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground font-body mb-3">Tecnologia & Moda</p>
          <h1 className="font-heading text-5xl sm:text-6xl text-foreground leading-tight mb-3">
            Consultora de<br /><span className="italic text-primary">Estilo Meninus</span>
          </h1>
          <p className="font-body text-muted-foreground max-w-md">
            Recomendações personalizadas baseadas nos produtos reais da vitrine. Para cada fase, cada ocasião.
          </p>
        </motion.div>

        {/* Suggestions */}
        {messages.length <= 1 && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mb-6"
          >
            <p className="text-xs font-body text-muted-foreground mb-3 uppercase tracking-wider">Sugestões</p>
            <div className="flex flex-wrap gap-2">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  onClick={() => sendMessage(s)}
                  className="px-4 py-2 rounded-full border border-border text-sm font-body text-muted-foreground hover:border-foreground/40 hover:text-foreground transition-all"
                >
                  {s}
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {/* Chat */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="bg-card border border-border rounded-2xl overflow-hidden"
        >
          {/* Top bar */}
          <div className="flex items-center gap-3 px-5 py-4 border-b border-border">
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <div>
              <p className="text-sm font-body font-medium text-foreground">Consultora Meninus</p>
              <p className="text-[11px] text-muted-foreground font-body">Especialista em moda kids</p>
            </div>
            <div className="ml-auto flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-400" />
              <span className="text-[11px] font-body text-muted-foreground">Online</span>
            </div>
          </div>

          {/* Messages */}
          <div className="h-[420px] sm:h-[520px] overflow-y-auto px-5 py-5 space-y-5">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} gap-3`}>
                {msg.role === 'assistant' && (
                  <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-1">
                    <Sparkles className="w-3.5 h-3.5 text-primary" />
                  </div>
                )}
                <div className={`max-w-[82%] rounded-2xl px-4 py-3 text-sm font-body leading-relaxed whitespace-pre-wrap ${
                  msg.role === 'user'
                    ? 'bg-foreground text-background rounded-tr-sm'
                    : 'bg-muted text-foreground rounded-tl-sm'
                }`}>
                  {msg.content}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex gap-3">
                <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Sparkles className="w-3.5 h-3.5 text-primary" />
                </div>
                <div className="bg-muted rounded-2xl rounded-tl-sm px-4 py-3.5">
                  <div className="flex gap-1.5">
                    {[0, 1, 2].map((i) => (
                      <div key={i} className="w-1.5 h-1.5 bg-muted-foreground/40 rounded-full animate-bounce" style={{ animationDelay: `${i * 0.15}s` }} />
                    ))}
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="border-t border-border px-5 py-4">
            <div className="flex gap-2">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Descreva o que você precisa..."
                className="rounded-full flex-1 font-body text-sm border-border h-10"
                disabled={loading}
              />
              <button
                onClick={() => sendMessage()}
                disabled={!input.trim() || loading}
                className="w-10 h-10 rounded-full bg-foreground text-background flex items-center justify-center hover:bg-primary transition-colors disabled:opacity-40 disabled:cursor-not-allowed flex-shrink-0"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
            <div className="flex items-center justify-between mt-3">
              <p className="text-[11px] font-body text-muted-foreground">Baseado nos produtos reais da vitrine</p>
              <button
                onClick={() => setMessages([])}
                className="flex items-center gap-1 text-[11px] font-body text-muted-foreground hover:text-foreground transition-colors"
              >
                <RefreshCw className="w-3 h-3" /> Nova conversa
              </button>
            </div>
          </div>
        </motion.div>

        {/* Links */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Link to="/vitrine">
            <div className="p-5 rounded-2xl border border-border hover:border-foreground/30 transition-all group cursor-pointer">
              <p className="font-body font-medium text-sm text-foreground mb-1">Explorar vitrine</p>
              <p className="text-xs font-body text-muted-foreground mb-3">Veja todos os produtos da coleção</p>
              <span className="flex items-center gap-1 text-xs font-body text-primary group-hover:gap-2 transition-all">
                Ver coleção <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </Link>
          <a href={`https://wa.me/${settings.whatsapp?.replace(/\D/g, '')}`} target="_blank" rel="noreferrer">
            <div className="p-5 rounded-2xl border border-border hover:border-green-300 hover:bg-green-50/50 transition-all group cursor-pointer">
              <p className="font-body font-medium text-sm text-foreground mb-1">Atendimento humano</p>
              <p className="text-xs font-body text-muted-foreground mb-3">Prefere falar com nossa equipe?</p>
              <span className="flex items-center gap-1 text-xs font-body text-green-600 group-hover:gap-2 transition-all">
                <MessageCircle className="w-3.5 h-3.5" /> WhatsApp
              </span>
            </div>
          </a>
        </div>
      </div>
    </div>
  );
}