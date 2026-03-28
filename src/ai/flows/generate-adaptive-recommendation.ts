'use server';
/**
 * @fileOverview A Genkit flow for generating personalized agricultural recommendations.
 *
 * - generateAdaptiveRecommendation - A function that handles the generation of adaptive recommendations.
 * - AdaptiveRecommendationInput - The input type for the generateAdaptiveRecommendation function.
 * - AdaptiveRecommendationOutput - The return type for the generateAdaptiveRecommendation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AdaptiveRecommendationInputSchema = z.object({
  farmId: z.number().describe('The ID of the farm for which to generate recommendations.'),
  farmerLanguage: z.enum(['ENGLISH', 'ISIZULU', 'ISIXHOSA', 'AFRIKAANS']).describe('The preferred language of the farmer for the recommendations.'),
  farmLocation: z.string().describe('The geographical location of the farm.'),
  farmSizeInHectares: z.number().optional().describe('The size of the farm in hectares.'),
  soilType: z.string().optional().describe('The soil type of the farm (e.g., CLAY, SANDY, LOAM).'),
  irrigationMethod: z.string().optional().describe('The primary irrigation method used on the farm (e.g., DRIP, SPRINKLER).'),
  currentCrops: z.array(z.string()).optional().describe('A list of names of crops currently planted on the farm.'),
  financialGoals: z.string().optional().describe('The farmer\'s financial goals for the farm.'),
  soilDataSummary: z.string().optional().describe('A summary of the latest soil data for the farm (e.g., pH, nutrient levels, organic carbon).'),
  weatherDataSummary: z.string().optional().describe('A summary of recent and forecast weather data for the farm (e.g., temperature, rainfall, humidity, wind speed).'),
  yieldPredictionSummary: z.string().optional().describe('A summary of the latest yield predictions for the farm\'s crops, including expected yield and profit.'),
  pestDiseasePredictionSummary: z.string().optional().describe('A summary of the latest pest and disease risk predictions for the farm\'s crops, including risk levels and potential types.'),
  riskAssessmentSummary: z.string().optional().describe('A summary of the overall risk assessment for the farm (e.g., drought probability, pest probability, market volatility, overall risk level).'),
  notes: z.string().optional().describe('Any additional notes or specific concerns from the farmer that should be considered.'),
  climateAlerts: z.array(z.string()).optional().describe('A list of climate-related alerts for the farm.'),
  pestWarnings: z.array(z.string()).optional().describe('A list of pest and disease warnings for the farm.'),
});

export type AdaptiveRecommendationInput = z.infer<typeof AdaptiveRecommendationInputSchema>;

const AdaptiveRecommendationTypeSchema = z.enum([
  'CROP_SWAP',
  'INTERVENTION',
  'PLANTING_ADJUSTMENT',
  'IRRIGATION_CHANGE',
  'FERTILIZER_APPLICATION',
  'PEST_CONTROL',
  'HARVEST_TIMING',
]);

const AdaptiveRecommendationSchema = z.object({
  recommendationType: AdaptiveRecommendationTypeSchema.describe('The type of agricultural recommendation being given.'),
  cropName: z.string().optional().describe('The name of the specific crop this recommendation applies to, if relevant.'),
  reason: z.string().describe('The detailed reason and justification for this recommendation, explaining why it is suggested based on the provided farm data.'),
});

export type AdaptiveRecommendation = z.infer<typeof AdaptiveRecommendationSchema>;

const AdaptiveRecommendationOutputSchema = z.array(AdaptiveRecommendationSchema).describe('A list of actionable agricultural recommendations for the farm.');

export type AdaptiveRecommendationOutput = z.infer<typeof AdaptiveRecommendationOutputSchema>;

export async function generateAdaptiveRecommendation(input: AdaptiveRecommendationInput): Promise<AdaptiveRecommendationOutput> {
  return generateAdaptiveRecommendationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateAdaptiveRecommendationPrompt',
  input: {schema: AdaptiveRecommendationInputSchema},
  output: {schema: AdaptiveRecommendationOutputSchema},
  prompt: `You are an expert agricultural advisor for HarvesterAI. Your goal is to provide clear, actionable, and personalized agricultural recommendations to farmers based on their specific farm data. The recommendations should help optimize farm performance.

Analyze the following farm data:

Farm ID: {{{farmId}}}
Farmer's Preferred Language: {{{farmerLanguage}}}
Farm Location: {{{farmLocation}}}
{{#if farmSizeInHectares}}Farm Size: {{{farmSizeInHectares}}} hectares{{/if}}
{{#if soilType}}Soil Type: {{{soilType}}}{{/if}}
{{#if irrigationMethod}}Irrigation Method: {{{irrigationMethod}}}{{/if}}
{{#if currentCrops.length}}Current Crops: {{#each currentCrops}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}{{/if}}
{{#if financialGoals}}Financial Goals: {{{financialGoals}}}{{/if}}
{{#if soilDataSummary}}Latest Soil Data Summary: {{{soilDataSummary}}}{{/if}}
{{#if weatherDataSummary}}Latest Weather Data Summary: {{{weatherDataSummary}}}{{/if}}
{{#if yieldPredictionSummary}}Latest Yield Prediction Summary: {{{yieldPredictionSummary}}}{{/if}}
{{#if pestDiseasePredictionSummary}}Latest Pest and Disease Prediction Summary: {{{pestDiseasePredictionSummary}}}{{/if}}
{{#if riskAssessmentSummary}}Overall Risk Assessment Summary: {{{riskAssessmentSummary}}}{{/if}}
{{#if notes}}Additional Farmer Notes/Concerns: {{{notes}}}{{/if}}

Based on this data, provide a list of 1 to 3 adaptive agricultural recommendations. Each recommendation must include its type, a detailed reason explaining the data-driven justification, and optionally the specific crop it applies to. The response must be a JSON array of objects, exactly matching the provided output schema. Ensure the reasons are comprehensive and actionable.

Respond in {{{farmerLanguage}}}.`,
});

const generateAdaptiveRecommendationFlow = ai.defineFlow(
  {
    name: 'generateAdaptiveRecommendationFlow',
    inputSchema: AdaptiveRecommendationInputSchema,
    outputSchema: AdaptiveRecommendationOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    return output!;
  }
);
