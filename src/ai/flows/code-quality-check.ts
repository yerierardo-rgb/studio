'use server';

/**
 * @fileOverview Code quality check flow using Genkit.
 *
 * - codeQualityCheck - Analyzes code for readability and best practices.
 * - CodeQualityCheckInput - Input type for the codeQualityCheck function.
 * - CodeQualityCheckOutput - Return type for the codeQualityCheck function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CodeQualityCheckInputSchema = z.object({
  code: z.string().describe('El código a analizar.'),
  language: z.string().describe('El lenguaje de programación del código.'),
});

export type CodeQualityCheckInput = z.infer<typeof CodeQualityCheckInputSchema>;

const CodeQualityCheckOutputSchema = z.object({
  feedback: z.string().describe('Feedback sobre la legibilidad del código y las mejores prácticas.'),
});

export type CodeQualityCheckOutput = z.infer<typeof CodeQualityCheckOutputSchema>;

export async function codeQualityCheck(input: CodeQualityCheckInput): Promise<CodeQualityCheckOutput> {
  return codeQualityCheckFlow(input);
}

const codeQualityCheckPrompt = ai.definePrompt({
  name: 'codeQualityCheckPrompt',
  input: {schema: CodeQualityCheckInputSchema},
  output: {schema: CodeQualityCheckOutputSchema},
  prompt: `Eres un experto en calidad de código. Analiza el siguiente código y proporciona comentarios sobre su legibilidad, cumplimiento de las mejores prácticas y posibles problemas de mantenimiento.

Lenguaje: {{{language}}}
Código:
\`\`\`{{{code}}}\`\`\`
`,
});

const codeQualityCheckFlow = ai.defineFlow(
  {
    name: 'codeQualityCheckFlow',
    inputSchema: CodeQualityCheckInputSchema,
    outputSchema: CodeQualityCheckOutputSchema,
  },
  async input => {
    const {output} = await codeQualityCheckPrompt(input);
    return output!;
  }
);
