import express from "express";
import MockApiService from "../services/mockApiService.js";
import { getWikiSummary } from "../services/wikiService.js";
import { isProbablyCity } from "../utils/validator.js";
import SimpleCache from "../utils/simpleCache.js";
import config from "../config/index.js";
import validateQuery from "../middlewares/validateQuery.js";

const router = express.Router();
const cache = new SimpleCache(config.cacheTTL);
const mockService = new MockApiService(config.mockApi);

router.get("/", validateQuery, async (req, res, next) => {
  try {
    const { limit = 10, page = 1, requireWiki } = req.query;
    const numericLimit = Number(limit);
    const numericPage = Number(page);
    const cacheKey = `${numericLimit}-${numericPage}-${requireWiki}`;

    const cachedData = cache.get(cacheKey);
    if (cachedData) return res.json(cachedData);

    // Fetch polluted cities
    const cities = await mockService.getPollutedCities(req.query);

    // Filter valid cities
    let filtered = cities?.results.filter(isProbablyCity);
    const total = filtered.length;

    // Optionally enrich with Wikipedia summaries
    if (requireWiki === "true") {
      const withWiki = [];
      for (const city of filtered) {
        const wiki = await getWikiSummary(city.name);
        if (wiki) withWiki.push({ ...city, ...wiki });
      }
      filtered = withWiki;
    }

    // Pagination
    const startIndex = (numericPage - 1) * numericLimit;
    const paginated = filtered.slice(startIndex, startIndex + numericLimit);

    const result = {
      limit: numericLimit,
      page: numericPage,
      total,
      cities: paginated,
    };

    cache.set(cacheKey, result);
    res.json(result);
  } catch (err) {
    next(err);
  }
});

export default router;
