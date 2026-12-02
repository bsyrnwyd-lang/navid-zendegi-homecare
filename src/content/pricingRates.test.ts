/// <reference types="node" />
import { test } from "node:test";
import { strictEqual } from "node:assert";
import { pricingPageRates } from "./pricingRates";

test("general practitioner home visit costs 1,500,000 tomans", () => {
  strictEqual(pricingPageRates.generalPractitionerVisit, 1_500_000);
});

test("cardiology service on pricing page costs 10,000,000 tomans", () => {
  strictEqual(pricingPageRates.cardiologyVisitWithEchoAndEcg, 10_000_000);
});

test("home electrocardiogram costs 2,000,000 tomans", () => {
  strictEqual(pricingPageRates.electrocardiogram, 2_000_000);
});

test("home holter costs 4,000,000 tomans", () => {
  strictEqual(pricingPageRates.holter, 4_000_000);
});