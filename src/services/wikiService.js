import axios from "axios";

/**
 * Fetches Wikipedia summary for a given city.
 * @param {string} cityName
 * @returns {Promise<{title: string, summary: string} | null>}
 */
export async function getWikiSummary(cityName) {
  // Try to clean up the name before requesting
  let cleanName = cityName
    .trim()
    .replace(/\s+/g, " ") // collapse multiple spaces
    .replace(/-+/g, " ") // replace hyphens with spaces
    .replace(/\d+/g, "") // remove numbers
    .replace(/\s{2,}/g, " ") // collapse double spaces again
    .trim();

  // Capitalize first letter of each word for better match
  cleanName = cleanName
    .split(" ")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join(" ");

  const url = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(
    cleanName
  )}`;

  try {
    const { data } = await axios.get(url);
    const country = data?.description?.match(/([A-Za-z]+)$/);
    return data?.extract
      ? {
          country: country ? country[1] : null,
          description: data.extract,
        }
      : null;
  } catch (error) {
    // Instead of throwing, return null so the loop can skip it
    return null;
  }
}
