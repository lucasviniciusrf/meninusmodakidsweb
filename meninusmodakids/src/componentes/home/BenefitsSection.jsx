import React from 'react';
import { MessageCircle, Heart, Users, Shirt, Sparkles, ShoppingBag } from 'lucide-react';
import { motion } from 'framer-motion';

const benefits = [
  { icon: MessageCircle, title: 'Atendimento pelo WhatsApp', desc: 'Tire dúvidas e finalize pedidos de forma rápida e prática.' },
  { icon: Heart, title: 'Looks selecionados com carinho', desc: 'Cada peça é escolhida pensando no conforto e estilo dos pequenos.' },
  { icon: Users, title: 'Opções para várias idades', desc: 'Do bebê ao teen, moda para todas as fases da infância.' },
  { icon: Shirt, title: 'Peças confortáveis', desc: 'Tecidos macios e modelagens pensadas para o dia a dia.' },
  { icon: Sparkles, title: 'Novidades e promoções', desc: 'Sempre com novidades fresquinhas e ofertas especiais.' },
  { icon: ShoppingBag, title: 'Compra prática', desc: 'Monte seu carrinho e finalize pelo WhatsApp com facilidade.' },
];

export default function BenefitsSection() {
  return (
    <section className="py-16 md:py-20 bg-gradient-to-b from-secondary/20 to-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-2xl md:text-3xl font-heading font-bold text-foreground mb-3">
            Por que escolher a Meninus? 💜
          </h2>
          <p className="text-muted-foreground max-w-md mx-auto">
            Conforto para brincar, estilo para encantar
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {benefits.map((b, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-card rounded-2xl p-6 border border-border/50 hover:border-primary/20 hover:shadow-md transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                <b.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-heading font-semibold text-foreground mb-2">{b.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{b.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}