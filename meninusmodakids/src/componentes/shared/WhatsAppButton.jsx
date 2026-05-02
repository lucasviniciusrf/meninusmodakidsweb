import React from 'react';
import { MessageCircle } from 'lucide-react';
import { useStoreSettings } from '@/lib/useStoreSettings';
import { motion } from 'framer-motion';

export default function WhatsAppButton() {
  const { settings } = useStoreSettings();
  if (!settings.whatsapp) return null;

  return (
    <motion.a
      href={`https://wa.me/${settings.whatsapp.replace(/\D/g,'')}?text=${encodeURIComponent('Olá! Quero saber mais sobre os produtos da Meninus Moda Kids ✨')}`}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.2, type: 'spring', stiffness: 300, damping: 25 }}
      className="fixed bottom-6 right-6 z-40 w-12 h-12 bg-green-500 text-white rounded-full shadow-lg flex items-center justify-center hover:bg-green-600 hover:scale-105 transition-all duration-200"
      aria-label="WhatsApp"
    >
      <MessageCircle className="w-5 h-5" />
    </motion.a>
  );
}