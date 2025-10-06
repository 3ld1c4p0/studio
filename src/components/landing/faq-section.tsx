import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const faqs = [
  {
    question: '¿Necesito conocimientos técnicos para usar los entregables?',
    answer:
      'No, para nada. Las plantillas de Reels se editan en Canva, que es muy intuitivo. La Landing Page es un entregable que implementamos por ti, y la guía de estilo es fácil de seguir. Está todo pensado para emprendedores.',
  },
  {
    question: '¿En cuánto tiempo veré resultados?',
    answer:
      'La profesionalización de tu marca es inmediata. Con las plantillas y la estrategia de contenido, puedes ver un aumento en el engagement en la primera semana. La captura de leads con la landing dependerá de tu tráfico, pero estará operativa en 7 días.',
  },
  {
    question: '¿Qué pasa si no quedo satisfecho?',
    answer:
      'Tu inversión está segura. Ofrecemos una garantía de satisfacción de 15 días. Si después de implementar los activos sientes que no es para ti, te devolvemos tu dinero. Sin preguntas.',
  },
  {
    question: '¿Esta oferta es realmente por tiempo limitado?',
    answer:
      'Sí. El precio de $129.990 CLP y los bonos de regalo son exclusivos para CyberDay. Una vez que el contador llegue a cero, esta página desaparecerá y el pack volverá a su precio normal de $650.000 CLP sin los bonos.',
  },
];

export function FAQSection() {
  return (
    <section id="faq" className="py-20">
      <div className="container mx-auto max-w-3xl px-4 md:px-6">
        <h2 className="mb-8 text-center text-3xl font-bold md:text-4xl">
          Preguntas Frecuentes
        </h2>
        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger className="text-left font-semibold">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
