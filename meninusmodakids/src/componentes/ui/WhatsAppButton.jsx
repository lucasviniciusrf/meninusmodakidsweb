import { MessageCircle } from 'lucide-react';
import { useStoreSettings } from '@/lib/useStoreSettings';

export default function WhatsAppButton() {
  const { settings } = useStoreSettings();
  if (!settings.whatsapp) return null;

  const phone = settings.whatsapp.replace(/\D/g, '');
  const message = encodeURIComponent('Olá! Vim pelo site da Meninus Moda Kids e gostaria de saber mais sobre os produtos. 😊');

  return (
    <a
      href={`https://wa.me/${phone}?text=${message}`}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-6 left-6 z-40 w-14 h-14 bg-green-500 hover:bg-green-600 text-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all hover:scale-110 group"
      title="Falar no WhatsApp"
    >
      <MessageCircle className="w-7 h-7" />
      <span className="absolute left-16 bg-white text-foreground text-xs font-semibold px-3 py-1.5 rounded-xl shadow-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
        Falar no WhatsApp
      </span>
    </a>
  );
}