'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { toast, useToast } from '@/hooks/use-toast';
import { Toaster } from '../ui/toaster';

const services = [
  'Desarrollo Web',
  'Diseño UX/UI',
  'Aplicaciones Móviles',
];

const formSchema = z.object({
  name: z.string().min(2, { message: 'El nombre debe tener al menos 2 caracteres.' }),
  whatsapp: z.string().min(9, { message: 'Por favor, introduce un número de WhatsApp válido.' }),
  service: z.string({ required_error: 'Por favor, selecciona un servicio.' }),
});

type FormValues = z.infer<typeof formSchema>;

export function Contact() {
  const { toast } = useToast();
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      whatsapp: '',
    },
  });

  function onSubmit(values: FormValues) {
    console.log(values);
    toast({
      title: '¡Formulario enviado!',
      description: 'Gracias por contactarnos. Nos pondremos en contacto contigo pronto.',
    });
    form.reset();
  }

  return (
    <>
      <section id="contact" className="w-full py-20 md:py-32 lg:py-40">
        <div className="container mx-auto flex flex-col items-center justify-center gap-8 px-4 text-center md:px-6">
          <div className="space-y-3">
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">¿Listo para transformar tu idea en realidad?</h2>
            <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl/relaxed">
              Completa el formulario y déjanos saber cómo podemos ayudarte a construir la próxima gran solución digital.
            </p>
          </div>
          <Card className="w-full max-w-2xl text-left">
            <CardHeader>
              <CardTitle>Hablemos de tu Proyecto</CardTitle>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Tu Nombre</FormLabel>
                        <FormControl>
                          <Input placeholder="Ej: Juan Pérez" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="whatsapp"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Tu WhatsApp</FormLabel>
                        <FormControl>
                          <Input placeholder="Ej: +54 9 11 12345678" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="service"
                    render={({ field }) => (
                      <FormItem className="space-y-3">
                        <FormLabel>¿Qué servicio te interesa?</FormLabel>
                        <FormControl>
                          <RadioGroup
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                            className="flex flex-col space-y-2"
                          >
                            {services.map((service) => (
                              <FormItem key={service} className="flex items-center space-x-3 space-y-0">
                                <FormControl>
                                  <RadioGroupItem value={service} />
                                </FormControl>
                                <FormLabel className="font-normal">
                                  {service}
                                </FormLabel>
                              </FormItem>
                            ))}
                          </RadioGroup>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit" size="lg" className="w-full" variant="secondary">
                    Enviar Consulta
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        </div>
      </section>
      <Toaster />
    </>
  );
}
