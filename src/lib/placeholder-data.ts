import type { Farmer, Farm, DashboardOutput, AdaptiveRecommendation, YieldPrediction, ProvincialWeather, Crop, SoilData } from '@/lib/types';
import { Language, LiteracyLevel, SoilType, IrrigationMethod, RecommendationType, OverallRiskLevel, CropCategory, FertilityLevel } from '@/lib/types';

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
    { predictionId: 307, farm: { ...farm2, farmer: mockFarmer }, crop: { cropId: 3, name: 'Potatoes' }, expectedYieldTons: 40, expectedProfitZAR: 200000, generatedAt: new Date(new Date().setMonth(new Date().getMonth() - 2)).toISOString() },
    { predictionId: 308, farm: { ...farm2, farmer: mockFarmer }, crop: { cropId: 3, name: 'Potatoes' }, expectedYieldTons: 42, expectedProfitZAR: 210000, generatedAt: new Date(new Date().setMonth(new Date().getMonth() - 1)).toISOString() },
    { predictionId: 309, farm: { ...farm2, farmer: mockFarmer }, crop: { cropId: 3, name: 'Potatoes' }, expectedYieldTons: 45, expectedProfitZAR: 225000, generatedAt: new Date().toISOString() },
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

// Helper to create dates for the next 7 days
const createForecastDates = () => {
    const dates = [];
    const today = new Date('2026-03-29T12:00:00.000Z'); // Use a fixed start date
    for (let i = 0; i < 7; i++) {
        const nextDay = new Date(today);
        nextDay.setDate(today.getDate() + i);
        dates.push(nextDay.toISOString().split('T')[0]); // 'YYYY-MM-DD'
    }
    return dates;
};

const forecastDates = createForecastDates();

export const mockProvincialWeather: ProvincialWeather[] = [
  {
    province: 'Gauteng',
    updatedAt: new Date('2026-03-28T10:00:00.000Z').toISOString(),
    forecast: [
      { date: forecastDates[0], condition: 'Partly Cloudy', temperature: 24, rainfall: 2, humidity: 60, wind: 15 },
      { date: forecastDates[1], condition: 'Rainy', temperature: 22, rainfall: 10, humidity: 75, wind: 18 },
      { date: forecastDates[2], condition: 'Sunny', temperature: 26, rainfall: 0, humidity: 55, wind: 12 },
      { date: forecastDates[3], condition: 'Sunny', temperature: 27, rainfall: 0, humidity: 50, wind: 10 },
      { date: forecastDates[4], condition: 'Partly Cloudy', temperature: 25, rainfall: 1, humidity: 58, wind: 14 },
      { date: forecastDates[5], condition: 'Rainy', temperature: 23, rainfall: 8, humidity: 70, wind: 20 },
      { date: forecastDates[6], condition: 'Cloudy', temperature: 22, rainfall: 4, humidity: 68, wind: 16 },
    ],
  },
  {
    province: 'KwaZulu-Natal',
    updatedAt: new Date('2026-03-28T10:00:00.000Z').toISOString(),
    forecast: [
      { date: forecastDates[0], condition: 'Rainy', temperature: 27, rainfall: 15, humidity: 80, wind: 12 },
      { date: forecastDates[1], condition: 'Rainy', temperature: 26, rainfall: 20, humidity: 85, wind: 15 },
      { date: forecastDates[2], condition: 'Partly Cloudy', temperature: 28, rainfall: 5, humidity: 78, wind: 10 },
      { date: forecastDates[3], condition: 'Sunny', temperature: 29, rainfall: 0, humidity: 72, wind: 8 },
      { date: forecastDates[4], condition: 'Partly Cloudy', temperature: 28, rainfall: 2, humidity: 75, wind: 11 },
      { date: forecastDates[5], condition: 'Rainy', temperature: 26, rainfall: 12, humidity: 82, wind: 14 },
      { date: forecastDates[6], condition: 'Rainy', temperature: 25, rainfall: 18, humidity: 88, wind: 16 },
    ],
  },
  {
    province: 'Western Cape',
    updatedAt: new Date('2026-03-28T10:00:00.000Z').toISOString(),
    forecast: [
      { date: forecastDates[0], condition: 'Sunny', temperature: 22, rainfall: 0, humidity: 50, wind: 25 },
      { date: forecastDates[1], condition: 'Sunny', temperature: 23, rainfall: 0, humidity: 48, wind: 22 },
      { date: forecastDates[2], condition: 'Partly Cloudy', temperature: 21, rainfall: 1, humidity: 55, wind: 18 },
      { date: forecastDates[3], condition: 'Rainy', temperature: 19, rainfall: 8, humidity: 65, wind: 28 },
      { date: forecastDates[4], condition: 'Rainy', temperature: 18, rainfall: 12, humidity: 70, wind: 30 },
      { date: forecastDates[5], condition: 'Partly Cloudy', temperature: 20, rainfall: 3, humidity: 60, wind: 20 },
      { date: forecastDates[6], condition: 'Sunny', temperature: 22, rainfall: 0, humidity: 52, wind: 15 },
    ],
  },
    {
    province: 'Free State',
    updatedAt: new Date('2026-03-28T10:00:00.000Z').toISOString(),
    forecast: [
      { date: forecastDates[0], condition: 'Sunny', temperature: 25, rainfall: 0, humidity: 45, wind: 20 },
      { date: forecastDates[1], condition: 'Partly Cloudy', temperature: 24, rainfall: 1, humidity: 50, wind: 22 },
      { date: forecastDates[2], condition: 'Sunny', temperature: 26, rainfall: 0, humidity: 42, wind: 18 },
      { date: forecastDates[3], condition: 'Sunny', temperature: 28, rainfall: 0, humidity: 40, wind: 15 },
      { date: forecastDates[4], condition: 'Cloudy', temperature: 26, rainfall: 3, humidity: 55, wind: 17 },
      { date: forecastDates[5], condition: 'Rainy', temperature: 22, rainfall: 10, humidity: 65, wind: 25 },
      { date: forecastDates[6], condition: 'Partly Cloudy', temperature: 23, rainfall: 2, humidity: 60, wind: 19 },
    ],
  },
  {
    province: 'Eastern Cape',
    updatedAt: new Date('2026-03-28T10:00:00.000Z').toISOString(),
    forecast: [
        { date: forecastDates[0], condition: 'Partly Cloudy', temperature: 23, rainfall: 3, humidity: 70, wind: 14 },
        { date: forecastDates[1], condition: 'Rainy', temperature: 21, rainfall: 12, humidity: 78, wind: 16 },
        { date: forecastDates[2], condition: 'Partly Cloudy', temperature: 24, rainfall: 4, humidity: 72, wind: 12 },
        { date: forecastDates[3], condition: 'Sunny', temperature: 25, rainfall: 0, humidity: 65, wind: 10 },
        { date: forecastDates[4], condition: 'Sunny', temperature: 26, rainfall: 0, humidity: 62, wind: 11 },
        { date: forecastDates[5], condition: 'Rainy', temperature: 22, rainfall: 9, humidity: 75, wind: 18 },
        { date: forecastDates[6], condition: 'Cloudy', temperature: 21, rainfall: 6, humidity: 77, wind: 15 },
    ],
  },
];

export const mockCrops: Crop[] = [
  { cropId: 1, name: 'Maize', category: CropCategory.GRAIN, typicalYieldPerHectare: 8, growthDurationDays: 120, image: 'https://picsum.photos/seed/maize/600/400' },
  { cropId: 2, name: 'Soybeans', category: CropCategory.LEGUME, typicalYieldPerHectare: 3, growthDurationDays: 100, image: 'https://picsum.photos/seed/soybean/600/400' },
  { cropId: 3, name: 'Potatoes', category: CropCategory.ROOT, typicalYieldPerHectare: 40, growthDurationDays: 90, image: 'https://picsum.photos/seed/potatoes/600/400' },
  { cropId: 4, name: 'Wheat', category: CropCategory.GRAIN, typicalYieldPerHectare: 5, growthDurationDays: 150, image: 'https://picsum.photos/seed/wheat/600/400' },
  { cropId: 5, name: 'Sunflowers', category: CropCategory.OILSEED, typicalYieldPerHectare: 2, growthDurationDays: 110, image: 'https://picsum.photos/seed/sunflower/600/400' },
  { cropId: 6, name: 'Cabbage', category: CropCategory.VEGETABLE, typicalYieldPerHectare: 60, growthDurationDays: 70, image: 'https://picsum.photos/seed/cabbage/600/400' },
];

export const mockSoilData: Record<number, SoilData[]> = {
    101: [
        { soilDataId: 601, farm: { ...farm1, farmer: mockFarmer }, pH: 6.5, nitrogenLevel: 15, phosphorusLevel: 25, potassiumLevel: 30, organicCarbon: 2.1, fertilityLevel: FertilityLevel.HIGH, source: 'On-farm Sensor', fetchedAt: new Date(new Date().setMonth(new Date().getMonth() - 6)).toISOString() },
        { soilDataId: 602, farm: { ...farm1, farmer: mockFarmer }, pH: 6.4, nitrogenLevel: 14, phosphorusLevel: 24, potassiumLevel: 28, organicCarbon: 2.0, fertilityLevel: FertilityLevel.MODERATE, source: 'Lab Test', fetchedAt: new Date(new Date().setMonth(new Date().getMonth() - 1)).toISOString() },
    ],
    102: [
        { soilDataId: 603, farm: { ...farm2, farmer: mockFarmer }, pH: 5.8, nitrogenLevel: 12, phosphorusLevel: 20, potassiumLevel: 25, organicCarbon: 1.8, fertilityLevel: FertilityLevel.MODERATE, source: 'On-farm Sensor', fetchedAt: new Date(new Date().setMonth(new Date().getMonth() - 3)).toISOString() },
    ],
};
