import type { Farmer, Farm, DashboardOutput, AdaptiveRecommendation, YieldPrediction, ProvincialWeather } from '@/lib/types';
import { Language, LiteracyLevel, SoilType, IrrigationMethod, RecommendationType, OverallRiskLevel } from '@/lib/types';

const thandiMokoena: Omit<Farmer, 'farms'> = {
  farmerId: 1,
  name: 'Thandi Mokoena',
  language: Language.ISIZULU,
  literacyLevel: LiteracyLevel.MEDIUM,
  contactNumber: '+27711234567',
  location: 'Mpumalanga',
};

const farm1: Omit<Farm, 'farmer'> = {
  farmId: 101,
  location: 'Bethal, Mpumalanga',
  sizeInHectares: 150,
  soilType: SoilType.SANDY_LOAM,
  irrigationMethod: IrrigationMethod.SPRINKLER,
  currentCrops: ['Maize', 'Soybeans'],
  financialGoals: 'Increase yield by 15% and diversify with a high-value cash crop.',
  images: ['https://picsum.photos/seed/farm1/1200/800'],
};

const farm2: Omit<Farm, 'farmer'> = {
  farmId: 102,
  location: 'Ermelo, Mpumalanga',
  sizeInHectares: 75,
  soilType: SoilType.CLAY,
  irrigationMethod: IrrigationMethod.DRIP,
  currentCrops: ['Potatoes'],
  financialGoals: 'Maximize profit from potato yield and improve soil health.',
  images: ['https://picsum.photos/seed/farm2/1200/800'],
};

export const mockFarmer: Farmer = {
  ...thandiMokoena,
  farms: [
    { ...farm1, farmer: thandiMokoena as Farmer },
    { ...farm2, farmer: thandiMokoena as Farmer },
  ],
};

export const mockDashboardData: Record<number, DashboardOutput> = {
  101: {
    outputId: 201,
    farm: { ...farm1, farmer: mockFarmer },
    recommendedCrops: [{ cropId: 1, name: 'Maize' }, { cropId: 2, name: 'Soybeans' }, { cropId: 5, name: 'Sunflowers' }],
    predictedYieldTons: 1200,
    expectedProfitZAR: 4500000,
    climateAlerts: [
      'Heatwave expected in mid-January, risk of heat stress on crops.',
      'Below-average rainfall forecast for February.'
    ],
    pestWarnings: [
      'High risk of Fall Armyworm infestation in Maize.',
      'Monitor for Soybean Aphids.'
    ],
    seasonalPlan: 'Focus on early planting for Maize to avoid the worst of the January heat. Implement water conservation strategies for the expected dry spell in February. Scout fields weekly for Fall Armyworm and have targeted pesticides ready. Sunflowers are recommended as a resilient and profitable third crop.',
    generatedAt: new Date().toISOString(),
  },
  102: {
    outputId: 202,
    farm: { ...farm2, farmer: mockFarmer },
    recommendedCrops: [{ cropId: 3, name: 'Potatoes' }, { cropId: 6, name: 'Cabbage' }],
    predictedYieldTons: 3000,
    expectedProfitZAR: 2800000,
    climateAlerts: [
      'Risk of late-season frost in April.',
      'Increased humidity may promote fungal growth.'
    ],
    pestWarnings: [
      'Watch for Potato Tuber Moth.',
      'High risk of Late Blight due to humidity.'
    ],
    seasonalPlan: 'Ensure consistent irrigation with the drip system but avoid over-watering to manage fungal risk. Apply preventative fungicide for Late Blight. Plan harvest schedule to mitigate late-frost risk. Cabbage is a good rotation crop to improve soil structure after potatoes.',
    generatedAt: new Date().toISOString(),
  }
};

export const mockYieldPredictions: Record<number, YieldPrediction[]> = {
  101: [
    { predictionId: 301, farm: { ...farm1, farmer: mockFarmer }, crop: { cropId: 1, name: 'Maize' }, expectedYieldTons: 8, expectedProfitZAR: 30000, generatedAt: new Date(new Date().setMonth(new Date().getMonth() - 2)).toISOString() },
    { predictionId: 302, farm: { ...farm1, farmer: mockFarmer }, crop: { cropId: 1, name: 'Maize' }, expectedYieldTons: 8.5, expectedProfitZAR: 32000, generatedAt: new Date(new Date().setMonth(new Date().getMonth() - 1)).toISOString() },
    { predictionId: 303, farm: { ...farm1, farmer: mockFarmer }, crop: { cropId: 1, name: 'Maize' }, expectedYieldTons: 9, expectedProfitZAR: 35000, generatedAt: new Date().toISOString() },
    { predictionId: 304, farm: { ...farm1, farmer: mockFarmer }, crop: { cropId: 2, name: 'Soybeans' }, expectedYieldTons: 3, expectedProfitZAR: 25000, generatedAt: new Date(new Date().setMonth(new Date().getMonth() - 2)).toISOString() },
    { predictionId: 305, farm: { ...farm1, farmer: mockFarmer }, crop: { cropId: 2, name: 'Soybeans' }, expectedYieldTons: 3.2, expectedProfitZAR: 27000, generatedAt: new Date(new Date().setMonth(new Date().getMonth() - 1)).toISOString() },
    { predictionId: 306, farm: { ...farm1, farmer: mockFarmer }, crop: { cropId: 2, name: 'Soybeans' }, expectedYieldTons: 3.5, expectedProfitZAR: 29000, generatedAt: new Date().toISOString() },
  ],
  102: [
    // Add data for farm 2 if needed
  ]
};

export const mockAdaptiveRecommendations: Record<number, AdaptiveRecommendation[]> = {
  101: [
    {
      recommendationId: 401,
      farm: { ...farm1, farmer: mockFarmer },
      crop: { cropId: 1, name: 'Maize' },
      recommendationType: RecommendationType.INTERVENTION,
      reason: 'Based on the high risk of Fall Armyworm and the predicted heatwave, consider applying a biostimulant to improve crop resilience and prepare for early scouting.',
      generatedAt: new Date().toISOString(),
    },
    {
      recommendationId: 402,
      farm: { ...farm1, farmer: mockFarmer },
      recommendationType: RecommendationType.IRRIGATION_CHANGE,
      reason: 'With below-average rainfall expected, adjust sprinkler schedules to water early in the morning to reduce evaporation and ensure deep soil moisture.',
      generatedAt: new Date().toISOString(),
    },
  ],
  102: [
    {
      recommendationId: 403,
      farm: { ...farm2, farmer: mockFarmer },
      crop: { cropId: 3, name: 'Potatoes' },
      recommendationType: RecommendationType.PEST_CONTROL,
      reason: 'High humidity increases Late Blight risk. A preventative, systemic fungicide application is recommended within the next 7-10 days.',
      generatedAt: new Date().toISOString(),
    },
  ]
};

export const mockRiskAssessment = {
  101: {
    riskId: 501,
    farm: { ...farm1, farmer: mockFarmer },
    droughtProbability: 0.6,
    pestProbability: 0.75,
    marketVolatilityProbability: 0.3,
    overallRiskLevel: OverallRiskLevel.HIGH,
    generatedAt: new Date().toISOString(),
  },
  102: {
    riskId: 502,
    farm: { ...farm2, farmer: mockFarmer },
    droughtProbability: 0.2,
    pestProbability: 0.8,
    marketVolatilityProbability: 0.4,
    overallRiskLevel: OverallRiskLevel.HIGH,
    generatedAt: new Date().toISOString(),
  }
};

export const mockProvincialWeather: ProvincialWeather[] = [
  {
    province: 'Gauteng',
    temperature: 23,
    rainfall: 2,
    humidity: 60,
    wind: 12,
    updatedAt: '2026-03-28',
  },
  {
    province: 'KwaZulu-Natal',
    temperature: 27,
    rainfall: 8,
    humidity: 75,
    wind: 9,
    updatedAt: '2026-03-28',
  },
  {
    province: 'Western Cape',
    temperature: 19,
    rainfall: 0,
    humidity: 55,
    wind: 20,
    updatedAt: '2026-03-28',
  },
  {
    province: 'Free State',
    temperature: 21,
    rainfall: 1,
    humidity: 50,
    wind: 15,
    updatedAt: '2026-03-28',
  },
  {
    province: 'Eastern Cape',
    temperature: 22,
    rainfall: 3,
    humidity: 65,
    wind: 10,
    updatedAt: '2026-03-28',
  },
];
