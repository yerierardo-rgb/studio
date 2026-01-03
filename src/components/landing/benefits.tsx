import { Palette, Zap, ThumbsUp, TrendingUp } from 'lucide-react';
import { Card, CardTitle, CardDescription, CardHeader, CardContent } from '@/components/ui/card';

const benefits = [
  {
    icon: <TrendingUp className="h-8 w-8" />,
    title: 'Soluciones Escalables',
    description: 'Construimos tecnología que crece contigo, preparada para el futuro.',
  },
  {
    icon: <Zap className="h-8 w-8" />,
    title: 'Rendimiento Superior',
    description: 'Aplicaciones rápidas y optimizadas que ofrecen una experiencia de usuario impecable.',
  },
  {
    icon: <Palette className="h-8 w-8" />,
    title: 'Diseño Innovador',
    description: 'Creamos interfaces atractivas y funcionales que enamoran a tus usuarios.',
  },
  {
    icon: <ThumbsUp className="h-8 w-8" />,
    title: 'Soporte Confiable',
    description: 'Somos tu socio tecnológico a largo plazo, siempre disponible para ayudarte a crecer.',
  },
];

export function Benefits() {
  return (
    <section id="benefits" className="w-full py-12 md:py-24 lg:py-32 bg-card">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl">Por Qué Somos tu Mejor Opción</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Combinamos tecnología de punta con un enfoque centrado en tus resultados.
            </p>
          </div>
        </div>
        <div className="mx-auto mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit, index) => (
            <Card key={index} className="flex flex-col border-border/50 bg-transparent text-left">
                <CardHeader>
                    <div className="mb-4 w-fit rounded-lg bg-primary/10 p-3 text-primary">
                        {benefit.icon}
                    </div>
                    <CardTitle className="text-xl">{benefit.title}</CardTitle>
                </CardHeader>
                <CardContent>
                    <CardDescription>{benefit.description}</CardDescription>
                </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
