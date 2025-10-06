import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Gift, Clock } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const bonuses = [
  {
    title: '30 Min. Ganchos que Venden',
    value: '$50.000',
    description:
      'Consultoría express para pulir tus ganchos y multiplicar tus visualizaciones.',
  },
  {
    title: 'Kit de 3 Templates de Email Marketing',
    value: '$30.000',
    description:
      'Secuencias de bienvenida, venta y recuperación de carrito, listas para usar.',
  },
  {
    title: 'Guía Rápida: Activa tu Fábrica de Leads en 7 Días',
    value: '$20.000',
    description:
      'El paso a paso para configurar tu landing y empezar a capturar leads esta misma semana.',
  },
];

export function BonusesSection() {
  return (
    <section id="bonuses" className="bg-primary/5 py-20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-4 flex justify-center">
            <Gift className="h-12 w-12 text-accent" />
          </div>
          <h2 className="mb-4 text-3xl font-bold md:text-4xl">
            ¡ESPERA, AÚN HAY MÁS! <br /> 3 Bonos GRATIS que{' '}
            <span className="text-accent">Desaparecen a Medianoche</span>
          </h2>
          <p className="mb-12 text-lg text-muted-foreground">
            Al adquirir el pack HOY, te llevas estas 3 herramientas de regalo,
            valoradas en $100.000 CLP.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {bonuses.map((bonus, index) => (
            <Card key={index} className="flex flex-col">
              <CardHeader>
                <Badge className="w-fit bg-accent text-accent-foreground">
                  GRATIS
                </Badge>
                <CardTitle className="mt-2 text-lg">{bonus.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-grow flex-col justify-between">
                <p className="text-muted-foreground">{bonus.description}</p>
                <p className="mt-4 font-bold text-primary">
                  Valor: {bonus.value} CLP
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="mt-12 flex items-center justify-center gap-2 text-center font-semibold text-accent">
          <Clock className="h-5 w-5" />
          <span>Oferta termina a la medianoche. ¡No te quedes fuera!</span>
        </div>
      </div>
    </section>
  );
}
