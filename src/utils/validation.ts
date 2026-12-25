import { AreaUnit, Season } from '../types';

export interface AreaFormErrors {
  farmSize?: string;
  area?: string;
  areaUnit?: string;
  unit?: string;
}

export interface LocationFormErrors {
  state?: string;
  district?: string;
  village?: string;
}

export interface BudgetFormErrors {
  budget?: string;
}

export interface SeasonFormErrors {
  season?: string;
}

export interface RecommendationFormErrors extends AreaFormErrors, LocationFormErrors, BudgetFormErrors, SeasonFormErrors {}

export const validateIndianMobile = (mobile: string): { isValid: boolean; error?: string } => {
  const cleaned = mobile.trim();
  if (!cleaned) {
    return { isValid: false, error: 'Mobile number is required' };
  }
  if (!/^\d+$/.test(cleaned)) {
    return { isValid: false, error: 'Mobile number must contain digits only' };
  }
  if (cleaned.length !== 10) {
    return { isValid: false, error: 'Mobile number must be exactly 10 digits' };
  }
  if (!/^[6-9]/.test(cleaned)) {
    return { isValid: false, error: 'Indian mobile number must start with 6, 7, 8, or 9' };
  }
  return { isValid: true };
};

export const validateRecommendationForm = (data: {
  farmSize: string | number;
  unit: string;
  state: string;
  district: string;
  village: string;
  budget: string | number;
  season: Season | string;
}): { isValid: boolean; errors: RecommendationFormErrors } => {
  const errors: RecommendationFormErrors = {};

  // Farm Size validation
  const numericFarmSize = typeof data.farmSize === 'number' ? data.farmSize : parseFloat(data.farmSize);
  if (data.farmSize === '' || data.farmSize === null || data.farmSize === undefined) {
    errors.farmSize = 'Please enter your farm land area';
    errors.area = 'Please enter your farm land area';
  } else if (isNaN(numericFarmSize) || numericFarmSize <= 0) {
    errors.farmSize = 'Farm area must be a valid number greater than 0';
    errors.area = 'Farm area must be a valid number greater than 0';
  } else if (numericFarmSize > 10000) {
    errors.farmSize = 'Please enter a realistic land area';
    errors.area = 'Please enter a realistic land area';
  }

  // Location validation
  const cleanedState = (data.state || '').trim();
  if (!cleanedState || cleanedState.toLowerCase() === 'not selected') {
    errors.state = 'Please select a state.';
  }

  const cleanedDistrict = (data.district || '').trim();
  if (!cleanedDistrict || cleanedDistrict.toLowerCase() === 'not selected') {
    errors.district = 'Please select a district.';
  }

  // Village is optional

  // Budget validation
  const numericBudget = typeof data.budget === 'number' ? data.budget : parseFloat(data.budget);
  if (data.budget === '' || data.budget === null || data.budget === undefined) {
    errors.budget = 'Please enter your available farming budget';
  } else if (isNaN(numericBudget) || numericBudget <= 0) {
    errors.budget = 'Budget must be a valid amount greater than ₹0';
  }

  // Season validation
  if (!data.season || !data.season.trim()) {
    errors.season = 'Please select a crop season';
  } else if (!['Kharif', 'Rabi', 'Zaid'].includes(data.season)) {
    errors.season = 'Invalid season selected';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};

