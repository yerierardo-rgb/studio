import { MessageSquare, CodeXml, CheckCircle } from 'lucide-react';

const steps = [
  {
    icon: <MessageSquare className="h-10 w-10 text-primary" />,
    title: '1. Descubrimiento y Estrategia',
    description: "Analizamos tus objetivos y definimos la estrategia y el alcance del proyecto para asegurar el éxito.",
  },
  {
    icon: <CodeXml className="h-10 w-10 text-primary" />,
    title: '2. Diseño y Desarrollo',
    description: "Creamos un diseño centrado en el usuario y desarrollamos con metodologías ágiles para resultados rápidos y de calidad.",
  },
  {
    icon: <CheckCircle className="h-10 w-10 text-primary" />,
    title: '3. Lanzamiento y Evolución',
    description: "Desplegamos el producto, monitorizamos su rendimiento y ofrecemos soporte para su crecimiento continuo.",
  },
];

export function Workflow() {
  return (
    <section id="workflow" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl">Nuestro Proceso Colaborativo</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Trabajamos contigo en cada paso del camino, garantizando transparencia y resultados excepcionales.
            </p>
          </div>
        </div>
        <div className="mx-auto mt-12 grid max-w-5xl items-start gap-10 sm:grid-cols-1 md:grid-cols-3 md:gap-12 lg:max-w-none">
          {steps.map((step, index) => (
            <div key={index} className="flex flex-col items-center gap-4 p-4 text-center">
              <div className="mb-4 rounded-full border-2 border-primary/20 bg-card p-4">
                {step.icon}
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-bold">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
