import { Link } from 'react-router-dom';
import { ArrowLeft, RefreshCw, CheckCircle, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useStoreSettings } from '@/lib/useStoreSettings';

export default function ExchangePolicy() {
  const { settings } = useStoreSettings();
  const policy = settings.exchange_policy || `A troca pode ser realizada em até 7 dias após a compra, mediante apresentação da nota fiscal e produto sem uso.

CONDIÇÕES PARA TROCA:
• Produto sem sinais de uso
• Embalagem original preservada
• Etiquetas intactas
• Nota fiscal ou comprovante de compra

NÃO ACEITAMOS TROCAS DE:
• Produtos com sinais de uso
• Produtos sem etiqueta
• Produtos após 7 dias da compra

COMO SOLICITAR:
Entre em contato pelo WhatsApp com foto do produto e o motivo da troca. Nossa equipe responderá em breve!`;

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <Link to="/">
          <Button variant="ghost" size="sm" className="rounded-xl gap-1 text-muted-foreground mb-6">
            <ArrowLeft className="w-4 h-4" /> Voltar
          </Button>
        </Link>
        <div className="bg-white rounded-3xl border border-border p-8 shadow-sm">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center">
              <RefreshCw className="w-6 h-6 text-primary" />
            </div>
            <div>
              <Badge className="mb-1 bg-primary/10 text-primary border-primary/20 rounded-full">Política da loja</Badge>
              <h1 className="font-heading font-bold text-2xl text-foreground">Política de Troca</h1>
            </div>
          </div>
          <div className="prose prose-sm max-w-none text-muted-foreground whitespace-pre-wrap leading-relaxed">
            {policy}
          </div>
          <div className="mt-8 p-4 bg-green-50 rounded-2xl border border-green-100">
            <p className="text-sm text-foreground font-semibold mb-2 flex items-center gap-2">
              <MessageCircle className="w-4 h-4 text-green-500" />
              Dúvidas sobre trocas? Fale conosco!
            </p>
            <a href={`https://wa.me/${settings.whatsapp?.replace(/\D/g, '')}`} target="_blank" rel="noreferrer">
              <Button size="sm" className="rounded-xl bg-green-500 hover:bg-green-600 text-white gap-1.5">
                <MessageCircle className="w-4 h-4" />
                WhatsApp
              </Button>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}