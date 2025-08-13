/**
 * Filters out non-city entries based on simple heuristics.
 * @param {Object} cityObj - The city object from API.
 * @returns {boolean}
 */
export function isProbablyCity(cityObj) {
  const name = cityObj?.name?.trim();
  if (!name) return false;
  if (/^\d+$/.test(name)) return false;
  if (name.length < 2) return false;
  return true;
}
