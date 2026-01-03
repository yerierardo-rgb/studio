import { Palette, Zap, ThumbsUp, TrendingUp } from 'lucide-react';
import { Card, CardTitle, CardDescription } from '@/components/ui/card';

const benefits = [
  {
    icon: <Palette className="h-8 w-8" />,
    title: 'Professional Design',
    description: 'A modern, clean aesthetic that builds trust and credibility.',
  },
  {
    icon: <Zap className="h-8 w-8" />,
    title: 'Blazing Fast Speed',
    description: 'Optimized for performance to keep your visitors engaged.',
  },
  {
    icon: <ThumbsUp className="h-8 w-8" />,
    title: 'Easy to Use',
    description: 'Intuitive navigation for a seamless user experience on any device.',
  },
  {
    icon: <TrendingUp className="h-8 w-8" />,
    title: 'SEO Ready',
    description: 'Built with search engine best practices to improve your visibility.',
  },
];

export function Benefits() {
  return (
    <section id="benefits" className="w-full py-12 md:py-24 lg:py-32 bg-card/50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">Why Choose Us?</div>
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl">The CreandoTuWeb Advantage</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              We don't just build websites, we build tools for your success.
            </p>
          </div>
        </div>
        <div className="mx-auto mt-12 grid justify-center gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {benefits.map((benefit, index) => (
            <Card key={index} className="flex flex-col items-center p-6 text-center">
                <div className="mb-4 rounded-full bg-primary/10 p-4 text-primary">
                    {benefit.icon}
                </div>
                <CardTitle className="mb-2 text-xl">{benefit.title}</CardTitle>
                <CardDescription>{benefit.description}</CardDescription>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
