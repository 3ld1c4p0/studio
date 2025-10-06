"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Logo } from '@/components/landing/logo';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full transition-all duration-300',
        isScrolled
          ? 'border-b bg-background/80 backdrop-blur-sm'
          : 'bg-transparent'
      )}
    >
      <div className="container mx-auto flex h-20 items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center space-x-2">
          <Logo className="h-10 w-auto" />
        </Link>
        <Button
          asChild
          className="animate-button-pulse font-bold bg-accent text-accent-foreground shadow-lg shadow-accent/30 transition-shadow hover:bg-accent/90 hover:shadow-accent/40"
        >
          <Link href="https://wa.me/56953909057?text=Hola,%20vi%20la%20oferta%20CyberDay%20de%20ADAM%20Gr%C3%A1fica%20por%20%24129.990%20CLP.%20%C2%BFMe%20pueden%20enviar%20el%20link%20de%20pago%20y%20detalles%20para%20iniciar%20mi%20proyecto%20de%20inmediato%3F%20Gracias.">
            LO QUIERO AHORA
          </Link>
        </Button>
      </div>
    </header>
  );
}
