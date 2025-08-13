import dotenv from "dotenv";
dotenv.config();

export default {
  port: process.env.PORT || 4200,
  mockApi: {
    baseURL: process.env.MOCK_BASE,
    username: process.env.MOCK_USER,
    password: process.env.MOCK_PASS,
    path: process.env.MOCK_PATH || "/cities",
  },
  cacheTTL: 60 * 60 * 1000, // 1 hour
};
