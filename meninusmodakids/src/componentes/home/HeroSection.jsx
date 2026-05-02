import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle, Baby, Shirt, Star, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useStoreSettings } from '@/lib/useStoreSettings';
import { motion } from 'framer-motion';

const floatingCards = [
  { text: '0 a 18 anos', icon: Baby, delay: 0.4, className: 'top-[15%] left-[5%] md:left-[8%]' },
  { text: 'Meninos e Meninas', icon: Shirt, delay: 0.6, className: 'top-[10%] right-[5%] md:right-[12%]' },
  { text: 'Conforto e estilo', icon: Star, delay: 0.8, className: 'bottom-[20%] left-[3%] md:left-[10%]' },
  { text: 'Novidades toda semana', icon: Sparkles, delay: 1.0, className: 'bottom-[15%] right-[3%] md:right-[8%]' },
];

export default function HeroSection() {
  const { settings } = useStoreSettings();

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-secondary/40 via-background to-background">
      {/* Decorative blobs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-accent/30 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-16 md:py-24 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center lg:text-left"
          >
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6"
            >
              <Sparkles className="w-4 h-4" />
              Moda infantil com amor
            </motion.div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.5rem] font-heading font-bold text-foreground leading-tight mb-6">
              {settings.home_title || 'Looks infantis para todas as fases, do bebê ao teen'}
            </h1>

            <p className="text-base md:text-lg text-muted-foreground leading-relaxed mb-8 max-w-xl mx-auto lg:mx-0">
              {settings.home_subtitle || 'Na Meninus Moda Kids você encontra moda infantil com conforto, estilo e aquele toque de diversão que combina com a infância.'}
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
              <Button asChild size="lg" className="rounded-xl text-base px-8 shadow-lg shadow-primary/20">
                <Link to="/vitrine">
                  Ver Vitrine <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="rounded-xl text-base px-8">
                <a href={`https://wa.me/${settings.whatsapp}`} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="w-5 h-5 mr-2" />
                  Falar no WhatsApp
                </a>
              </Button>
            </div>
          </motion.div>

          {/* Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="relative w-full aspect-square max-w-lg mx-auto">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-secondary to-accent/40 rounded-[3rem] rotate-3" />
              <img
                src="https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?w=600&h=600&fit=crop&crop=faces"
                alt="Crianças com looks estilosos"
                className="relative z-10 w-full h-full object-cover rounded-[2.5rem] shadow-2xl"
              />
            </div>

            {/* Floating cards */}
            {floatingCards.map((card, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: card.delay }}
                className={`absolute ${card.className} z-20 hidden xl:block animate-float-slow`}
                style={{ animationDelay: `${i * 0.5}s` }}
              >
                <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg px-4 py-2.5 flex items-center gap-2 border border-border/50">
                  <card.icon className="w-4 h-4 text-primary" />
                  <span className="text-xs font-medium text-foreground whitespace-nowrap">{card.text}</span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}