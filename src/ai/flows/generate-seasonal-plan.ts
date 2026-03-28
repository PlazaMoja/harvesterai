'use server';
/**
 * @fileOverview A Genkit flow for generating a comprehensive seasonal plan for a farm.
 *
 * - generateSeasonalPlan - A function that generates a seasonal plan based on farm data.
 * - SeasonalPlanGenerationInput - The input type for the generateSeasonalPlan function.
 * - SeasonalPlanGenerationOutput - The return type for the generateSeasonalPlan function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

// Input Schema
const SeasonalPlanGenerationInputSchema = z.object({
  farmId: z.number().describe('The ID of the farm for which the seasonal plan is generated.'),
  recommendedCrops: z.array(z.string()).describe('A list of crop names recommended for the farm.'),
  predictedYieldTons: z.number().optional().describe('The predicted yield in tons for the upcoming season.'),
  expectedProfitZAR: z.number().optional().describe('The expected profit in ZAR for the upcoming season.'),
  climateAlerts: z.array(z.string()).optional().describe('A list of climate-related alerts for the farm.'),
  pestWarnings: z.array(z.string()).optional().describe('A list of pest and disease warnings for the farm.'),
  marketInsights: z.string().optional().describe('A summary of market insights relevant to the farm\'s crops.'),
});
export type SeasonalPlanGenerationInput = z.infer<typeof SeasonalPlanGenerationInputSchema>;

// Output Schema
const SeasonalPlanGenerationOutputSchema = z.object({
  seasonalPlan: z.string().describe('A comprehensive seasonal plan text summary for the farm, detailing key recommendations, risk mitigation strategies, financial strategy, and an operational summary.'),
});
export type SeasonalPlanGenerationOutput = z.infer<typeof SeasonalPlanGenerationOutputSchema>;

// Prompt definition
const seasonalPlanPrompt = ai.definePrompt({
  name: 'seasonalPlanPrompt',
  input: { schema: SeasonalPlanGenerationInputSchema },
  output: { schema: SeasonalPlanGenerationOutputSchema },
  prompt: `You are an expert agricultural planner. Your task is to synthesize the provided farm data into a coherent and actionable seasonal plan.
The plan should be a comprehensive text summary, focusing on operational strategy for the upcoming season.

Farm ID: {{{farmId}}}

Recommended Crops:
{{#each recommendedCrops}}
- {{{this}}}
{{/each}}

{{#if predictedYieldTons}}
Predicted Yield: {{{predictedYieldTons}}} tons
{{/if}}

{{#if expectedProfitZAR}}
Expected Profit: ZAR {{{expectedProfitZAR}}}
{{/if शैक्षणिक}

{{#if climateAlerts}}
Climate Alerts:
{{#each climateAlerts}}
- {{{this}}}
{{/each}}
{{/if}}

{{#if pestWarnings}}
Pest and Disease Warnings:
{{#each pestWarnings}}
- {{{this}}}
{{/each}}
{{/if}}

{{#if marketInsights}}
Market Insights: {{{marketInsights}}}
{{/if}}

Based on the above information, generate a comprehensive seasonal plan for the farm. The plan should include:
1.  **Key Recommendations**: What crops to focus on and why.
2.  **Risk Mitigation**: How to address climate alerts and pest warnings.
3.  **Financial Strategy**: How to maximize predicted yields and profit, incorporating market insights.
4.  **Operational Summary**: A brief overview of the key activities for the season.

Ensure the output is a JSON object with a single field named 'seasonalPlan' containing the full text summary.
`,
});

// Flow definition
const seasonalPlanGenerationFlow = ai.defineFlow(
  {
    name: 'seasonalPlanGenerationFlow',
    inputSchema: SeasonalPlanGenerationInputSchema,
    outputSchema: SeasonalPlanGenerationOutputSchema,
  },
  async (input) => {
    const { output } = await seasonalPlanPrompt(input);
    return output!;
  }
);

// Wrapper function
export async function generateSeasonalPlan(input: SeasonalPlanGenerationInput): Promise<SeasonalPlanGenerationOutput> {
  return seasonalPlanGenerationFlow(input);
}
