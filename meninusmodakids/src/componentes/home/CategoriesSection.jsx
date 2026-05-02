import React from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { motion } from 'framer-motion';

const categoryEmojis = {
  'Bebês': '👶',
  'Meninas': '👧',
  'Meninos': '👦',
  'Teens': '🧑',
  'Conjuntos': '👕',
  'Bodies': '🍼',
  'Vestidos': '👗',
  'Bermudas e Shorts': '🩳',
  'Moda Praia': '🏖️',
  'Acessórios': '🎀',
  'Promoções': '🏷️',
};

const categoryColors = [
  'from-pink-100 to-pink-50',
  'from-purple-100 to-purple-50',
  'from-blue-100 to-blue-50',
  'from-teal-100 to-teal-50',
  'from-orange-100 to-orange-50',
  'from-rose-100 to-rose-50',
  'from-violet-100 to-violet-50',
  'from-cyan-100 to-cyan-50',
  'from-amber-100 to-amber-50',
  'from-lime-100 to-lime-50',
  'from-red-100 to-red-50',
];

export default function CategoriesSection() {
  const { data: categories = [] } = useQuery({
    queryKey: ['categories'],
    queryFn: () => base44.entities.Category.list(),
  });

  const activeCategories = categories
    .filter(c => c.is_active !== false)
    .sort((a, b) => (a.sort_order || 0) - (b.sort_order || 0));

  return (
    <section className="py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <h2 className="text-2xl md:text-3xl font-heading font-bold text-foreground mb-3">
            Explore por Categoria
          </h2>
          <p className="text-muted-foreground max-w-md mx-auto">
            Encontre o look perfeito para cada fase da infância
          </p>
        </motion.div>

        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-3 md:gap-4">
          {activeCategories.map((cat, i) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
            >
              <Link
                to={`/vitrine?category=${encodeURIComponent(cat.name)}`}
                className="group block"
              >
                <div className={`bg-gradient-to-b ${categoryColors[i % categoryColors.length]} rounded-2xl p-4 md:p-6 text-center hover:shadow-md hover:-translate-y-1 transition-all duration-300`}>
                  <span className="text-3xl md:text-4xl block mb-2">
                    {cat.icon || categoryEmojis[cat.name] || '🛍️'}
                  </span>
                  <span className="text-xs md:text-sm font-medium text-foreground">
                    {cat.name}
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}