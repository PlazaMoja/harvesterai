import type { Farmer, Farm, DashboardOutput, AdaptiveRecommendation, YieldPrediction, ProvincialWeather, Crop, SoilData, DailyForecast } from '@/lib/types';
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
      cropName: 'Maize',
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
      cropName: 'Potatoes',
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

const create7DayForecast = (tempRange: [number, number], rainChance: number, windRange: [number, number], humidityRange: [number, number], uvRange: [number, number]): DailyForecast[] => {
    const conditions: DailyForecast['condition'][] = ['Sunny', 'Partly Cloudy', 'Cloudy', 'Rainy'];
    return forecastDates.map(date => {
        const temp = Math.floor(Math.random() * (tempRange[1] - tempRange[0] + 1)) + tempRange[0];
        return {
            date: date,
            condition: Math.random() < rainChance ? (Math.random() < 0.5 ? 'Rainy' : 'Cloudy') : (Math.random() < 0.5 ? 'Sunny' : 'Partly Cloudy'),
            temperature: temp,
            feelsLike: temp + Math.floor(Math.random() * 5) - 2,
            rainfall: Math.random() < rainChance ? Math.floor(Math.random() * 15) : 0,
            humidity: Math.floor(Math.random() * (humidityRange[1] - humidityRange[0] + 1)) + humidityRange[0],
            wind: Math.floor(Math.random() * (windRange[1] - windRange[0] + 1)) + windRange[0],
            uvIndex: Math.floor(Math.random() * (uvRange[1] - uvRange[0] + 1)) + uvRange[0],
        }
    });
}

export const mockProvincialWeather: ProvincialWeather[] = [
  {
    province: 'Gauteng',
    updatedAt: new Date('2026-03-28T10:00:00.000Z').toISOString(),
    forecast: create7DayForecast([18, 28], 0.4, [10, 25], [40, 70], [5, 8]),
  },
  {
    province: 'KwaZulu-Natal',
    updatedAt: new Date('2026-03-28T10:00:00.000Z').toISOString(),
    forecast: create7DayForecast([22, 30], 0.6, [8, 20], [65, 85], [4, 7]),
  },
  {
    province: 'Western Cape',
    updatedAt: new Date('2026-03-28T10:00:00.000Z').toISOString(),
    forecast: create7DayForecast([15, 24], 0.3, [15, 35], [50, 75], [3, 6]),
  },
  {
    province: 'Free State',
    updatedAt: new Date('2026-03-28T10:00:00.000Z').toISOString(),
    forecast: create7DayForecast([16, 29], 0.3, [15, 30], [35, 60], [6, 9]),
  },
  {
    province: 'Eastern Cape',
    updatedAt: new Date('2026-03-28T10:00:00.000Z').toISOString(),
    forecast: create7DayForecast([18, 26], 0.5, [10, 28], [60, 80], [4, 7]),
  },
  {
    province: 'Limpopo',
    updatedAt: new Date('2026-03-28T10:00:00.000Z').toISOString(),
    forecast: create7DayForecast([20, 32], 0.2, [5, 20], [40, 65], [7, 10]),
  },
  {
    province: 'Mpumalanga',
    updatedAt: new Date('2026-03-28T10:00:00.000Z').toISOString(),
    forecast: create7DayForecast([17, 27], 0.4, [8, 22], [55, 75], [5, 8]),
  },
  {
    province: 'North West',
    updatedAt: new Date('2026-03-28T10:00:00.000Z').toISOString(),
    forecast: create7DayForecast([18, 31], 0.2, [15, 30], [30, 55], [7, 10]),
  },
  {
    province: 'Northern Cape',
    updatedAt: new Date('2026-03-28T10:00:00.000Z').toISOString(),
    forecast: create7DayForecast([19, 35], 0.1, [10, 25], [20, 45], [8, 11]),
  }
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
