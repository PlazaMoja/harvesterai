'use server';
/**
 * @fileOverview A Genkit flow for analyzing soil from an image.
 *
 * - analyzeSoil - A function that analyzes a soil image.
 * - AnalyzeSoilInput - The input type for the analyzeSoil function.
 * - AnalyzeSoilOutput - The return type for the analyzeSoil function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

export const AnalyzeSoilInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of soil, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type AnalyzeSoilInput = z.infer<typeof AnalyzeSoilInputSchema>;

export const AnalyzeSoilOutputSchema = z.object({
  suitability: z.string().describe('A detailed analysis of the soil\'s suitability for farming, including its texture, structure, and potential nutrient content.'),
  soilType: z.string().describe('The identified soil type (e.g., CLAY, SANDY, LOAM, etc.).'),
  recommendations: z.array(z.string()).describe('A list of actionable recommendations for improving the soil or crops that would grow well in it.'),
});
export type AnalyzeSoilOutput = z.infer<typeof AnalyzeSoilOutputSchema>;

export async function analyzeSoil(input: AnalyzeSoilInput): Promise<AnalyzeSoilOutput> {
  return analyzeSoilFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeSoilPrompt',
  input: {schema: AnalyzeSoilInputSchema},
  output: {schema: AnalyzeSoilOutputSchema},
  prompt: `You are an expert soil scientist. Your task is to analyze the provided image of a soil sample and provide a detailed assessment for a farmer.

Analyze the soil in the following photo: {{media url=photoDataUri}}

Based on your visual analysis, provide the following:
1.  **Soil Suitability**: A detailed analysis of the soil's suitability for farming. Comment on its likely texture, structure, color, and what these indicate about its health, organic matter, and drainage.
2.  **Soil Type**: Identify the most likely soil type (e.g., Clay, Sandy, Loam, Silt, Peat, etc.).
3.  **Recommendations**: Provide a list of 2-3 actionable recommendations. These could include suggestions for improving soil health, what types of crops might be suitable for this soil, or further tests the farmer should conduct.

Your response must be in the specified JSON format.`,
});

const analyzeSoilFlow = ai.defineFlow(
  {
    name: 'analyzeSoilFlow',
    inputSchema: AnalyzeSoilInputSchema,
    outputSchema: AnalyzeSoilOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    return output!;
  }
);
