// Get turn-by-turn directions between two locations.
'use server';

/**
 * @fileOverview Provides driving directions between a start and end location.
 *
 * - getDirections - A function that returns driving directions.
 * - GetDirectionsInput - The input type for the getDirections function.
 * - GetDirectionsOutput - The return type for the getDirections function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GetDirectionsInputSchema = z.object({
  start: z.string().describe('The starting location or address.'),
  end: z.string().describe('The destination location or address.'),
});
export type GetDirectionsInput = z.infer<typeof GetDirectionsInputSchema>;

const GetDirectionsOutputSchema = z.object({
  directions: z.array(z.object({
    step: z.number().describe('The step number in the sequence of directions.'),
    instruction: z.string().describe('The turn-by-turn instruction for this step.'),
    distance: z.string().describe('The distance to travel for this step (e.g., "0.5 miles").'),
  })).describe('An array of turn-by-turn directions.'),
});
export type GetDirectionsOutput = z.infer<typeof GetDirectionsOutputSchema>;

export async function getDirections(input: GetDirectionsInput): Promise<GetDirectionsOutput> {
  return getDirectionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'getDirectionsPrompt',
  input: {schema: GetDirectionsInputSchema},
  output: {schema: GetDirectionsOutputSchema},
  prompt: `You are a mapping and directions AI. Provide clear, turn-by-turn driving directions from the start location to the end location.

Start: {{{start}}}
End: {{{end}}}

Break down the route into individual steps. For each step, provide the instruction and the distance.`,
});

const getDirectionsFlow = ai.defineFlow(
  {
    name: 'getDirectionsFlow',
    inputSchema: GetDirectionsInputSchema,
    outputSchema: GetDirectionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
