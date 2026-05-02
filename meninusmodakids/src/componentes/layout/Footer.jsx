import { Link } from 'react-router-dom';
import { Instagram, MessageCircle, MapPin, Clock, ArrowUpRight } from 'lucide-react';
import { useStoreSettings } from '@/lib/useStoreSettings';

export default function Footer() {
  const { settings } = useStoreSettings();
  const whatsappLink = `https://wa.me/${settings.whatsapp?.replace(/\D/g, '')}`;

  return (
    <footer className="bg-foreground text-background">
      {/* Marquee strip */}
      <div className="border-b border-white/10 py-3 overflow-hidden">
        <div className="flex animate-marquee whitespace-nowrap">
          {Array(6).fill(null).map((_, i) => (
            <span key={i} className="text-xs font-body tracking-[0.2em] uppercase text-white/30 px-8">
              Meninus Moda Kids · Peças pequenas, histórias enormes · Moda infantil com identidade · 0 a 18 anos ·
            </span>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
          {/* Brand */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                <span className="text-white font-heading font-bold text-sm">M</span>
              </div>
              <div>
                <span className="font-heading font-semibold text-base text-white tracking-tight leading-none block">Meninus</span>
                <span className="text-[10px] text-white/40 font-body tracking-[0.12em] uppercase leading-tight block">Moda Kids</span>
              </div>
            </div>
            <p className="font-heading italic text-2xl text-white/70 leading-snug mb-6 max-w-xs">
              "A infância passa rápido. O estilo fica nas fotos, nos abraços e nas memórias."
            </p>
            <div className="flex gap-3">
              {settings.instagram && (
                <a
                  href={`https://instagram.com/${settings.instagram}`}
                  target="_blank"
                  rel="noreferrer"
                  className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center hover:border-primary hover:bg-primary/10 transition-all group"
                >
                  <Instagram className="w-4 h-4 text-white/50 group-hover:text-white transition-colors" />
                </a>
              )}
              {settings.whatsapp && (
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                  className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center hover:border-green-400 hover:bg-green-400/10 transition-all group"
                >
                  <MessageCircle className="w-4 h-4 text-white/50 group-hover:text-green-400 transition-colors" />
                </a>
              )}
            </div>
          </div>

          {/* Nav columns */}
          <div className="md:col-span-3">
            <p className="text-[10px] uppercase tracking-[0.18em] text-white/35 font-body mb-5">Explorar</p>
            <ul className="space-y-3">
              {[
                { label: 'Nova coleção', href: '/vitrine' },
                { label: 'Consultora IA', href: '/ia-kids' },
                { label: 'Carrinho', href: '/carrinho' },
                { label: 'Nossa história', href: '/#sobre' },
                { label: 'Política de troca', href: '/politica-de-troca' },
              ].map((link) => (
                <li key={link.href}>
                  <Link to={link.href} className="flex items-center gap-1.5 text-sm text-white/50 hover:text-white transition-colors group">
                    <span>{link.label}</span>
                    <ArrowUpRight className="w-3 h-3 opacity-0 -translate-y-0.5 group-hover:opacity-100 transition-all" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-[10px] uppercase tracking-[0.18em] text-white/35 font-body mb-5">Contato</p>
            <ul className="space-y-4">
              {settings.whatsapp && (
                <li>
                  <a href={whatsappLink} target="_blank" rel="noreferrer" className="flex items-start gap-3 text-sm text-white/50 hover:text-white transition-colors">
                    <MessageCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                    <span>WhatsApp · Atendimento carinhoso e rápido</span>
                  </a>
                </li>
              )}
              {settings.instagram && (
                <li>
                  <a href={`https://instagram.com/${settings.instagram}`} target="_blank" rel="noreferrer" className="flex items-start gap-3 text-sm text-white/50 hover:text-white transition-colors">
                    <Instagram className="w-4 h-4 mt-0.5 flex-shrink-0" />
                    <span>@{settings.instagram}</span>
                  </a>
                </li>
              )}
              {settings.address && (
                <li className="flex items-start gap-3 text-sm text-white/50">
                  <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <span>{settings.address}</span>
                </li>
              )}
              {settings.opening_hours && (
                <li className="flex items-start gap-3 text-sm text-white/50">
                  <Clock className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <span>{settings.opening_hours}</span>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-[11px] text-white/25 font-body">
            {settings.footer_text || '© 2025 Meninus Moda Kids — Todos os direitos reservados'}
          </p>
          <p className="text-[11px] text-white/25 font-body">
            Moda infantil com conceito, conforto e identidade
          </p>
        </div>
      </div>
    </footer>
  );
}