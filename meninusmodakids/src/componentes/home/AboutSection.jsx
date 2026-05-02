import React from 'react';
import { Instagram, MessageCircle, MapPin } from 'lucide-react';
import { useStoreSettings } from '@/lib/useStoreSettings';
import { motion } from 'framer-motion';

export default function AboutSection() {
  const { settings } = useStoreSettings();

  return (
    <section className="py-16 md:py-20" id="sobre">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-foreground mb-4">
              Sobre a Meninus Moda Kids 🧡
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              A Meninus Moda Kids trabalha com moda infantil para bebês, crianças e teens. Nossas peças são selecionadas com carinho, pensando no conforto, estilo e praticidade que os pequenos merecem.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Acreditamos que cada fase da infância merece looks especiais. Do primeiro body do bebê ao outfit teen, estamos aqui para ajudar mamães, papais e responsáveis a encontrar as melhores opções.
            </p>

            <div className="flex flex-wrap gap-3">
              {settings.whatsapp && (
                <a
                  href={`https://wa.me/${settings.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-green-50 text-green-700 text-sm font-medium hover:bg-green-100 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp
                </a>
              )}
              {settings.instagram && (
                <a
                  href={`https://instagram.com/${settings.instagram}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-pink-50 text-pink-700 text-sm font-medium hover:bg-pink-100 transition-colors"
                >
                  <Instagram className="w-4 h-4" />
                  @{settings.instagram}
                </a>
              )}
              {settings.address && (
                <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-muted text-muted-foreground text-sm">
                  <MapPin className="w-4 h-4" />
                  {settings.address}
                </span>
              )}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative hidden lg:block"
          >
            <div className="grid grid-cols-2 gap-4">
              <img
                src="https://images.unsplash.com/photo-1471286174890-9c112ffca5b4?w=300&h=400&fit=crop"
                alt="Moda infantil"
                className="rounded-2xl shadow-lg w-full h-48 object-cover"
              />
              <img
                src="https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=300&h=400&fit=crop"
                alt="Crianças brincando"
                className="rounded-2xl shadow-lg w-full h-48 object-cover mt-8"
              />
              <img
                src="https://images.unsplash.com/photo-1596870230751-ebdfce98ec42?w=300&h=400&fit=crop"
                alt="Roupas infantis"
                className="rounded-2xl shadow-lg w-full h-48 object-cover -mt-4"
              />
              <img
                src="https://images.unsplash.com/photo-1560506840-ec148e82a604?w=300&h=400&fit=crop"
                alt="Looks kids"
                className="rounded-2xl shadow-lg w-full h-48 object-cover mt-4"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}