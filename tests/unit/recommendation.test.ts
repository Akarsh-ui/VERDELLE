import { describe, it, expect } from "vitest";
import { RecommendationService } from "@/services/recommendation.service";

describe("RecommendationService (Smart Plant Finder)", () => {
  it("should prioritize non-toxic pet-safe plants when hasPets is true", async () => {
    const results = await RecommendationService.getRecommendations({
      placement: "Living Room",
      sunlight: "indirect",
      maintenance: "beginner",
      budget: 3000,
      hasPets: true,
    });

    expect(results.length).toBeGreaterThan(0);
    // Top recommendation must be pet-friendly
    const topMatch = results[0];
    expect(topMatch.plant.isPetFriendly).toBe(true);
    expect(topMatch.matchScore).toBeGreaterThanOrEqual(70);
  });

  it("should match low-light beginner plants properly", async () => {
    const results = await RecommendationService.getRecommendations({
      placement: "Bedroom",
      sunlight: "low",
      maintenance: "beginner",
      budget: 1500,
      hasPets: false,
    });

    expect(results.length).toBeGreaterThan(0);
    // Should contain Snake Plant or ZZ Plant or Pothos
    const matchNames = results.map((r) => r.plant.name);
    const hasLowLightPlant = matchNames.some(
      (name) =>
        name.includes("Snake") ||
        name.includes("Pothos") ||
        name.includes("ZZ") ||
        name.includes("Peace Lily")
    );
    expect(hasLowLightPlant).toBe(true);
  });
});

