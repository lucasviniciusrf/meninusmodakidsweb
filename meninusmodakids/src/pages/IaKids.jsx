import React, { useState, useRef, useEffect } from 'react';
import { Send, Sparkles, Loader2, ShoppingBag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { base44 } from '@/api/base44Client';
import ReactMarkdown from 'react-markdown';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function IaKids() {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: 'Olá! 👋 Eu sou a **Assistente Meninus**! Posso te ajudar a escolher looks incríveis para os pequenos. Me conta: qual a idade da criança, a ocasião e o estilo que você procura? 💜'
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;
    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setLoading(true);

    // Fetch active products for context
    let productsContext = '';
    try {
      const products = await base44.entities.Product.filter({ is_active: true }, '-created_date', 50);
      productsContext = products.map(p =>
        `- ${p.name} | Categoria: ${p.category} | Gênero: ${p.gender} | Faixa: ${p.age_range} | Preço: R$${p.promotional_price || p.price} | Tamanhos: ${p.sizes?.join(', ')} | Cores: ${p.colors?.join(', ')} | ${p.is_promotion ? 'EM PROMOÇÃO' : ''} | Estoque: ${p.stock}`
      ).join('\n');
    } catch (e) {}

    const prompt = `Você é a "Assistente Meninus", assistente virtual da loja Meninus Moda Kids, uma loja de moda infantil para bebês, crianças e teens (0 a 18 anos).

REGRAS:
- Seja simpática, acolhedora, objetiva e use linguagem leve e carinhosa.
- NUNCA invente produtos. Recomende APENAS produtos da lista abaixo.
- Se não encontrar produto ideal, sugira falar no WhatsApp.
- Ajude com: escolha de looks, tamanhos, combinações, ocasiões.
- Sempre reforce que a confirmação final é pelo WhatsApp.
- Não peça dados sensíveis. Linguagem adequada para público infantil.
- Se o produto estiver sem estoque (0), avise que pode estar indisponível.
- Use emojis com moderação.

PRODUTOS DISPONÍVEIS:
${productsContext || 'Nenhum produto cadastrado no momento.'}

CONVERSA:
${messages.map(m => `${m.role === 'user' ? 'Cliente' : 'Assistente'}: ${m.content}`).join('\n')}
Cliente: ${userMsg}

Responda como Assistente Meninus:`;

    const response = await base44.integrations.Core.InvokeLLM({ prompt });

    setMessages(prev => [...prev, { role: 'assistant', content: response }]);
    setLoading(false);
  };

  const suggestions = [
    'Tenho uma criança de 4 anos, o que sugere?',
    'Preciso de um look para aniversário',
    'Monte um look para menina',
    'Quais produtos estão em promoção?',
  ];

  return (
    <div className="min-h-[calc(100vh-4rem)] flex flex-col max-w-3xl mx-auto px-4 sm:px-6 py-6">
      {/* Header */}
      <div className="text-center mb-6">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-3">
          <Sparkles className="w-4 h-4" />
          Assistente Meninus
        </div>
        <h1 className="text-xl md:text-2xl font-heading font-bold text-foreground">
          Encontre o look perfeito com nossa IA 🤖
        </h1>
        <p className="text-sm text-muted-foreground mt-1">Conte a idade, ocasião e estilo — a gente te ajuda!</p>
      </div>

      {/* Chat */}
      <div className="flex-1 overflow-y-auto space-y-4 mb-4 min-h-0">
        <AnimatePresence>
          {messages.map((msg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`max-w-[85%] rounded-2xl px-4 py-3 ${
                msg.role === 'user'
                  ? 'bg-primary text-primary-foreground rounded-br-sm'
                  : 'bg-card border rounded-bl-sm'
              }`}>
                {msg.role === 'user' ? (
                  <p className="text-sm">{msg.content}</p>
                ) : (
                  <ReactMarkdown className="text-sm prose prose-sm max-w-none [&>*:first-child]:mt-0 [&>*:last-child]:mb-0">
                    {msg.content}
                  </ReactMarkdown>
                )}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        {loading && (
          <div className="flex justify-start">
            <div className="bg-card border rounded-2xl rounded-bl-sm px-4 py-3">
              <Loader2 className="w-5 h-5 animate-spin text-primary" />
            </div>
          </div>
        )}
        <div ref={endRef} />
      </div>

      {/* Suggestions */}
      {messages.length <= 2 && (
        <div className="flex flex-wrap gap-2 mb-4">
          {suggestions.map((s, i) => (
            <button
              key={i}
              onClick={() => { setInput(s); }}
              className="text-xs px-3 py-1.5 rounded-full bg-secondary text-secondary-foreground hover:bg-primary/10 hover:text-primary transition-colors"
            >
              {s}
            </button>
          ))}
        </div>
      )}

      {/* Input */}
      <div className="flex gap-2">
        <Input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleSend()}
          placeholder="Digite sua pergunta..."
          className="rounded-xl"
          disabled={loading}
        />
        <Button onClick={handleSend} disabled={loading || !input.trim()} className="rounded-xl px-4">
          <Send className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}