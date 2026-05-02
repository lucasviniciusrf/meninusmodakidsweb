import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

export default function AiButton() {
  return (
    <motion.div
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.5, type: 'spring', stiffness: 300, damping: 25 }}
    >
      <Link
        to="/ia-kids"
        className="fixed bottom-6 left-6 z-40 flex items-center gap-2 px-4 py-2.5 bg-foreground text-background rounded-full shadow-lg hover:bg-primary transition-all duration-300 group"
        aria-label="Consultora de Estilo"
      >
        <Sparkles className="w-4 h-4" />
        <span className="text-xs font-body font-medium max-w-0 overflow-hidden group-hover:max-w-[100px] transition-all duration-300 whitespace-nowrap">
          Consultora
        </span>
      </Link>
    </motion.div>
  );
}