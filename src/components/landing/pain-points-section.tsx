import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ShieldOff, TrendingDown, Unplug } from 'lucide-react';

const painPoints = [
  {
    icon: <ShieldOff className="h-10 w-10 text-primary" />,
    title: 'Mi marca se ve amateur',
    description:
      'Pierdes credibilidad y confianza ante clientes potenciales que eligen a tu competencia por su apariencia más profesional.',
  },
  {
    icon: <TrendingDown className="h-10 w-10 text-primary" />,
    title: 'El algoritmo me ignora',
    description:
      'Creas contenido sin estrategia, resultando en bajo alcance y engagement, desperdiciando tiempo y esfuerzo.',
  },
  {
    icon: <Unplug className="h-10 w-10 text-primary" />,
    title: 'No tengo un embudo propio',
    description:
      'Dependes 100% de redes sociales. Si el algoritmo cambia o tu cuenta es bloqueada, tu negocio se detiene.',
  },
];

export function PainPointsSection() {
  return (
    <section id="pain-points" className="bg-background/50 py-20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="mb-4 text-3xl font-bold md:text-4xl">
            Si te identificas con esto, necesitas un cambio{' '}
            <span className="text-accent">URGENTE</span>.
          </h2>
          <p className="mb-12 text-lg text-muted-foreground">
            Estos no son solo problemas, son fugas de dinero y oportunidades que
            tu negocio no puede permitirse.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {painPoints.map((point) => (
            <Card
              key={point.title}
              className="border-2 border-transparent text-center transition-all duration-300 hover:border-primary/50 hover:shadow-xl"
            >
              <CardHeader className="items-center">
                {point.icon}
                <CardTitle className="mt-4">{point.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{point.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
