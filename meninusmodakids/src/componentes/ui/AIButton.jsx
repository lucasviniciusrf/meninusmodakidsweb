import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, X } from 'lucide-react';

export default function AIButton() {
  const [tooltip, setTooltip] = useState(true);

  setTimeout(() => setTooltip(false), 5000);

  return (
    <div className="fixed bottom-24 right-6 z-40 flex flex-col items-end gap-2">
      {tooltip && (
        <div className="bg-white text-foreground text-xs font-semibold px-3 py-2 rounded-xl shadow-lg border border-primary/20 max-w-[180px] text-center animate-float-slow">
          ✨ Precisa de ajuda com o look?
          <button onClick={() => setTooltip(false)} className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-muted rounded-full flex items-center justify-center">
            <X className="w-2.5 h-2.5" />
          </button>
        </div>
      )}
      <Link
        to="/ia-kids"
        className="w-14 h-14 bg-gradient-to-br from-purple-500 to-pink-500 text-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all hover:scale-110 group"
        title="Assistente IA Meninus"
      >
        <Sparkles className="w-6 h-6" />
        <span className="absolute right-16 bg-white text-foreground text-xs font-semibold px-3 py-1.5 rounded-xl shadow-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
          IA da Meninus
        </span>
      </Link>
    </div>
  );
}