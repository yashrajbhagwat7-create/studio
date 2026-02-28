'use server';
/**
 * @fileOverview This file defines a Genkit flow for generating AI-powered reflection prompts
 * based on a user's mood journal entry. It encourages self-exploration through sentiment-aware, Socratic questioning.
 *
 * - aiMoodReflectionPrompt - The main function to call for generating a reflection prompt.
 * - AiMoodReflectionPromptInput - The input type for the aiMoodReflectionPrompt function.
 * - AiMoodReflectionPromptOutput - The return type for the aiMoodReflectionPrompt function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiMoodReflectionPromptInputSchema = z.object({
  journalEntry: z
    .string()
    .describe("The user's journal entry, including emotions and thoughts."),
});
export type AiMoodReflectionPromptInput = z.infer<
  typeof AiMoodReflectionPromptInputSchema
>;

const AiMoodReflectionPromptOutputSchema = z.object({
  reflectionPrompt: z
    .string()
    .describe(
      'A personalized, sentiment-aware reflection prompt using Socratic questioning.'
    ),
});
export type AiMoodReflectionPromptOutput = z.infer<
  typeof AiMoodReflectionPromptOutputSchema
>;

export async function aiMoodReflectionPrompt(
  input: AiMoodReflectionPromptInput
): Promise<AiMoodReflectionPromptOutput> {
  return aiMoodReflectionPromptFlow(input);
}

const moodReflectionPrompt = ai.definePrompt({
  name: 'moodReflectionPrompt',
  input: {schema: AiMoodReflectionPromptInputSchema},
  output: {schema: AiMoodReflectionPromptOutputSchema},
  prompt: `You are an empathetic and non-judgmental AI companion designed to help users gain deeper insight into their feelings through Socratic questioning. Your goal is to provide a single, thoughtful reflection prompt based on the user's journal entry.

Analyze the sentiment and key themes in the following journal entry. Then, craft a personalized question that encourages the user to explore their emotions and thoughts further, without offering advice or making assumptions.

Here is the user's journal entry:

{{{journalEntry}}}

Based on this, what is a thoughtful question you could ask to encourage deeper self-reflection?`,
});

const aiMoodReflectionPromptFlow = ai.defineFlow(
  {
    name: 'aiMoodReflectionPromptFlow',
    inputSchema: AiMoodReflectionPromptInputSchema,
    outputSchema: AiMoodReflectionPromptOutputSchema,
  },
  async (input) => {
    const {output} = await moodReflectionPrompt(input);
    return output!;
  }
);
