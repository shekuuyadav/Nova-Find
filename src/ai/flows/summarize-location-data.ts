// Summarize the location data with uncertainties for quick assessment.
'use server';

/**
 * @fileOverview Summarizes location data, including uncertainties, to allow users to quickly assess the accuracy and reliability of location information.
 *
 * - summarizeLocationData - A function that summarizes the data for a specific location.
 * - SummarizeLocationDataInput - The input type for the summarizeLocationData function.
 * - SummarizeLocationDataOutput - The return type for the summarizeLocationData function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeLocationDataInputSchema = z.object({
  locationData: z.string().describe('The location data to summarize, including latitude, longitude, estimated address, and any associated uncertainties.'),
});
export type SummarizeLocationDataInput = z.infer<typeof SummarizeLocationDataInputSchema>;

const SummarizeLocationDataOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the location data, including key details and uncertainties.'),
});
export type SummarizeLocationDataOutput = z.infer<typeof SummarizeLocationDataOutputSchema>;

export async function summarizeLocationData(input: SummarizeLocationDataInput): Promise<SummarizeLocationDataOutput> {
  return summarizeLocationDataFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeLocationDataPrompt',
  input: {schema: SummarizeLocationDataInputSchema},
  output: {schema: SummarizeLocationDataOutputSchema},
  prompt: `You are an AI assistant that summarizes location data.

  Summarize the following location data, including key details such as latitude, longitude, and estimated address. Also, include a clear assessment of any uncertainties or limitations associated with the data, so the user can quickly evaluate the accuracy and reliability of the location information.

  Location Data: {{{locationData}}} `,
});

const summarizeLocationDataFlow = ai.defineFlow(
  {
    name: 'summarizeLocationDataFlow',
    inputSchema: SummarizeLocationDataInputSchema,
    outputSchema: SummarizeLocationDataOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
