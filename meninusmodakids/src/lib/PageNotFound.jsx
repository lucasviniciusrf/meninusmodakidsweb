import { Link } from 'react-router-dom';
import { Home, ShoppingBag, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function PageNotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 flex flex-col items-center justify-center px-4 text-center">
      <div className="text-8xl mb-6 animate-float">👗</div>
      <h1 className="font-heading font-bold text-6xl text-primary mb-2">404</h1>
      <h2 className="font-heading font-bold text-2xl text-foreground mb-3">Página não encontrada</h2>
      <p className="text-muted-foreground max-w-md mb-8 leading-relaxed">
        Ops! Esse look não existe no nosso guarda-roupa virtual. Que tal explorar nossa vitrine e encontrar algo incrível?
      </p>
      <div className="flex flex-wrap gap-3 justify-center">
        <Link to="/">
          <Button size="lg" className="rounded-2xl bg-primary hover:bg-primary/90 text-white gap-2">
            <Home className="w-5 h-5" />
            Ir para o início
          </Button>
        </Link>
        <Link to="/vitrine">
          <Button size="lg" variant="outline" className="rounded-2xl border-primary text-primary hover:bg-primary/5 gap-2">
            <ShoppingBag className="w-5 h-5" />
            Ver vitrine
          </Button>
        </Link>
      </div>
    </div>
  );
}