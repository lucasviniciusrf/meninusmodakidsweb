import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

export default function AiSection() {
  return (
    <section className="py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-secondary/50 to-accent/30 rounded-3xl p-8 md:p-14"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-accent/20 rounded-full blur-3xl" />

          <div className="relative z-10 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4" />
              Assistente Virtual
            </div>

            <h2 className="text-2xl md:text-4xl font-heading font-bold text-foreground mb-4">
              Dúvida no look? <br />A IA da Meninus te ajuda! 🤖
            </h2>

            <p className="text-base md:text-lg text-muted-foreground leading-relaxed mb-8 max-w-lg">
              Conte a idade, ocasião e estilo desejado que nossa assistente sugere opções da vitrine. Rápido, fácil e divertido!
            </p>

            <Button asChild size="lg" className="rounded-xl text-base px-8 shadow-lg shadow-primary/20">
              <Link to="/ia-kids">
                Pedir sugestão de look <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}