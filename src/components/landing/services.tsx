import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Briefcase, User, Rocket } from 'lucide-react';

const services = [
  {
    icon: <Briefcase className="h-8 w-8 text-primary" />,
    title: 'Desarrollo Web',
    description: 'Soluciones web robustas y escalables, desde landing pages hasta aplicaciones complejas, utilizando las últimas tecnologías.',
  },
  {
    icon: <User className="h-8 w-8 text-primary" />,
    title: 'Diseño UX/UI',
    description: 'Diseñamos interfaces intuitivas y atractivas centradas en el usuario para garantizar una experiencia excepcional.',
  },
  {
    icon: <Rocket className="h-8 w-8 text-primary" />,
    title: 'Aplicaciones Móviles',
    description: 'Desarrollo de aplicaciones nativas e híbridas para iOS y Android que conectan con tus usuarios en cualquier lugar.',
  },
];

export function Services() {
  return (
    <section id="services" className="w-full py-12 md:py-24 lg:py-32 bg-card">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl">Soluciones Digitales a tu Medida</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Transformamos tus ideas en productos digitales de alto impacto.
            </p>
          </div>
        </div>
        <div className="mx-auto mt-12 grid max-w-5xl items-start gap-8 sm:grid-cols-1 md:grid-cols-3 md:gap-12 lg:max-w-none">
          {services.map((service, index) => (
            <Card key={index} className="transform border-border/50 bg-transparent transition-transform duration-300 hover:-translate-y-2 hover:bg-card/70 hover:shadow-2xl hover:shadow-primary/10">
              <CardHeader className="flex flex-row items-center gap-4">
                {service.icon}
                <CardTitle className="text-xl">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
