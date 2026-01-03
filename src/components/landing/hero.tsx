import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { Particles } from './particles';

export function Hero() {
  return (
    <section className="relative w-full overflow-hidden bg-background py-20 md:py-32 lg:py-40 xl:py-48">
      <div className="absolute inset-0 -z-20 bg-gradient-to-t from-background via-background/80 to-background" />
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(ellipse 50% 40% at 50% 30%, hsl(var(--primary) / 0.1), transparent)',
        }}
      />
      <Particles
        className="absolute inset-0 -z-10"
        quantity={50}
        color="hsl(var(--primary))"
      />
      <div className="container mx-auto px-4 md:px-6">
        <div className="relative z-10 flex flex-col items-center space-y-6 text-center">
          <div className="space-y-4">
            <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-6xl md:text-7xl">
              Desarrollo de Software y Diseño a Medida
            </h1>
            <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
              Creamos soluciones digitales innovadoras que impulsan el crecimiento de tu negocio. De la idea al lanzamiento, somos tu socio tecnológico.
            </p>
          </div>
          <div className="space-x-4">
            <Button asChild size="lg" variant="secondary">
              <Link href="#contact">
                Empezar Proyecto
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="#services">
                Ver Servicios
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
