import { MessageSquare, CodeXml, CheckCircle } from 'lucide-react';

const steps = [
  {
    icon: <MessageSquare className="h-12 w-12 text-primary" />,
    title: '1. Consultation',
    description: "We start by understanding your needs, goals, and vision for your new website.",
  },
  {
    icon: <CodeXml className="h-12 w-12 text-primary" />,
    title: '2. Development',
    description: "Our team gets to work, building a fast, responsive, and beautiful website from scratch.",
  },
  {
    icon: <CheckCircle className="h-12 w-12 text-primary" />,
    title: '3. Launch & Support',
    description: "We launch your site and provide ongoing support to ensure everything runs smoothly.",
  },
];

export function Workflow() {
  return (
    <section id="workflow" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">Our Process</div>
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl">How It Works</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              A simple, transparent process to bring your vision to life.
            </p>
          </div>
        </div>
        <div className="mx-auto mt-12 grid max-w-5xl items-start gap-8 sm:grid-cols-1 md:grid-cols-3 md:gap-12 lg:max-w-none">
          {steps.map((step, index) => (
            <div key={index} className="flex flex-col items-center gap-4 p-4 text-center">
              {step.icon}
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
