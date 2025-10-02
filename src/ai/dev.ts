import { config } from 'dotenv';
config();

import '@/ai/flows/intelligent-code-completion.ts';
import '@/ai/flows/generate-component-from-description.ts';
import '@/ai/flows/suggest-code-refactoring.ts';
import '@/ai/flows/generate-boilerplate-code.ts';
import '@/ai/flows/automatically-fix-code-errors.ts';