import { isProbablyCity } from "../utils/validator.js";

test("rejects numeric names", () => {
  expect(isProbablyCity({ name: "1234" })).toBe(false);
});

test("accepts valid city name", () => {
  expect(isProbablyCity({ name: "PL" })).toBe(true);
});
