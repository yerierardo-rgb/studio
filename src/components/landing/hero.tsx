import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export function Hero() {
  return (
    <section className="w-full py-20 md:py-32 lg:py-40">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid gap-6 lg:grid-cols-1 lg:gap-12 xl:grid-cols-1">
          <div className="flex flex-col justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
                Tu Sitio Web Profesional, Hecho Sencillo
              </h1>
              <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
                Construimos sitios web limpios, modernos y rápidos para empresas y profesionales que quieren causar una excelente primera impresión.
              </p>
            </div>
            <div className="mx-auto w-full max-w-sm space-y-2">
                 <Button asChild size="lg" className="w-full sm:w-auto">
                    <Link href="#contact">
                        Ponte en Contacto
                        <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
