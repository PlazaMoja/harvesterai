export type Farmer = {
  farmerId: number;
  name: string;
  language: Language;
  literacyLevel?: LiteracyLevel;
  contactNumber?: string;
  location: string;
  farms: Farm[];
};

export enum Language {
  ENGLISH = 'ENGLISH',
  ISIZULU = 'ISIZULU',
  ISIXHOSA = 'ISIXHOSA',
  AFRIKAANS = 'AFRIKAANS',
}

export enum LiteracyLevel {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
}

export type Farm = {
  farmId: number;
  farmer: Farmer;
  location: string;
  sizeInHectares?: number;
  soilType?: SoilType;
  irrigationMethod?: IrrigationMethod;
  currentCrops?: string[];
  financialGoals?: string;
  notes?: string;
  images?: string[];
};

export enum SoilType {
  CLAY = 'CLAY',
  SANDY = 'SANDY',
  LOAM = 'LOAM',
  SILT = 'SILT',
  PEAT = 'PEAT',
  CHALK = 'CHALK',
  SILTY_CLAY = 'SILTY_CLAY',
  SANDY_LOAM = 'SANDY_LOAM',
}

export enum IrrigationMethod {
  DRIP = 'DRIP',
  SPRINKLER = 'SPRINKLER',
  FLOOD = 'FLOOD',
  FURROW = 'FURROW',
  SUBSURFACE = 'SUBSURFACE',
  RAIN_FED = 'RAIN_FED',
}

export type Crop = {
  cropId: number;
  name: string;
  category?: CropCategory;
  typicalYieldPerHectare?: number;
  growthDurationDays?: number;
  image?: string;
};

export enum CropCategory {
  GRAIN = 'GRAIN',
  VEGETABLE = 'VEGETABLE',
  FRUIT = 'FRUIT',
  LEGUME = 'LEGUME',
  ROOT = 'ROOT',
  OILSEED = 'OILSEED',
  FIBER = 'FIBER',
  FORAGE = 'FORAGE',
}

export type SoilData = {
  soilDataId: number;
  farm: Farm;
  pH?: number;
  nitrogenLevel?: number;
  phosphorusLevel?: number;
  potassiumLevel?: number;
  organicCarbon?: number;
  sandContent?: number;
  siltContent?: number;
  clayContent?: number;
  fertilityLevel?: FertilityLevel;
  source: string;
  fetchedAt: string; // ISO DateTime
};

export enum FertilityLevel {
  VERY_LOW = 'VERY_LOW',
  LOW = 'LOW',
  MODERATE = 'MODERATE',
  HIGH = 'HIGH',
  VERY_HIGH = 'VERY_HIGH',
}

export type WeatherData = {
  weatherDataId: number;
  farm: Farm;
  temperatureCelsius?: number;
  rainfallMm?: number;
  humidityPercent?: number;
  windSpeedKmh?: number;
  forecastDate: string; // ISO Date
  dataType: WeatherDataType;
  source: string;
  fetchedAt: string; // ISO DateTime
};

export enum WeatherDataType {
  HISTORICAL = 'HISTORICAL',
  FORECAST = 'FORECAST',
}

export type YieldPrediction = {
  predictionId: number;
  farm: Farm;
  crop: Crop;
  expectedYieldTons: number;
  expectedProfitZAR?: number;
  generatedAt: string; // ISO DateTime
};

export type PestDiseasePrediction = {
  predictionId: number;
  farm: Farm;
  crop: Crop;
  riskLevel: PestDiseaseRiskLevel;
  pestOrDiseaseType: string;
  probability?: number;
  recommendedAction?: string;
  generatedAt: string; // ISO DateTime
};

export enum PestDiseaseRiskLevel {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
  SEVERE = 'SEVERE',
}

export type RiskAssessment = {
  riskId: number;
  farm: Farm;
  droughtProbability: number;
  pestProbability: number;
  marketVolatilityProbability: number;
  overallRiskLevel: OverallRiskLevel;
  generatedAt: string; // ISO DateTime
};

export enum OverallRiskLevel {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
  CRITICAL = 'CRITICAL',
}

export type AdaptiveRecommendation = {
  recommendationId?: number;
  farm?: Farm;
  cropName?: string;
  recommendationType: RecommendationType;
  reason: string;
  generatedAt?: string; // ISO DateTime
};

export enum RecommendationType {
  CROP_SWAP = 'CROP_SWAP',
  INTERVENTION = 'INTERVENTION',
  PLANTING_ADJUSTMENT = 'PLANTING_ADJUSTMENT',
  IRRIGATION_CHANGE = 'IRRIGATION_CHANGE',
  FERTILIZER_APPLICATION = 'FERTILIZER_APPLICATION',
  PEST_CONTROL = 'PEST_CONTROL',
  HARVEST_TIMING = 'HARVEST_TIMING',
}

export type FarmerFeedback = {
  feedbackId: number;
  farm: Farm;
  crop: Crop;
  actualYieldTons?: number;
  cropPerformanceRating: number; // 1-5
  notes?: string;
  submittedAt: string; // ISO DateTime
};

export type DashboardOutput = {
  outputId: number;
  farm: Farm;
  recommendedCrops: Pick<Crop, 'cropId' | 'name'>[];
  predictedYieldTons?: number;
  expectedProfitZAR?: number;
  climateAlerts: string[];
  pestWarnings: string[];
  seasonalPlan?: string;
  generatedAt: string; // ISO DateTime
};

export type DailyForecast = {
  date: string;
  condition: 'Sunny' | 'Partly Cloudy' | 'Cloudy' | 'Rainy';
  temperature: number;
  rainfall: number;
  humidity: number;
  wind: number;
  feelsLike?: number;
  uvIndex?: number;
};

export type ProvincialWeather = {
  province: string;
  updatedAt: string;
  forecast: DailyForecast[];
};
