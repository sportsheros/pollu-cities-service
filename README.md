## Polluted Cities Service

A Node.js backend service that integrates data from a mock API of polluted locations, filters for real cities, enriches them with Wikipedia descriptions, and returns processed results via a single endpoint.

## 🎯 **Features**

- 🚀 **GET /cities** endpoint to fetch polluted cities.
- 🧹 Filters out **invalid/non-city** entries.
- 🛠 Normalizes data for consistency.
- 📚 Enriches with **Wikipedia** descriptions.
- ⚡ Caches data to handle API **rate limits**.
- 🔍 Query parameters for filtering and limits.

---

## 🛠 **Installation & Running**

```bash
# Clone the repo
git clone <repo-url>
cd pollu-cities-service

# Install dependencies
npm install

# Create env file
cp .env.example .env
# Edit the .env file with your API details

# Run in dev mode
npm run dev

# Run in production mode
npm start

# run test case
npm test
```
