/**
 * Village dataset and helper lookup by State and District.
 * This structure maps State -> District -> Village list.
 * Extensible for local datasets or dynamic backend village endpoints.
 */
export const STATE_DISTRICT_VILLAGES_MAP: Record<string, Record<string, string[]>> = {
  // Configured village registries can be added here
};

/**
 * Retrieves the list of known villages for a specific state and district.
 * Returns an empty array if no villages are registered for the given location.
 */
export const getVillagesByLocation = (state: string, district: string): string[] => {
  if (!state || !district) return [];
  const normalizedState = state.trim();
  const normalizedDistrict = district.trim();

  let stateData = STATE_DISTRICT_VILLAGES_MAP[normalizedState];
  if (!stateData) {
    const stateKey = Object.keys(STATE_DISTRICT_VILLAGES_MAP).find(
      (k) => k.toLowerCase() === normalizedState.toLowerCase()
    );
    if (stateKey) stateData = STATE_DISTRICT_VILLAGES_MAP[stateKey];
  }
  if (!stateData) return [];

  let villages = stateData[normalizedDistrict];
  if (!villages) {
    const distKey = Object.keys(stateData).find(
      (k) => k.toLowerCase() === normalizedDistrict.toLowerCase()
    );
    if (distKey) villages = stateData[distKey];
  }

  return villages || [];
};

/**
 * Searches villages for a given state and district matching a query string.
 * - Requires at least 1 character (trimmed)
 * - Returns max 10 matches (case-insensitive substring match)
 */
export const searchVillages = (
  state: string,
  district: string,
  query: string,
  maxResults = 10
): { matches: string[]; searched: boolean } => {
  const trimmedQuery = query.trim().toLowerCase();
  if (!trimmedQuery) {
    return { matches: [], searched: false };
  }

  const allVillages = getVillagesByLocation(state, district);
  if (!allVillages || allVillages.length === 0) {
    return { matches: [], searched: true };
  }

  const matches = allVillages
    .filter((v) => v.toLowerCase().includes(trimmedQuery))
    .slice(0, maxResults);

  return { matches, searched: true };
};
