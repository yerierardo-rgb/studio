'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { analyzeCode } from './actions';
import { Header } from '@/components/landing/header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Loader2 } from 'lucide-react';
import { Toaster } from '@/components/ui/toaster';
import { useToast } from '@/hooks/use-toast';


const formSchema = z.object({
  code: z.string().min(50, 'Por favor, introduce al menos 50 caracteres de código.'),
  language: z.string({ required_error: 'Por favor, selecciona un lenguaje.' }),
});

type FormValues = z.infer<typeof formSchema>;

export default function CodeQualityAssistantPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      code: '',
    },
  });

  async function onSubmit(values: FormValues) {
    setIsLoading(true);
    setFeedback(null);
    const result = await analyzeCode(values);
    setIsLoading(false);

    if (result.success && result.feedback) {
      setFeedback(result.feedback);
    } else {
      toast({
        variant: 'destructive',
        title: 'Ocurrió un error',
        description: result.error || 'Ocurrió un error desconocido.',
      });
    }
  }

  return (
    <>
      <div className="flex min-h-screen w-full flex-col">
        <Header />
        <main className="flex min-h-[calc(100vh_-_theme(spacing.14))] flex-1 flex-col gap-4 bg-muted/40 p-4 md:gap-8 md:p-10">
          <div className="mx-auto grid w-full max-w-6xl gap-2">
            <h1 className="font-headline text-3xl font-semibold">Asistente de Calidad de Código</h1>
            <p className="text-muted-foreground">
              Pega tu código a continuación para obtener feedback sobre legibilidad y buenas prácticas impulsado por IA.
            </p>
          </div>
          <div className="mx-auto grid w-full max-w-6xl items-start gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Analiza tu Código</CardTitle>
              </CardHeader>
              <CardContent>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <FormField
                      control={form.control}
                      name="language"
                      render={({ field }) => (
                        <FormItem className="w-full md:w-1/3">
                          <FormLabel>Lenguaje</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Selecciona un lenguaje" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="javascript">JavaScript</SelectItem>
                              <SelectItem value="typescript">TypeScript</SelectItem>
                              <SelectItem value="python">Python</SelectItem>
                              <SelectItem value="html">HTML</SelectItem>
                              <SelectItem value="css">CSS</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="code"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Código</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="Pega tu código aquí..."
                              className="min-h-[250px] font-code"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <Button type="submit" disabled={isLoading}>
                      {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                      Analizar Código
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
            
            {isLoading && (
                <div className="flex items-center justify-center rounded-lg border bg-card p-8 text-card-foreground shadow-sm">
                    <Loader2 className="h-8 w-8 animate-spin text-primary" />
                </div>
            )}

            {feedback && (
              <Card>
                <CardHeader>
                  <CardTitle>Feedback de la IA</CardTitle>
                  <CardDescription>Este es el análisis de tu código.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="text-sm text-foreground p-4 bg-muted/50 rounded-lg">
                        <pre className="whitespace-pre-wrap font-body">{feedback}</pre>
                    </div>
                </CardContent>
              </Card>
            )}
          </div>
        </main>
      </div>
      <Toaster />
    </>
  );
}
