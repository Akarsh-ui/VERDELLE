import { prisma } from "@/lib/prisma";
import { PLANTS_DATA } from "@/lib/data/plants-data";
import { Plant, PlantFinderQuestionnaire, PlantFinderResult } from "@/types";

export class RecommendationService {
  /**
   * Rule-based scoring algorithm for matching plants to living environments
   */
  static async getRecommendations(answers: PlantFinderQuestionnaire): Promise<PlantFinderResult[]> {
    const { placement, sunlight, maintenance, budget, hasPets } = answers;

    let plantsToEvaluate: any[] = [];
    try {
      const dbPlants = await prisma.plant.findMany({
        include: {
          images: { orderBy: { order: "asc" } },
          category: true,
          careGuide: true,
        },
      });
      if (dbPlants && dbPlants.length > 0) {
        plantsToEvaluate = dbPlants;
      }
    } catch {
      // Fallback
    }

    if (plantsToEvaluate.length === 0) {
      plantsToEvaluate = PLANTS_DATA;
    }

    const scoredResults: PlantFinderResult[] = [];

    for (const p of plantsToEvaluate) {
      let score = 0;
      const reasons: string[] = [];
      const plantPrice = Number(p.discountPrice ?? p.price);

      // 1. Placement Check (25 pts)
      const placements = p.suitablePlacements || [];
      if (placements.includes(placement)) {
        score += 25;
        reasons.push(`Naturally suited to flourish in your ${placement}.`);
      } else {
        score += 10; // adaptable
      }

      // 2. Sunlight Match (25 pts)
      const plantSun = p.sunlight; // LOW_LIGHT, INDIRECT, BRIGHT_INDIRECT, DIRECT
      if (sunlight === "low" && (plantSun === "LOW_LIGHT" || plantSun === "INDIRECT")) {
        score += 25;
        reasons.push("Flourishes in low-light and ambient shaded environments.");
      } else if (
        sunlight === "indirect" &&
        (plantSun === "INDIRECT" || plantSun === "BRIGHT_INDIRECT")
      ) {
        score += 25;
        reasons.push("Thrives with bright filtered/indirect light.");
      } else if (sunlight === "direct" && (plantSun === "DIRECT" || plantSun === "BRIGHT_INDIRECT")) {
        score += 25;
        reasons.push("Relishes vibrant, sun-drenched natural rays.");
      } else {
        score += 5;
      }

      // 3. Maintenance Match (20 pts)
      const diff = p.difficulty; // EASY, MODERATE, EXPERT
      if (maintenance === "beginner" && diff === "EASY") {
        score += 20;
        reasons.push("Effortless for beginners; tolerates occasional missed watering.");
      } else if (maintenance === "intermediate" && (diff === "EASY" || diff === "MODERATE")) {
        score += 20;
        reasons.push("Balanced care routine suitable for intermediate growers.");
      } else if (maintenance === "advanced") {
        score += 20;
        reasons.push("Rich botanical specimen rewarding attentive care rituals.");
      } else {
        score += 10;
      }

      // 4. Pet Safety Match (20 pts)
      if (hasPets) {
        if (p.isPetFriendly) {
          score += 20;
          reasons.push("Certified 100% Non-Toxic and pet-friendly for cats and dogs.");
        } else {
          score -= 30; // Strong penalty for toxic plants when pets exist
        }
      } else {
        score += 20;
      }

      // 5. Budget Match (10 pts)
      if (plantPrice <= budget) {
        score += 10;
        reasons.push("Comfortably within your designated botanical budget.");
      } else if (plantPrice <= budget * 1.15) {
        score += 5;
      }

      // Normalize normalized plant structure
      const normalizedPlant: Plant = {
        id: p.id,
        name: p.name,
        botanicalName: p.botanicalName,
        slug: p.slug,
        description: p.description,
        price: plantPrice,
        discountPrice: p.discountPrice ? Number(p.discountPrice) : null,
        stock: p.stock ?? 10,
        sku: p.sku ?? "VDL-PLANT",
        sunlight: p.sunlight,
        difficulty: p.difficulty,
        isPetFriendly: p.isPetFriendly,
        isAirPurifying: p.isAirPurifying,
        size: p.size ?? "MEDIUM",
        heightCm: p.heightCm ?? 40,
        potDiameterCm: p.potDiameterCm ?? 18,
        has3DModel: p.has3DModel ?? false,
        modelType: p.modelType ?? "monstera",
        isFeatured: p.isFeatured ?? false,
        isBestSeller: p.isBestSeller ?? false,
        categoryId: p.categoryId ?? p.categorySlug ?? "indoor-plants",
        images: (p.images || []).map((img: any, idx: number) => ({
          id: img.id ?? `img-${idx}`,
          plantId: p.id,
          url: img.url,
          altText: img.altText ?? p.name,
          isPrimary: img.isPrimary ?? idx === 0,
          order: img.order ?? idx,
        })),
        careGuide: p.careGuide,
        rating: p.rating ? Number(p.rating) : 4.8,
        reviewsCount: p.reviewsCount || 0,
        suitablePlacements: p.suitablePlacements || [],
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      if (score >= 40) {
        scoredResults.push({
          plant: normalizedPlant,
          matchScore: Math.min(99, Math.max(50, score)),
          matchReasons: reasons.slice(0, 3),
        });
      }
    }

    // Sort by match score descending
    scoredResults.sort((a, b) => b.matchScore - a.matchScore);

    return scoredResults.slice(0, 6);
  }
}

