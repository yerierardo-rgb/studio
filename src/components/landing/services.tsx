import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Briefcase, User, Rocket } from 'lucide-react';

const services = [
  {
    icon: <Briefcase className="h-10 w-10 text-primary" />,
    title: 'Business Websites',
    description: 'Professional, elegant websites to establish your online presence and attract more customers.',
  },
  {
    icon: <User className="h-10 w-10 text-primary" />,
    title: 'Professional Portfolios',
    description: 'Showcase your work and skills with a custom-designed portfolio that stands out.',
  },
  {
    icon: <Rocket className="h-10 w-10 text-primary" />,
    title: 'Landing Pages',
    description: 'High-converting landing pages for your products or services, optimized for performance.',
  },
];

export function Services() {
  return (
    <section id="services" className="w-full py-12 md:py-24 lg:py-32 bg-card/50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">Our Services</div>
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl">What We Offer</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              We focus on what matters: clean design, fast performance, and a seamless user experience.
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
