import Link from 'next/link';
import { Button } from '@/components/ui/button';

export function HeroSection() {
  return (
    <section id="hero" className="relative py-20 md:py-32">
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 30%, hsl(var(--primary) / 0.1), transparent 70%)',
        }}
      ></div>
      <div className="container relative mx-auto px-4 text-center">
        <p className="mb-4 font-semibold uppercase tracking-widest text-primary">
          CYBERMONDAY ADAM GRÁFICA
        </p>
        <h1 className="mb-6 text-4xl font-extrabold tracking-tight md:text-6xl">
          DETÉN LA PÉRDIDA DE VENTAS:
          <br />
          Tu Negocio necesita <span className="text-primary">Estrategia</span>,
          No solo un Logo.
        </h1>
        <p className="mx-auto mb-10 max-w-2xl text-lg text-muted-foreground">
          El Mega Pack "ADAM Crecimiento Total" es la solución definitiva para
          emprendedores que buscan profesionalizar su marca, atraer clientes y
          construir un sistema de ventas predecible.
        </p>
        <Button
          asChild
          size="lg"
          className="transform text-lg font-bold text-accent-foreground shadow-2xl shadow-accent/40 transition-all duration-300 hover:scale-105 hover:shadow-accent/50 bg-accent hover:bg-accent/90 animate-button-pulse"
        >
          <Link href="https://wa.me/56953909057?text=Hola,%20vi%20la%20oferta%20CyberDay%20de%20ADAM%20Gr%C3%A1fica%20por%20%24129.990%20CLP.%20%C2%BFMe%20pueden%20enviar%20el%20link%20de%20pago%20y%20detalles%20para%20iniciar%20mi%20proyecto%20de%20inmediato%3F%20Gracias.">
            LO QUIERO AHORA POR $129.990
          </Link>
        </Button>
      </div>
    </section>
  );
}
