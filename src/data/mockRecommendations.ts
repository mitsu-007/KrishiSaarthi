import { CropRecommendation, Season } from '../types';

export const CROP_DATABASE: Record<Season, CropRecommendation[]> = {
  Kharif: [
    {
      crop: 'Paddy',
      finalScore: 88.5,
      marketScore: 85.0,
      budgetScore: 92.0,
      affordable: true,
      status: 'Within Budget',
      reason: 'Paddy is well-suited for Kharif season with high market demand.',
      rank: 1,
      cultivationCost: {
        seed: 2500,
        fertilizer: 3200,
        cropProtection: 1200,
        irrigation: 1800,
        labour: 8500,
        machinery: 3500,
        miscellaneous: 1100,
        total: 21800
      },
      budgetDetails: {
        available: 100000,
        remaining: 78200,
        utilizationPercentage: 21.8
      }
    },
    {
      crop: 'Cotton',
      finalScore: 82.3,
      marketScore: 80.5,
      budgetScore: 84.1,
      affordable: true,
      status: 'Within Budget',
      reason: 'Thrives in warm climates with strong industrial textile demand.',
      rank: 2,
      cultivationCost: {
        seed: 3000,
        fertilizer: 4000,
        cropProtection: 2500,
        irrigation: 2000,
        labour: 9000,
        machinery: 4000,
        miscellaneous: 1500,
        total: 26000
      },
      budgetDetails: {
        available: 100000,
        remaining: 74000,
        utilizationPercentage: 26.0
      }
    }
  ],
  Rabi: [
    {
      crop: 'Lentil',
      finalScore: 81.68,
      marketScore: 75.84,
      budgetScore: 87.52,
      affordable: true,
      status: 'Within Budget',
      reason: 'Lentil scores 75.84 on market outlook and fits within the available budget.',
      rank: 1,
      cultivationCost: {
        seed: 1680,
        fertilizer: 1560,
        cropProtection: 360,
        irrigation: 870,
        labour: 5430,
        machinery: 1965,
        miscellaneous: 615,
        total: 12480
      },
      budgetDetails: {
        available: 100000,
        remaining: 87520,
        utilizationPercentage: 12.48
      }
    },
    {
      crop: 'Wheat',
      finalScore: 79.4,
      marketScore: 78.0,
      budgetScore: 80.8,
      affordable: true,
      status: 'Within Budget',
      reason: 'Standard staple crop with guaranteed minimum support and high stability.',
      rank: 2,
      cultivationCost: {
        seed: 2200,
        fertilizer: 2800,
        cropProtection: 800,
        irrigation: 1500,
        labour: 6000,
        machinery: 2500,
        miscellaneous: 800,
        total: 16600
      },
      budgetDetails: {
        available: 100000,
        remaining: 83400,
        utilizationPercentage: 16.6
      }
    }
  ],
  Zaid: [
    {
      crop: 'Moong',
      finalScore: 84.2,
      marketScore: 82.0,
      budgetScore: 86.4,
      affordable: true,
      status: 'Within Budget',
      reason: 'Short duration summer pulse crop that enriches soil nitrogen.',
      rank: 1,
      cultivationCost: {
        seed: 1400,
        fertilizer: 1200,
        cropProtection: 500,
        irrigation: 1000,
        labour: 4500,
        machinery: 1800,
        miscellaneous: 600,
        total: 11000
      },
      budgetDetails: {
        available: 100000,
        remaining: 89000,
        utilizationPercentage: 11.0
      }
    }
  ]
};
