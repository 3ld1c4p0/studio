import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardDescription,
} from '@/components/ui/card';
import { CheckCircle } from 'lucide-react';

const included = [
  'Branding PRO (Credibilidad Instantánea)',
  '10 Plantillas de Reels (Algoritmo Killer)',
  'Landing Page (Fábrica de Leads Lite)',
  'Bono: 30 Min. Ganchos que Venden',
  'Bono: Kit de Email Marketing',
  'Bono: Guía Fábrica de Leads',
];

export function PriceAnchorSection() {
  return (
    <section id="pricing" className="py-20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto grid max-w-4xl grid-cols-1 items-center gap-8 md:grid-cols-2">
          <div>
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">
              La Oferta que te da el 60% de tu Crecimiento.
            </h2>
            <p className="mb-6 text-lg text-muted-foreground">
              Recibirás todos estos activos estratégicos, listos para
              implementar y generar un retorno de inversión desde el primer día.
            </p>
            <ul className="space-y-3">
              {included.map((item, i) => (
                <li key={i} className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-primary" />
                  <span className="text-muted-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <Card className="border-2 border-primary shadow-2xl shadow-primary/20">
            <CardHeader className="text-center">
              <CardDescription>PRECIO CYBERDAY FINAL</CardDescription>
              <p className="mt-2 text-5xl font-extrabold text-accent md:text-7xl">
                $129.990
                <span className="text-lg font-medium text-muted-foreground">
                  {' '}
                  CLP
                </span>
              </p>
              <p className="mt-2 text-xl text-muted-foreground line-through">
                VALOR REAL: $650.000 CLP
              </p>
            </CardHeader>
            <CardContent>
              <Button
                asChild
                size="lg"
                className="w-full bg-accent text-lg font-bold text-accent-foreground shadow-lg shadow-accent/40 hover:bg-accent/90 animate-button-pulse"
              >
                <Link href="https://wa.me/56953909057?text=Hola,%20vi%20la%20oferta%20CyberDay%20de%20ADAM%20Gr%C3%A1fica%20por%20%24129.990%20CLP.%20%C2%BFMe%20pueden%20enviar%20el%20link%20de%20pago%20y%20detalles%20para%20iniciar%20mi%20proyecto%20de%20inmediato%3F%20Gracias.">
                  ASEGURAR MI MEGA PACK
                </Link>
              </Button>
              <p className="mt-4 text-center text-xs text-muted-foreground">
                Pago Único. <span className="font-bold">Sin costos extras.</span>
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
