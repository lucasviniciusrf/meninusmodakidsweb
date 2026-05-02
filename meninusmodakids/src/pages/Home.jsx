import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, MessageCircle, Sparkles, ArrowRight, ArrowUpRight } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import { useStoreSettings } from '@/lib/useStoreSettings';
import { motion, useInView } from 'framer-motion';
import ProductCard from '@/components/shared/ProductCard';

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }
  }),
};

const EDITORIAL_LOOKS = [
  { label: 'Para brincar', desc: 'Conforto que acompanha cada aventura', img: 'https://images.unsplash.com/photo-1471286174890-9c112ac9a8b9?w=600&h=800&fit=crop&q=80', cat: 'Conjuntos' },
  { label: 'Para celebrar', desc: 'Looks especiais para momentos únicos', img: 'https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?w=600&h=800&fit=crop&q=80', cat: 'Vestidos' },
  { label: 'Para crescer com estilo', desc: 'Identidade que evolui a cada fase', img: 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=600&h=800&fit=crop&q=80', cat: 'Teens' },
];

function Section({ children, className = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  return (
    <motion.section
      ref={ref}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      className={className}
    >
      {children}
    </motion.section>
  );
}

export default function Home() {
  const { settings } = useStoreSettings();
  const { data: featuredProducts = [] } = useQuery({
    queryKey: ['featured-products'],
    queryFn: () => base44.entities.Product.filter({ is_featured: true, is_active: true }, '-created_date', 6),
  });
  const { data: newProducts = [] } = useQuery({
    queryKey: ['new-products'],
    queryFn: () => base44.entities.Product.filter({ is_new: true, is_active: true }, '-created_date', 3),
  });

  const phone = settings.whatsapp?.replace(/\D/g, '') || '';
  const waLink = `https://wa.me/${phone}?text=${encodeURIComponent('Olá! Quero conhecer os produtos da Meninus Moda Kids ✨')}`;

  return (
    <div className="bg-background overflow-hidden">

      {/* ── HERO ── */}
      <section className="relative min-h-screen flex flex-col justify-center pt-20 pb-16 overflow-hidden grain-overlay">
        {/* Background texture blobs */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-blush/30" style={{ clipPath: 'polygon(20% 0%, 100% 0%, 100% 100%, 0% 100%)' }} />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-lavender/20 rounded-full blur-3xl" />
          <div className="absolute top-1/3 right-1/4 w-32 h-32 bg-sand/40 rounded-full blur-2xl" />
        </div>

        <div className="max-w-7xl mx-auto px-5 sm:px-8 w-full relative z-10">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
            {/* Left — copy */}
            <div>
              <motion.div
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="flex items-center gap-3 mb-8"
              >
                <span className="editorial-line" />
                <span className="text-xs font-body tracking-[0.18em] uppercase text-muted-foreground">Nova Coleção 2025</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="font-heading text-5xl sm:text-6xl lg:text-7xl xl:text-8xl leading-[0.92] text-foreground mb-6"
              >
                Moda<br />
                <span className="italic text-primary">pequena.</span><br />
                Presença<br />
                <span className="italic">gigante.</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.45 }}
                className="font-body text-base sm:text-lg text-muted-foreground max-w-md leading-relaxed mb-10"
              >
                Roupas para brincar, sonhar e aparecer nas melhores memórias. Do bebê ao teen — cada peça com conceito, conforto e identidade.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="flex flex-wrap gap-3"
              >
                <Link to="/vitrine">
                  <button className="flex items-center gap-2 px-7 py-3.5 bg-foreground text-background text-sm font-body font-medium rounded-full hover:bg-primary transition-all duration-300 group">
                    <ShoppingBag className="w-4 h-4" />
                    Conhecer coleção
                    <ArrowRight className="w-4 h-4 translate-x-0 group-hover:translate-x-1 transition-transform" />
                  </button>
                </Link>
                <a href={waLink} target="_blank" rel="noreferrer">
                  <button className="flex items-center gap-2 px-7 py-3.5 bg-transparent text-foreground text-sm font-body font-medium rounded-full border border-border hover:border-foreground/50 transition-all duration-300">
                    <MessageCircle className="w-4 h-4" />
                    Falar no WhatsApp
                  </button>
                </a>
              </motion.div>

              {/* Stats strip */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.9 }}
                className="flex gap-8 mt-14 pt-8 border-t border-border"
              >
                {[
                  { value: '0–18', label: 'anos' },
                  { value: '200+', label: 'peças' },
                  { value: '5+', label: 'anos de marca' },
                ].map((s) => (
                  <div key={s.label}>
                    <p className="font-heading text-2xl font-semibold text-foreground">{s.value}</p>
                    <p className="text-xs font-body text-muted-foreground tracking-wide">{s.label}</p>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Right — image composition */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              {/* Main image */}
              <div className="relative aspect-[3/4] max-w-sm mx-auto lg:max-w-full overflow-hidden rounded-2xl">
                <img
                  src="https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?w=700&h=900&fit=crop&q=85"
                  alt="Meninus Moda Kids"
                  className="w-full h-full object-cover"
                  onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=700&h=900&fit=crop&q=80'; }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/20 to-transparent" />
              </div>

              {/* Floating tag — top left */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -left-6 top-16 hidden sm:block"
              >
                <div className="bg-background border border-border rounded-xl px-4 py-3 shadow-md">
                  <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-body">Coleção</p>
                  <p className="font-heading text-base font-semibold text-foreground mt-0.5">Nova — 2025</p>
                </div>
              </motion.div>

              {/* Floating badge — bottom right */}
              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                className="absolute -right-4 bottom-20 hidden sm:block"
              >
                <div className="bg-primary text-white rounded-xl px-4 py-3 shadow-lg">
                  <p className="text-[10px] uppercase tracking-widest opacity-80 font-body">Identidade</p>
                  <p className="font-heading text-base font-semibold mt-0.5">Conforto + Estilo</p>
                </div>
              </motion.div>

              {/* Accent square */}
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-3/4 h-3/4 bg-sand/40 rounded-2xl -z-10" />
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <div className="w-px h-10 bg-gradient-to-b from-transparent to-muted-foreground/40" />
          <span className="text-[10px] tracking-widest uppercase text-muted-foreground/50 font-body">Scroll</span>
        </motion.div>
      </section>

      {/* ── MARQUEE ── */}
      <div className="border-y border-border py-3 overflow-hidden bg-muted/30">
        <div className="flex animate-marquee whitespace-nowrap">
          {Array(5).fill(null).map((_, i) => (
            <span key={i} className="text-xs font-body tracking-[0.18em] uppercase text-muted-foreground/60 px-8">
              Nova Coleção · Bebê ao Teen · Conforto e Identidade · Boutique Infantil · Entrega Especial · Feito com Carinho ·
            </span>
          ))}
        </div>
      </div>

      {/* ── NOVA COLEÇÃO — Assimétrico ── */}
      {newProducts.length > 0 && (
        <Section className="py-24 lg:py-32">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="flex items-end justify-between mb-14">
              <div>
                <motion.p variants={fadeUp} custom={0} className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground font-body mb-3">
                  Novidades
                </motion.p>
                <motion.h2 variants={fadeUp} custom={1} className="font-heading text-4xl sm:text-5xl lg:text-6xl text-foreground leading-tight">
                  Nova<br /><span className="italic text-primary">Coleção</span>
                </motion.h2>
              </div>
              <motion.div variants={fadeUp} custom={2}>
                <Link to="/vitrine" className="hidden sm:flex items-center gap-2 text-sm font-body text-muted-foreground hover:text-foreground transition-colors group">
                  Ver todas as peças
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </Link>
              </motion.div>
            </div>

            {/* Asymmetric grid */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
              {newProducts[0] && (
                <motion.div variants={fadeUp} custom={0} className="md:col-span-7">
                  <ProductCard product={newProducts[0]} featured />
                </motion.div>
              )}
              <div className="md:col-span-5 grid grid-rows-2 gap-4">
                {newProducts.slice(1, 3).map((p, i) => (
                  <motion.div key={p.id} variants={fadeUp} custom={i + 1}>
                    <ProductCard product={p} />
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </Section>
      )}

      {/* ── MANIFESTO ── */}
      <Section className="py-20 lg:py-28 bg-foreground grain-overlay overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid md:grid-cols-12 gap-10 items-center">
            <motion.div variants={fadeUp} custom={0} className="md:col-span-2 hidden md:flex flex-col items-center gap-4">
              <div className="w-px h-24 bg-white/15" />
              <span className="font-body text-[10px] tracking-[0.2em] uppercase text-white/30 writing-mode-vertical" style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}>
                Manifesto
              </span>
            </motion.div>
            <div className="md:col-span-10">
              <motion.p variants={fadeUp} custom={0} className="text-[10px] uppercase tracking-[0.2em] text-white/35 font-body mb-6">
                Nossa visão
              </motion.p>
              <motion.h2 variants={fadeUp} custom={1} className="font-heading text-3xl sm:text-4xl lg:text-5xl xl:text-6xl text-white leading-tight mb-8 max-w-3xl">
                "Roupa infantil também pode ter conceito, conforto e identidade."
              </motion.h2>
              <motion.p variants={fadeUp} custom={2} className="font-body text-base text-white/55 max-w-xl leading-relaxed mb-8">
                Peças pequenas, histórias enormes. Cada escolha é feita com cuidado — tecidos que abraçam, modelagens que libertam, cores que expressam. Porque a infância merece mais do que moda genérica.
              </motion.p>
              <motion.div variants={fadeUp} custom={3}>
                <Link to="/vitrine">
                  <button className="flex items-center gap-2 px-7 py-3.5 bg-white text-foreground text-sm font-body font-medium rounded-full hover:bg-primary hover:text-white transition-all duration-300 group">
                    Explorar coleção
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </Section>

      {/* ── DESTAQUES ── */}
      {featuredProducts.length > 0 && (
        <Section className="py-24 lg:py-32">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="flex items-end justify-between mb-14">
              <div>
                <motion.p variants={fadeUp} custom={0} className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground font-body mb-3">
                  Curadoria
                </motion.p>
                <motion.h2 variants={fadeUp} custom={1} className="font-heading text-4xl sm:text-5xl lg:text-6xl text-foreground">
                  Os <span className="italic text-primary">queridinhos</span>
                </motion.h2>
              </div>
              <motion.div variants={fadeUp} custom={2}>
                <Link to="/vitrine?destaque=true" className="hidden sm:flex items-center gap-2 text-sm font-body text-muted-foreground hover:text-foreground transition-colors group">
                  Ver todos
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </Link>
              </motion.div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3 sm:gap-4">
              {featuredProducts.map((p, i) => (
                <motion.div key={p.id} variants={fadeUp} custom={i}>
                  <ProductCard product={p} />
                </motion.div>
              ))}
            </div>
          </div>
        </Section>
      )}

      {/* ── EDITORIAL LOOKS ── */}
      <Section className="py-24 lg:py-32 bg-cream/60">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="mb-14">
            <motion.p variants={fadeUp} custom={0} className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground font-body mb-3">
              Por ocasião
            </motion.p>
            <motion.h2 variants={fadeUp} custom={1} className="font-heading text-4xl sm:text-5xl lg:text-6xl text-foreground">
              Escolhas <span className="italic text-primary">delicadas</span>
            </motion.h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {EDITORIAL_LOOKS.map((look, i) => (
              <motion.div key={look.label} variants={fadeUp} custom={i}>
                <Link to={`/vitrine?categoria=${encodeURIComponent(look.cat)}`} className="group block relative overflow-hidden rounded-2xl aspect-[3/4]">
                  <img
                    src={look.img}
                    alt={look.label}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=600&h=800&fit=crop'; }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <p className="font-heading text-2xl text-white mb-1">{look.label}</p>
                    <p className="text-xs font-body text-white/70">{look.desc}</p>
                    <div className="mt-3 flex items-center gap-1 text-white/80 text-xs font-body opacity-0 group-hover:opacity-100 transition-opacity translate-y-1 group-hover:translate-y-0 duration-300">
                      Explorar <ArrowUpRight className="w-3 h-3" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* ── IA ASSISTENTE ── */}
      <Section className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <motion.p variants={fadeUp} custom={0} className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground font-body mb-3">
                Tecnologia & Estilo
              </motion.p>
              <motion.h2 variants={fadeUp} custom={1} className="font-heading text-4xl sm:text-5xl lg:text-6xl text-foreground leading-tight mb-6">
                Sua<br />
                <span className="italic text-primary">consultora</span><br />
                de moda
              </motion.h2>
              <motion.p variants={fadeUp} custom={2} className="font-body text-base text-muted-foreground max-w-md leading-relaxed mb-8">
                A Consultora de Estilo Meninus entende o que você precisa — por idade, ocasião, tamanho e preferência. Recomendações reais, baseadas nos produtos da vitrine.
              </motion.p>

              <motion.div variants={fadeUp} custom={3} className="flex flex-wrap gap-2 mb-8">
                {['Look para aniversário', 'Roupa de passeio', 'Presente para bebê', 'Teen moderna'].map((tag) => (
                  <span key={tag} className="px-3 py-1.5 bg-muted text-muted-foreground rounded-full text-xs font-body border border-border">
                    {tag}
                  </span>
                ))}
              </motion.div>

              <motion.div variants={fadeUp} custom={4}>
                <Link to="/ia-kids">
                  <button className="flex items-center gap-2 px-7 py-3.5 bg-foreground text-background text-sm font-body font-medium rounded-full hover:bg-primary transition-all duration-300 group">
                    <Sparkles className="w-4 h-4" />
                    Falar com a Consultora
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </Link>
              </motion.div>
            </div>

            {/* Chat preview */}
            <motion.div variants={fadeUp} custom={1}>
              <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm">
                <div className="px-5 py-4 border-b border-border flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                    <Sparkles className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-body font-medium text-foreground">Consultora Meninus</p>
                    <p className="text-[11px] text-muted-foreground font-body">Especialista em moda kids</p>
                  </div>
                  <div className="ml-auto w-2 h-2 rounded-full bg-green-400" />
                </div>
                <div className="p-5 space-y-4">
                  <div className="flex gap-3">
                    <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-1">
                      <Sparkles className="w-3.5 h-3.5 text-primary" />
                    </div>
                    <div className="bg-muted rounded-xl rounded-tl-sm px-4 py-3 max-w-xs">
                      <p className="text-sm font-body text-foreground leading-relaxed">Olá! 💕 Para qual ocasião você está buscando um look?</p>
                    </div>
                  </div>
                  <div className="flex justify-end">
                    <div className="bg-primary rounded-xl rounded-tr-sm px-4 py-3 max-w-xs">
                      <p className="text-sm font-body text-white leading-relaxed">Festa de aniversário, menina de 5 anos</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-1">
                      <Sparkles className="w-3.5 h-3.5 text-primary" />
                    </div>
                    <div className="bg-muted rounded-xl rounded-tl-sm px-4 py-3 max-w-xs">
                      <p className="text-sm font-body text-foreground leading-relaxed">Perfeito! Tenho algumas sugestões delicadas para ela brilhar ✨</p>
                    </div>
                  </div>
                </div>
                <div className="px-5 pb-5">
                  <div className="flex items-center gap-2 bg-muted rounded-full px-4 py-2.5 border border-border">
                    <span className="text-sm font-body text-muted-foreground flex-1">Descreva o que você precisa...</span>
                    <ArrowRight className="w-4 h-4 text-muted-foreground" />
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </Section>

      {/* ── CTA FINAL ── */}
      <Section className="py-20 lg:py-28 bg-blush/40">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 text-center">
          <motion.p variants={fadeUp} custom={0} className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground font-body mb-5">
            Comece agora
          </motion.p>
          <motion.h2 variants={fadeUp} custom={1} className="font-heading text-4xl sm:text-5xl lg:text-6xl text-foreground leading-tight mb-6">
            Pronto para<br />
            <span className="italic text-primary">montar o look</span><br />
            dos pequenos?
          </motion.h2>
          <motion.p variants={fadeUp} custom={2} className="font-body text-base text-muted-foreground max-w-md mx-auto mb-10">
            Acesse a vitrine completa ou fale com a nossa equipe pelo WhatsApp. Atendemos com muito carinho e atenção.
          </motion.p>
          <motion.div variants={fadeUp} custom={3} className="flex flex-wrap gap-3 justify-center">
            <Link to="/vitrine">
              <button className="flex items-center gap-2 px-8 py-4 bg-foreground text-background text-sm font-body font-medium rounded-full hover:bg-primary transition-all duration-300 group">
                <ShoppingBag className="w-4 h-4" />
                Ver vitrine completa
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>
            <a href={waLink} target="_blank" rel="noreferrer">
              <button className="flex items-center gap-2 px-8 py-4 bg-transparent border border-border text-foreground text-sm font-body font-medium rounded-full hover:border-foreground/50 transition-all duration-300">
                <MessageCircle className="w-4 h-4" />
                WhatsApp
              </button>
            </a>
          </motion.div>
        </div>
      </Section>
    </div>
  );
}