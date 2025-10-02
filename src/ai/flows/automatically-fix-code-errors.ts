// src/ai/flows/automatically-fix-code-errors.ts
'use server';
/**
 * @fileOverview Automatically analyzes and fixes code errors reported by linters, compilers, or test scripts.
 *
 * - automaticallyFixCodeErrors - A function that handles the automatic code error fixing process.
 * - AutomaticallyFixCodeErrorsInput - The input type for the automaticallyFixCodeErrors function.
 * - AutomaticallyFixCodeErrorsOutput - The return type for the automaticallyFixCodeErrors function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AutomaticallyFixCodeErrorsInputSchema = z.object({
  code: z.string().describe('The code to analyze and fix.'),
  errorReport: z.string().describe('The error report from the linter, compiler, or test script.'),
});
export type AutomaticallyFixCodeErrorsInput = z.infer<typeof AutomaticallyFixCodeErrorsInputSchema>;

const AutomaticallyFixCodeErrorsOutputSchema = z.object({
  fixedCode: z.string().describe('The code with the reported errors fixed.'),
  explanation: z.string().describe('An explanation of the changes made to fix the errors.'),
});
export type AutomaticallyFixCodeErrorsOutput = z.infer<typeof AutomaticallyFixCodeErrorsOutputSchema>;

export async function automaticallyFixCodeErrors(input: AutomaticallyFixCodeErrorsInput): Promise<AutomaticallyFixCodeErrorsOutput> {
  return automaticallyFixCodeErrorsFlow(input);
}

const automaticallyFixCodeErrorsPrompt = ai.definePrompt({
  name: 'automaticallyFixCodeErrorsPrompt',
  input: {schema: AutomaticallyFixCodeErrorsInputSchema},
  output: {schema: AutomaticallyFixCodeErrorsOutputSchema},
  prompt: `You are an AI agent that automatically fixes code errors based on error reports.

  Analyze the provided code and error report, and then fix the code to resolve the reported errors.
  Provide an explanation of the changes you made to fix the errors.

  Code:
  {{code}}

  Error Report:
  {{errorReport}}

  Fixed Code:`,
});

const automaticallyFixCodeErrorsFlow = ai.defineFlow(
  {
    name: 'automaticallyFixCodeErrorsFlow',
    inputSchema: AutomaticallyFixCodeErrorsInputSchema,
    outputSchema: AutomaticallyFixCodeErrorsOutputSchema,
  },
  async input => {
    const {output} = await automaticallyFixCodeErrorsPrompt(input);
    return output!;
  }
);
