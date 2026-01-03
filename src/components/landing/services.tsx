import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Briefcase, User, Rocket } from 'lucide-react';

const services = [
  {
    icon: <Briefcase className="h-10 w-10 text-primary" />,
    title: 'Sitios Web para Negocios',
    description: 'Sitios web profesionales y elegantes para establecer tu presencia en línea y atraer más clientes.',
  },
  {
    icon: <User className="h-10 w-10 text-primary" />,
    title: 'Portafolios Profesionales',
    description: 'Muestra tu trabajo y habilidades con un portafolio diseñado a medida que te haga destacar.',
  },
  {
    icon: <Rocket className="h-10 w-10 text-primary" />,
    title: 'Páginas de Aterrizaje',
    description: 'Páginas de aterrizaje de alta conversión para tus productos o servicios, optimizadas para el rendimiento.',
  },
];

export function Services() {
  return (
    <section id="services" className="w-full py-12 md:py-24 lg:py-32 bg-card/50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">Nuestros Servicios</div>
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl">Lo Que Ofrecemos</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Nos enfocamos en lo que importa: diseño limpio, rendimiento rápido y una experiencia de usuario perfecta.
            </p>
          </div>
        </div>
        <div className="mx-auto mt-12 grid max-w-5xl items-start gap-8 sm:grid-cols-1 md:grid-cols-3 md:gap-12 lg:max-w-none">
          {services.map((service, index) => (
            <Card key={index} className="transform transition-transform duration-300 hover:scale-105 hover:shadow-xl">
              <CardHeader className="items-center">
                {service.icon}
                <CardTitle className="pt-4 text-2xl">{service.title}</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-muted-foreground">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
