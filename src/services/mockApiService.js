import axios from "axios";

/**
 * Service for fetching polluted cities from the mock API.
 */
export default class MockApiService {
  constructor({ baseURL, username, password, path }) {
    this.baseURL = baseURL;
    this.username = username;
    this.password = password;
    this.path = path;
  }

  async getAuthToken() {
    const loginUrl = `${this.baseURL}/auth/login`;

    const { data } = await axios.post(loginUrl, {
      username: this.username,
      password: this.password,
    });

    if (!data.token) {
      throw new Error("Login failed: No token received");
    }

    return data.token;
  }

  async getPollutedCities(queryParams = {}) {
    // 1. Get token
    const token = await this.getAuthToken();

    // 2. Build request URL with query params
    const url = new URL(`${this.baseURL}/pollution`);
    Object.entries(queryParams).forEach(([key, value]) => {
      url.searchParams.append(key, value);
    });

    // 3. Call pollution API with token
    const { data } = await axios.get(url.toString(), {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/json",
      },
    });

    return data;
  }
}
