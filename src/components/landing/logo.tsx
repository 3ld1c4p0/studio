import React from 'react';
import LogoSvg from './logo.svg';

export function Logo({ className }: { className?: string }) {
  return (
    <div className="adam-logo-container">
      <LogoSvg
        className={className}
        alt="ADAM Gráfica - Estrategia, Diseño y Conversión Digital"
      />
    </div>
  );
}
