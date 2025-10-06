import Link from 'next/link';
import { Button } from '@/components/ui/button';

export function FinalCTASection() {
  return (
    <section
      id="final-cta"
      className="bg-primary py-20 text-primary-foreground"
    >
      <div className="container mx-auto px-4 text-center md:px-6">
        <h2 className="mb-6 text-3xl font-bold md:text-4xl">
          No dejes que tu competencia se lleve esta ventaja.
        </h2>
        <p className="mx-auto mb-10 max-w-2xl text-lg text-primary-foreground/80">
          Esta oferta es tu atajo para dejar de ser invisible y empezar a
          convertir. ¿Vas a tomarlo?
        </p>
        <Button
          asChild
          size="lg"
          className="transform text-lg font-bold text-accent-foreground shadow-2xl shadow-accent/40 transition-all duration-300 hover:scale-105 hover:shadow-accent/50 bg-accent hover:bg-accent/90"
        >
          <Link href="https://payment.gateway/buy?product_id=adam-crecimiento-total">
            LO QUIERO AHORA POR $129.990
          </Link>
        </Button>
      </div>
    </section>
  );
}
