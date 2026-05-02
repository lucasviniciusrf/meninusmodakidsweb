import React from 'react';
import { MessageCircle, Instagram, MapPin, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useStoreSettings } from '@/lib/useStoreSettings';

export default function Contact() {
  const { settings } = useStoreSettings();

  return (
    <div className="min-h-[60vh]">
      <div className="bg-gradient-to-b from-secondary/40 to-background py-10 md:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="text-2xl md:text-4xl font-heading font-bold text-foreground mb-3">Fale Conosco 💜</h1>
          <p className="text-muted-foreground">Estamos aqui para te ajudar!</p>
        </div>
      </div>
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-12">
        <div className="space-y-6">
          <div className="bg-card rounded-2xl border p-6">
            <h3 className="font-heading font-semibold text-lg mb-4">Entre em contato</h3>
            <div className="space-y-4">
              {settings.whatsapp && (
                <a href={`https://wa.me/${settings.whatsapp}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 p-4 rounded-xl bg-green-50 hover:bg-green-100 transition-colors">
                  <MessageCircle className="w-6 h-6 text-green-600" />
                  <div>
                    <p className="font-medium text-foreground">WhatsApp</p>
                    <p className="text-sm text-muted-foreground">Fale com a gente e garanta o look do seu pequeno</p>
                  </div>
                </a>
              )}
              {settings.instagram && (
                <a href={`https://instagram.com/${settings.instagram}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 p-4 rounded-xl bg-pink-50 hover:bg-pink-100 transition-colors">
                  <Instagram className="w-6 h-6 text-pink-600" />
                  <div>
                    <p className="font-medium text-foreground">Instagram</p>
                    <p className="text-sm text-muted-foreground">@{settings.instagram}</p>
                  </div>
                </a>
              )}
              {settings.address && (
                <div className="flex items-center gap-3 p-4 rounded-xl bg-muted">
                  <MapPin className="w-6 h-6 text-muted-foreground" />
                  <div>
                    <p className="font-medium text-foreground">Endereço</p>
                    <p className="text-sm text-muted-foreground">{settings.address}</p>
                  </div>
                </div>
              )}
              {settings.opening_hours && (
                <div className="flex items-center gap-3 p-4 rounded-xl bg-muted">
                  <Clock className="w-6 h-6 text-muted-foreground" />
                  <div>
                    <p className="font-medium text-foreground">Horário</p>
                    <p className="text-sm text-muted-foreground">{settings.opening_hours}</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}