export type AreaUnit = 'acre' | 'hectare' | 'acres' | 'hectares';

export type Season = 'Kharif' | 'Rabi' | 'Zaid';

export interface RecommendationInput {
  farmSize: number;
  unit: string;
  state: string;
  district: string;
  village: string;
  budget: number;
  season: string;
}

export interface CultivationCost {
  seed: number;
  fertilizer: number;
  cropProtection: number;
  irrigation: number;
  labour: number;
  machinery: number;
  miscellaneous: number;
  total: number;
}

export interface BudgetDetails {
  available: number;
  remaining: number;
  utilizationPercentage: number;
}

export interface CropRecommendation {
  rank: number;
  crop: string;
  marketScore: number;
  budgetScore: number;
  finalScore: number;
  scoringCase?: number;
  affordable?: boolean;
  status: string;
  cultivationCost: CultivationCost;
  budgetDetails: BudgetDetails;
  dataSource?: string;
  dataLevel?: string;
  reason: string;
}

export interface SkippedCrop {
  crop: string;
  reason: string;
}

export interface RecommendationResponse {
  success: boolean;
  input: RecommendationInput;
  budget: number;
  recommendations: CropRecommendation[];
  skippedCrops?: SkippedCrop[];
}

export interface UserProfile {
  mobileNumber: string;
  isLoggedIn: boolean;
  name?: string;
  state?: string;
}

