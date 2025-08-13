// wikiService.test.js
import { jest } from "@jest/globals";

// ✅ Create axios mock before importing your code
const axiosGetMock = jest.fn();
jest.unstable_mockModule("axios", () => ({
  default: { get: axiosGetMock },
}));

// Now import the function under test AFTER the mock is set up
const { getWikiSummary } = await import("../services/wikiService.js");

describe("getWikiSummary", () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it("should return formatted Wikipedia summary when API succeeds", async () => {
    axiosGetMock.mockResolvedValueOnce({
      data: {
        title: "Warsaw",
        extract: "Warsaw is the capital of Poland.",
      },
    });

    const result = await getWikiSummary("warsaw");

    expect(axiosGetMock).toHaveBeenCalledWith(
      expect.stringContaining("Warsaw")
    );
    expect(result).toEqual({
      title: "Warsaw",
      summary: "Warsaw is the capital of Poland.",
    });
  });

  it("should clean up city name before calling Wikipedia API", async () => {
    axiosGetMock.mockResolvedValueOnce({
      data: {
        title: "Station Silesia",
        extract: "Station Silesia is a historical railway station.",
      },
    });

    const result = await getWikiSummary(" sTaTIOn 104 - SILEsIA ");
    expect(axiosGetMock).toHaveBeenCalledWith(
      expect.stringContaining("Station%20Silesia")
    );
    expect(result.title).toBe("Station Silesia");
  });

  it("should return null when Wikipedia page is not found (404)", async () => {
    axiosGetMock.mockRejectedValueOnce({
      response: { status: 404 },
    });

    const result = await getWikiSummary("Nonexistent City Name");
    expect(result).toBeNull();
  });

  it("should return null when Wikipedia API throws other errors", async () => {
    axiosGetMock.mockRejectedValueOnce(new Error("Network error"));

    const result = await getWikiSummary("Warsaw");
    expect(result).toBeNull();
  });
});
