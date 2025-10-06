import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const pillars = [
  {
    id: 'branding-pro',
    badge: 'Pilar 1',
    title: 'Credibilidad Express (Branding PRO)',
    description:
      'Un kit de marca completo que te posiciona como un experto al instante. Incluye logo, paleta de colores, tipografías y guía de estilo.',
  },
  {
    id: 'reels-templates',
    badge: 'Pilar 2',
    title: 'Algoritmo Killer (10 Plantillas de Reels)',
    description:
      'Diseños estratégicos listos para editar en Canva, enfocados en ganchos visuales y llamados a la acción que el algoritmo ama.',
  },
  {
    id: 'landing-page-mockup',
    badge: 'Pilar 3',
    title: 'Fábrica de Leads Lite (Landing Page)',
    description:
      'Una landing page de 1 sección, diseñada para convertir visitantes en clientes potenciales, liberándote de la dependencia de redes sociales.',
  },
];

export function ValuePillarsSection() {
  const pillarImages = PlaceHolderImages.filter((img) =>
    pillars.some((p) => p.id === img.id)
  );

  return (
    <section id="value-pillars" className="py-20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="mb-4 text-3xl font-bold md:text-4xl">
            El Secreto para Escalar: 3 Soluciones de Alto Impacto al Precio de
            Una
          </h2>
          <p className="mb-12 text-lg text-muted-foreground">
            Este no es un curso, es un arsenal de activos digitales listos para
            implementar y generar resultados.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {pillars.map((pillar) => {
            const image = pillarImages.find((img) => img.id === pillar.id);
            return (
              <Card key={pillar.id} className="group overflow-hidden">
                <CardHeader>
                  <Badge
                    variant="outline"
                    className="w-fit border-primary text-primary"
                  >
                    {pillar.badge}
                  </Badge>
                  <CardTitle className="mt-2">{pillar.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="mb-4 aspect-video w-full overflow-hidden rounded-lg">
                    {image && (
                      <Image
                        src={image.imageUrl}
                        alt={image.description}
                        width={800}
                        height={600}
                        data-ai-hint={image.imageHint}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    )}
                  </div>
                  <p className="text-muted-foreground">{pillar.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
