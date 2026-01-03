import { Button } from '@/components/ui/button';

const WhatsAppIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg
      role="img"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <title>WhatsApp</title>
      <path d="M12.04 2.016c-5.49 0-9.936 4.445-9.936 9.935 0 2.22.73 4.28 1.986 5.989L2.016 22l4.248-2.072c1.613.974 3.498 1.54 5.51 1.54h.003c5.49 0 9.936-4.445 9.936-9.935s-4.446-9.935-9.936-9.935zm4.84 12.393c-.233.395-.87.77-1.198.815-.327.045-.693.045-.98-.045-.395-.123-.935-.348-1.76-1.04-.99-.815-1.613-1.805-1.658-1.928-.045-.122-.045-.21 0-.332.045-.123.167-.21.28-.332.11-.122.257-.167.332-.122.123 0 .21.045.28.167.074.074.28.44.316.485.035.074.045.123.014.21-.015.09-.045.167-.123.256-.073.09-.122.122-.167.18-.045.045-.09.105-.06.167.03.074.256.486.592.838.457.486.828.67 1.04.76.167.073.28.06.378-.03.112-.104.28-.332.364-.44.073-.123.167-.123.29-.074.123.045.772.364.9.428.123.075.21.123.232.195s.015.257-.03.4z" />
    </svg>
  );

export function Contact() {
  return (
    <section id="contact" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
            ¿Listo para Empezar?
          </h2>
          <p className="mt-4 text-muted-foreground md:text-xl">
            Construyamos algo increíble juntos. Contáctanos para una consulta gratuita.
          </p>
          <div className="mt-8">
            <Button asChild size="lg">
              <a href="https://wa.me/1234567890" target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon className="mr-2 h-6 w-6 fill-current" />
                Chatea por WhatsApp
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
