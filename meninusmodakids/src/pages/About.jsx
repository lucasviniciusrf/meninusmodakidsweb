import React from 'react';
import AboutSection from '../components/home/AboutSection';
import BenefitsSection from '../components/home/BenefitsSection';

export default function About() {
  return (
    <div>
      <div className="bg-gradient-to-b from-secondary/40 to-background py-10 md:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="text-2xl md:text-4xl font-heading font-bold text-foreground mb-3">Sobre Nós 🧡</h1>
          <p className="text-muted-foreground">Conheça a Meninus Moda Kids</p>
        </div>
      </div>
      <AboutSection />
      <BenefitsSection />
    </div>
  );
}