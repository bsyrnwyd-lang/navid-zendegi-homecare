import { expect, test } from "bun:test";
import { pricingPageRates } from "./pricingRates";

test("general practitioner home visit costs 1,500,000 tomans", () => {
  expect(pricingPageRates.generalPractitionerVisit).toBe(1_500_000);
});

test("cardiology service on pricing page costs 10,000,000 tomans", () => {
  expect(pricingPageRates.cardiologyVisitWithEchoAndEcg).toBe(10_000_000);
});