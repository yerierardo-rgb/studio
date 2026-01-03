import { Button } from '@/components/ui/button';

export function Contact() {
  return (
    <section id="contact" className="w-full py-20 md:py-32 lg:py-40">
      <div className="container mx-auto flex flex-col items-center justify-center gap-4 px-4 text-center md:px-6">
        <div className="space-y-3">
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">¿Listo para transformar tu idea en realidad?</h2>
          <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl/relaxed">
            Hablemos de tu proyecto. Estamos aquí para ayudarte a construir la próxima gran solución digital.
          </p>
        </div>
        <div className="mt-6">
          <Button size="lg" asChild>
            <a href="mailto:hola@creandotuweb.com">
                Contáctanos
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
