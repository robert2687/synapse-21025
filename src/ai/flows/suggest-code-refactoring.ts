'use server';
/**
 * @fileOverview Provides code refactoring suggestions based on project-level code understanding.
 *
 * - suggestCodeRefactoring - A function that suggests code refactoring opportunities.
 * - SuggestCodeRefactoringInput - The input type for the suggestCodeRefactoring function.
 * - SuggestCodeRefactoringOutput - The return type for the suggestCodeRefactoring function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestCodeRefactoringInputSchema = z.object({
  codebaseContext: z.string().describe('The current project codebase, including file structure and dependencies.'),
  currentFile: z.string().describe('The content of the file currently being edited.'),
  cursorPosition: z.number().describe('The current cursor position in the file.'),
});
export type SuggestCodeRefactoringInput = z.infer<typeof SuggestCodeRefactoringInputSchema>;

const SuggestCodeRefactoringOutputSchema = z.object({
  suggestions: z.array(
    z.object({
      description: z.string().describe('A description of the refactoring suggestion.'),
      codeSnippet: z.string().describe('The refactored code snippet.'),
      startPosition: z.number().describe('The starting position of the code to be refactored.'),
      endPosition: z.number().describe('The ending position of the code to be refactored.'),
    })
  ).describe('An array of code refactoring suggestions.'),
});
export type SuggestCodeRefactoringOutput = z.infer<typeof SuggestCodeRefactoringOutputSchema>;

export async function suggestCodeRefactoring(input: SuggestCodeRefactoringInput): Promise<SuggestCodeRefactoringOutput> {
  return suggestCodeRefactoringFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestCodeRefactoringPrompt',
  input: {schema: SuggestCodeRefactoringInputSchema},
  output: {schema: SuggestCodeRefactoringOutputSchema},
  prompt: `You are an AI code assistant that suggests code refactoring opportunities based on the provided codebase context, current file content, and cursor position.

Analyze the code and provide a list of refactoring suggestions. Each suggestion should include a description, the refactored code snippet, and the start and end positions of the code to be refactored.

Codebase Context: {{{codebaseContext}}}
Current File Content: {{{currentFile}}}
Cursor Position: {{{cursorPosition}}}

Please provide the suggestions in the following JSON format:
{
  "suggestions": [
    {
      "description": "A description of the refactoring suggestion.",
      "codeSnippet": "The refactored code snippet.",
      "startPosition": 123,
      "endPosition": 456
    }
  ]
}`,
});

const suggestCodeRefactoringFlow = ai.defineFlow(
  {
    name: 'suggestCodeRefactoringFlow',
    inputSchema: SuggestCodeRefactoringInputSchema,
    outputSchema: SuggestCodeRefactoringOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
