import { config } from 'dotenv';
config();

import '@/ai/flows/generate-seasonal-plan.ts';
import '@/ai/flows/generate-adaptive-recommendation.ts';
import '@/ai/flows/analyze-soil.ts';
