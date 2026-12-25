import { RecommendationInput, RecommendationResponse } from '../types';

const RECOMMENDATION_API_URL = 'https://krishisarthi-backend-it5r.onrender.com/api/recommend';

/**
 * Safely extracts a clean, human-readable error message from any error object,
 * response payload, or exception without ever returning '[object Object]'.
 */
export const getSafeErrorMessage = (error: unknown): string => {
  if (!error) {
    return 'Unable to get recommendations from the server. Please try again.';
  }

  let msg = '';
  if (typeof error === 'string') {
    msg = error.trim();
  } else if (error instanceof Error) {
    msg = error.message ? error.message.trim() : '';
  } else if (typeof error === 'object') {
    const errorObject = error as Record<string, unknown>;
    if (typeof errorObject.message === 'string') {
      msg = errorObject.message.trim();
    } else if (typeof errorObject.error === 'string') {
      msg = errorObject.error.trim();
    }
  }

  if (
    !msg ||
    msg === '[object Object]' ||
    msg.toLowerCase().includes('failed to fetch') ||
    msg.toLowerCase().includes('networkerror') ||
    msg.toLowerCase().includes('aborted')
  ) {
    return 'Unable to get recommendations from the server. Please try again.';
  }

  return msg;
};

/**
 * Normalizes input parameters to match the KrishiSarthi backend contract:
 * - farmSize: Number(farmSize), must be > 0
 * - unit: "acre" or "hectare"
 * - state: lowercase, hyphen-separated (e.g. "andhra-pradesh", "bihar")
 * - district: lowercase, hyphen-separated (e.g. "east-champaran", "vaishali")
 * - village: trimmed string, preserving casing
 * - budget: Number(budget), must be > 0
 * - season: "Kharif" | "Rabi" | "Zaid"
 */
export function normalizeRecommendationRequest(input: {
  farmSize: string | number;
  unit: string;
  state: string;
  district: string;
  village: string;
  budget: string | number;
  season: string;
}): RecommendationInput {
  const rawUnit = (input.unit || '').trim().toLowerCase();
  const normalizedUnit = rawUnit.startsWith('hectare') ? 'hectare' : 'acre';

  const normalizedState = (input.state || '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '-');

  const normalizedDistrict = (input.district || '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '-');

  const rawVillage = (input.village || '').trim();
  const normalizedVillage = rawVillage || 'Village 1';
  const normalizedFarmSize = Number(input.farmSize) || 1;
  const normalizedBudget = Number(input.budget) || 50000;
  const normalizedSeason = (input.season || 'Kharif').trim();

  return {
    farmSize: normalizedFarmSize,
    unit: normalizedUnit,
    state: normalizedState,
    district: normalizedDistrict,
    village: normalizedVillage,
    budget: normalizedBudget,
    season: normalizedSeason
  };
}

/**
 * Service to fetch real-time crop recommendations strictly from the KrishiSarthi Backend API.
 * The backend API is the single source of truth; no frontend fallback or simulated recommendations exist.
 */
export async function getRecommendation(rawInput: {
  farmSize: string | number;
  unit: string;
  state: string;
  district: string;
  village: string;
  budget: string | number;
  season: string;
}): Promise<RecommendationResponse> {
  const normalizedRequest = normalizeRecommendationRequest(rawInput);

  console.log('[Recommendation API] Sending POST request to:', RECOMMENDATION_API_URL);
  console.log('[Recommendation API] Payload:', normalizedRequest);

  try {
    const response = await fetch(RECOMMENDATION_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(normalizedRequest)
    });

    console.log(`[Recommendation API] Response HTTP status: ${response.status} ${response.statusText}`);

    if (!response.ok) {
      let rawErrorBody = '';
      try {
        rawErrorBody = await response.text();
        console.error(`[Recommendation API] HTTP ${response.status} Error Payload:`, rawErrorBody);
      } catch {
        // ignore text extraction errors
      }

      let parsedMessage = '';
      if (rawErrorBody) {
        try {
          const parsedJson = JSON.parse(rawErrorBody);
          parsedMessage = getSafeErrorMessage(parsedJson);
        } catch {
          parsedMessage = rawErrorBody;
        }
      }

      throw new Error(
        parsedMessage || `Unable to get recommendations from the server (HTTP ${response.status}). Please try again.`
      );
    }

    const responseData = await response.json();
    console.log('[Recommendation API] Success Response Payload:', responseData);

    if (!responseData || typeof responseData !== 'object') {
      throw new Error('Received an invalid response format from the recommendation server. Please try again.');
    }

    if (responseData.success === false) {
      const serverMessage = getSafeErrorMessage(responseData);
      throw new Error(serverMessage || 'Unable to get recommendations from the server. Please try again.');
    }

    return responseData as RecommendationResponse;
  } catch (error: unknown) {
    console.error('[Recommendation API] Request failed with error:', error);
    const safeError = getSafeErrorMessage(error);
    throw new Error(safeError || 'Unable to get recommendations from the server. Please try again.');
  }
}


