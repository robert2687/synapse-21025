'use server';

/**
 * @fileOverview A flow for providing intelligent code completion suggestions.
 *
 * - intelligentCodeCompletion - A function that suggests code snippets and function parameters based on the context of the code.
 * - IntelligentCodeCompletionInput - The input type for the intelligentCodeCompletion function.
 * - IntelligentCodeCompletionOutput - The return type for the intelligentCodeCompletion function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const IntelligentCodeCompletionInputSchema = z.object({
  codeContext: z.string().describe('The surrounding code context for which to provide completion suggestions.'),
  language: z.string().describe('The programming language of the code context.'),
});
export type IntelligentCodeCompletionInput = z.infer<typeof IntelligentCodeCompletionInputSchema>;

const IntelligentCodeCompletionOutputSchema = z.object({
  suggestions: z.array(z.string()).describe('An array of code completion suggestions.'),
});
export type IntelligentCodeCompletionOutput = z.infer<typeof IntelligentCodeCompletionOutputSchema>;

export async function intelligentCodeCompletion(input: IntelligentCodeCompletionInput): Promise<IntelligentCodeCompletionOutput> {
  return intelligentCodeCompletionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'intelligentCodeCompletionPrompt',
  input: {schema: IntelligentCodeCompletionInputSchema},
  output: {schema: IntelligentCodeCompletionOutputSchema},
  prompt: `You are an AI code completion assistant. Given the following code context, provide a list of code completion suggestions.

Language: {{{language}}}
Context:
{{codeContext}}

Suggestions should be relevant to the context and the specified language. Return the suggestions as a JSON array of strings.  Do not provide any surrounding explanation, only the JSON array.
`,
});

const intelligentCodeCompletionFlow = ai.defineFlow(
  {
    name: 'intelligentCodeCompletionFlow',
    inputSchema: IntelligentCodeCompletionInputSchema,
    outputSchema: IntelligentCodeCompletionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
