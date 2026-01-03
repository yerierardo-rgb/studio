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
  code: z.string().describe('The code to be analyzed.'),
  language: z.string().describe('The programming language of the code.'),
});

export type CodeQualityCheckInput = z.infer<typeof CodeQualityCheckInputSchema>;

const CodeQualityCheckOutputSchema = z.object({
  feedback: z.string().describe('Feedback on the code readability and best practices.'),
});

export type CodeQualityCheckOutput = z.infer<typeof CodeQualityCheckOutputSchema>;

export async function codeQualityCheck(input: CodeQualityCheckInput): Promise<CodeQualityCheckOutput> {
  return codeQualityCheckFlow(input);
}

const codeQualityCheckPrompt = ai.definePrompt({
  name: 'codeQualityCheckPrompt',
  input: {schema: CodeQualityCheckInputSchema},
  output: {schema: CodeQualityCheckOutputSchema},
  prompt: `You are a code quality expert. Analyze the following code and provide feedback on its readability, adherence to best practices, and potential maintainability issues.

Language: {{{language}}}
Code:
```{{{code}}}```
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
