import { Palette, Zap, ThumbsUp, TrendingUp } from 'lucide-react';
import { Card, CardTitle, CardDescription } from '@/components/ui/card';

const benefits = [
  {
    icon: <Palette className="h-8 w-8" />,
    title: 'Diseño Profesional',
    description: 'Una estética moderna y limpia que genera confianza y credibilidad.',
  },
  {
    icon: <Zap className="h-8 w-8" />,
    title: 'Velocidad Increíble',
    description: 'Optimizado para el rendimiento para mantener a tus visitantes enganchados.',
  },
  {
    icon: <ThumbsUp className="h-8 w-8" />,
    title: 'Fácil de Usar',
    description: 'Navegación intuitiva para una experiencia de usuario fluida en cualquier dispositivo.',
  },
  {
    icon: <TrendingUp className="h-8 w-8" />,
    title: 'Preparado para SEO',
    description: 'Construido con las mejores prácticas de motores de búsqueda para mejorar tu visibilidad.',
  },
];

export function Benefits() {
  return (
    <section id="benefits" className="w-full py-12 md:py-24 lg:py-32 bg-card/50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">¿Por Qué Elegirnos?</div>
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl">La Ventaja de CreandoTuWeb</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              No solo construimos sitios web, construimos herramientas para tu éxito.
            </p>
          </div>
        </div>
        <div className="mx-auto mt-12 grid justify-center gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {benefits.map((benefit, index) => (
            <Card key={index} className="flex flex-col items-center p-6 text-center">
                <div className="mb-4 rounded-full bg-primary/10 p-4 text-primary">
                    {benefit.icon}
                </div>
                <CardTitle className="mb-2 text-xl">{benefit.title}</CardTitle>
                <CardDescription>{benefit.description}</CardDescription>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
