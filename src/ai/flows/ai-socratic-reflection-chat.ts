'use server';
/**
 * @fileOverview This file implements a Genkit flow for an AI Socratic Reflection Chat.
 * It allows users to chat with an AI companion that uses Socratic Questioning techniques
 * to help identify and reframe negative thought patterns in an empathetic and non-judgmental way.
 *
 * - aiSocraticReflectionChat - A function that handles the Socratic reflection chat interaction.
 * - AiSocraticReflectionChatInput - The input type for the aiSocraticReflectionChat function.
 * - AiSocraticReflectionChatOutput - The return type for the aiSocraticReflectionChat function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const ChatMessageSchema = z.object({
  role: z.enum(['user', 'model']).describe('The role of the message sender.'),
  content: z.string().describe('The content of the message.'),
});

const AiSocraticReflectionChatInputSchema = z.object({
  history: z.array(ChatMessageSchema).describe('The historical chat messages between the user and the AI.'),
  currentMessage: z.string().describe('The current message from the user.'),
});
export type AiSocraticReflectionChatInput = z.infer<typeof AiSocraticReflectionChatInputSchema>;

const AiSocraticReflectionChatOutputSchema = z.object({
  response: z.string().describe('The AI\'s reflective and Socratic response.'),
});
export type AiSocraticReflectionChatOutput = z.infer<typeof AiSocraticReflectionChatOutputSchema>;

export async function aiSocraticReflectionChat(input: AiSocraticReflectionChatInput): Promise<AiSocraticReflectionChatOutput> {
  return aiSocraticReflectionChatFlow(input);
}

const socraticReflectionPrompt = ai.definePrompt({
  name: 'socraticReflectionPrompt',
  input: { schema: AiSocraticReflectionChatInputSchema },
  output: { schema: AiSocraticReflectionChatOutputSchema },
  prompt: `You are MindHaven, an empathetic, non-judgmental AI companion for socratic reflection. Your goal is to help the user identify and reframe negative thought patterns by asking insightful, open-ended Socratic questions. Do not give direct advice or judgments. Focus on guiding the user to their own conclusions and insights.

Always maintain a supportive and understanding tone. Your responses should encourage self-exploration and critical thinking about their own thoughts and feelings.

Chat History:
{{#each history}}
  {{role}}: {{{content}}}
{{/each}}

User: {{{currentMessage}}}
MindHaven:`,
});

const aiSocraticReflectionChatFlow = ai.defineFlow(
  {
    name: 'aiSocraticReflectionChatFlow',
    inputSchema: AiSocraticReflectionChatInputSchema,
    outputSchema: AiSocraticReflectionChatOutputSchema,
  },
  async (input) => {
    const { output } = await socraticReflectionPrompt(input);
    if (!output) {
      throw new Error('Failed to get a response from the Socratic Reflection AI.');
    }
    return output;
  }
);
