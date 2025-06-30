//Location tracking is a potentially sensitive application. Use responsibly and ensure compliance with all applicable laws and regulations.
'use server';
/**
 * @fileOverview Geolocation AI agent.
 *
 * - geolocateIdentifier - A function that handles the geolocation process.
 * - GeolocateIdentifierInput - The input type for the geolocateIdentifier function.
 * - GeolocateIdentifierOutput - The return type for the geolocateIdentifier function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeolocateIdentifierInputSchema = z.object({
  identifier: z
    .string()
    .describe('The identifier to geolocate (phone number, IP address, or IMEI).'),
});
export type GeolocateIdentifierInput = z.infer<typeof GeolocateIdentifierInputSchema>;

const GeolocateIdentifierOutputSchema = z.object({
  latitude: z.number().describe('The latitude of the location.'),
  longitude: z.number().describe('The longitude of the location.'),
  estimatedAddress: z
    .string()
    .describe('The estimated address of the location.'),
  confidence: z
    .number()
    .describe('A value between 0 and 1 indicating the confidence in the location data.'),
});
export type GeolocateIdentifierOutput = z.infer<typeof GeolocateIdentifierOutputSchema>;

export async function geolocateIdentifier(input: GeolocateIdentifierInput): Promise<GeolocateIdentifierOutput> {
  return geolocateIdentifierFlow(input);
}

const geolocateIdentifierPrompt = ai.definePrompt({
  name: 'geolocateIdentifierPrompt',
  input: {schema: GeolocateIdentifierInputSchema},
  output: {schema: GeolocateIdentifierOutputSchema},
  prompt: `You are an expert geolocation specialist. Your goal is to accurately determine the geographical location of a given identifier using open-source intelligence (OSINT) data. Analyze the provided identifier and cross-reference it with available online resources to determine its location.

Identifier: {{{identifier}}}

Provide the latitude, longitude, and estimated address of the location. Also, provide a confidence score (0-1) indicating the accuracy of the geolocation data.

Output the result in JSON format.`, 
});

const geolocateIdentifierFlow = ai.defineFlow(
  {
    name: 'geolocateIdentifierFlow',
    inputSchema: GeolocateIdentifierInputSchema,
    outputSchema: GeolocateIdentifierOutputSchema,
  },
  async input => {
    const {output} = await geolocateIdentifierPrompt(input);
    return output!;
  }
);
