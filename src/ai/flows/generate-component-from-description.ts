'use server';
/**
 * @fileOverview An AI agent that generates UI component code from a natural language description.
 *
 * - generateComponentFromDescription - A function that generates UI component code from a natural language description.
 * - GenerateComponentFromDescriptionInput - The input type for the generateComponentFromDescription function.
 * - GenerateComponentFromDescriptionOutput - The return type for the generateComponentFromDescription function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateComponentFromDescriptionInputSchema = z.object({
  description: z.string().describe('A natural language description of the UI component to generate.'),
  framework: z.enum(['HTML/CSS', 'React', 'Vue']).describe('The UI framework to use.'),
});
export type GenerateComponentFromDescriptionInput = z.infer<typeof GenerateComponentFromDescriptionInputSchema>;

const GenerateComponentFromDescriptionOutputSchema = z.object({
  code: z.string().describe('The generated UI component code.'),
});
export type GenerateComponentFromDescriptionOutput = z.infer<typeof GenerateComponentFromDescriptionOutputSchema>;

export async function generateComponentFromDescription(input: GenerateComponentFromDescriptionInput): Promise<GenerateComponentFromDescriptionOutput> {
  return generateComponentFromDescriptionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateComponentFromDescriptionPrompt',
  input: {schema: GenerateComponentFromDescriptionInputSchema},
  output: {schema: GenerateComponentFromDescriptionOutputSchema},
  prompt: `You are a UI component code generator. You will generate code for a UI component based on a natural language description and the specified UI framework.

Description: {{{description}}}
Framework: {{{framework}}}

Here is the generated code:`,}
);

const generateComponentFromDescriptionFlow = ai.defineFlow(
  {
    name: 'generateComponentFromDescriptionFlow',
    inputSchema: GenerateComponentFromDescriptionInputSchema,
    outputSchema: GenerateComponentFromDescriptionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
