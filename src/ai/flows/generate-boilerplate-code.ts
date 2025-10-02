'use server';

/**
 * @fileOverview Generates boilerplate code for a specific framework or library.
 *
 * - generateBoilerplateCode - A function that handles the boilerplate code generation process.
 * - GenerateBoilerplateCodeInput - The input type for the generateBoilerplateCode function.
 * - GenerateBoilerplateCodeOutput - The return type for the generateBoilerplateCode function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateBoilerplateCodeInputSchema = z.object({
  framework: z.string().describe('The framework or library to generate boilerplate code for.'),
  description: z.string().describe('The description of the code to generate.'),
});
export type GenerateBoilerplateCodeInput = z.infer<typeof GenerateBoilerplateCodeInputSchema>;

const GenerateBoilerplateCodeOutputSchema = z.object({
  code: z.string().describe('The generated boilerplate code.'),
});
export type GenerateBoilerplateCodeOutput = z.infer<typeof GenerateBoilerplateCodeOutputSchema>;

export async function generateBoilerplateCode(input: GenerateBoilerplateCodeInput): Promise<GenerateBoilerplateCodeOutput> {
  return generateBoilerplateCodeFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateBoilerplateCodePrompt',
  input: {schema: GenerateBoilerplateCodeInputSchema},
  output: {schema: GenerateBoilerplateCodeOutputSchema},
  prompt: `You are an expert software developer specializing in generating boilerplate code for various frameworks and libraries.

  You will use this information to generate the boilerplate code.

  Framework: {{{framework}}}
  Description: {{{description}}}

  Please generate the code, and set the code output field appropriately. Do not include explanations, only code. Do not use \`\`\` to surround the code. Return just the code.
  `,
});

const generateBoilerplateCodeFlow = ai.defineFlow(
  {
    name: 'generateBoilerplateCodeFlow',
    inputSchema: GenerateBoilerplateCodeInputSchema,
    outputSchema: GenerateBoilerplateCodeOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
