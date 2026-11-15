import { prisma } from "@/lib/prisma";
import { PLANTS_DATA, CATEGORIES_DATA } from "@/lib/data/plants-data";
import { Plant, Category } from "@/types";

export interface PlantFilterParams {
  search?: string;
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  sunlight?: string;
  difficulty?: string;
  petFriendly?: boolean;
  airPurifying?: boolean;
  sortBy?: "popularity" | "price-asc" | "price-desc" | "rating" | "newest";
  page?: number;
  limit?: number;
}

// Helper to convert Prisma Plant or seed Plant into normalized Plant interface
function normalizePlant(p: any): Plant {
  return {
    id: p.id,
    name: p.name,
    botanicalName: p.botanicalName,
    slug: p.slug,
    description: p.description,
    price: typeof p.price === "object" && p.price !== null ? Number(p.price) : Number(p.price),
    discountPrice: p.discountPrice ? Number(p.discountPrice) : null,
    stock: p.stock,
    sku: p.sku,
    sunlight: p.sunlight,
    difficulty: p.difficulty,
    isPetFriendly: p.isPetFriendly,
    isAirPurifying: p.isAirPurifying,
    size: p.size,
    heightCm: p.heightCm,
    potDiameterCm: p.potDiameterCm,
    has3DModel: p.has3DModel,
    model3DUrl: p.model3DUrl ?? null,
    modelType: p.modelType ?? "monstera",
    isFeatured: p.isFeatured,
    isBestSeller: p.isBestSeller,
    categoryId: p.categoryId ?? p.categorySlug ?? "indoor-plants",
    category: p.category
      ? {
          id: p.category.id,
          name: p.category.name,
          slug: p.category.slug,
          description: p.category.description,
          image: p.category.image,
          createdAt: p.category.createdAt ?? new Date(),
          updatedAt: p.category.updatedAt ?? new Date(),
        }
      : {
          id: p.categorySlug ?? "indoor-plants",
          name: p.categoryName ?? "Indoor Plants",
          slug: p.categorySlug ?? "indoor-plants",
          description: null,
          image: null,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
    images: (p.images || []).map((img: any, idx: number) => ({
      id: img.id ?? `img-${idx}`,
      plantId: p.id,
      url: img.url,
      altText: img.altText ?? p.name,
      isPrimary: img.isPrimary ?? idx === 0,
      order: img.order ?? idx,
    })),
    careGuide: p.careGuide
      ? {
          id: p.careGuide.id ?? `care-${p.id}`,
          plantId: p.id,
          sunlightText: p.careGuide.sunlightText,
          wateringFrequencyDays: p.careGuide.wateringFrequencyDays,
          wateringInstructions: p.careGuide.wateringInstructions,
          fertilizingFrequencyWeeks: p.careGuide.fertilizingFrequencyWeeks,
          fertilizingInstructions: p.careGuide.fertilizingInstructions,
          soilType: p.careGuide.soilType,
          temperatureRange: p.careGuide.temperatureRange,
          humidityRequirements: p.careGuide.humidityRequirements,
          toxicityInfo: p.careGuide.toxicityInfo,
          repottingFrequencyMonths: p.careGuide.repottingFrequencyMonths,
          commonProblems: p.careGuide.commonProblems,
        }
      : null,
    rating: typeof p.rating === "object" && p.rating !== null ? Number(p.rating) : Number(p.rating || 5.0),
    reviewsCount: p.reviewsCount || 0,
    suitablePlacements: p.suitablePlacements || ["Living Room", "Office"],
    createdAt: p.createdAt ? new Date(p.createdAt) : new Date(),
    updatedAt: p.updatedAt ? new Date(p.updatedAt) : new Date(),
  };
}

export class PlantService {
  /**
   * Get filtered plants with search, filters, pagination, and sorting
   */
  static async getPlants(params: PlantFilterParams = {}) {
    const {
      search,
      category,
      minPrice,
      maxPrice,
      sunlight,
      difficulty,
      petFriendly,
      airPurifying,
      sortBy = "popularity",
      page = 1,
      limit = 12,
    } = params;

    try {
      // Attempt DB query
      const where: any = {};

      if (search) {
        where.OR = [
          { name: { contains: search, mode: "insensitive" } },
          { botanicalName: { contains: search, mode: "insensitive" } },
          { description: { contains: search, mode: "insensitive" } },
        ];
      }

      if (category && category !== "all") {
        where.category = { slug: category };
      }

      if (minPrice !== undefined || maxPrice !== undefined) {
        where.price = {};
        if (minPrice !== undefined) where.price.gte = minPrice;
        if (maxPrice !== undefined) where.price.lte = maxPrice;
      }

      if (sunlight && sunlight !== "ALL") {
        where.sunlight = sunlight;
      }

      if (difficulty && difficulty !== "ALL") {
        where.difficulty = difficulty;
      }

      if (petFriendly !== undefined && petFriendly) {
        where.isPetFriendly = true;
      }

      if (airPurifying !== undefined && airPurifying) {
        where.isAirPurifying = true;
      }

      let orderBy: any = { isBestSeller: "desc" };
      if (sortBy === "price-asc") orderBy = { price: "asc" };
      if (sortBy === "price-desc") orderBy = { price: "desc" };
      if (sortBy === "rating") orderBy = { rating: "desc" };
      if (sortBy === "newest") orderBy = { createdAt: "desc" };

      const [totalCount, dbPlants] = await Promise.all([
        prisma.plant.count({ where }),
        prisma.plant.findMany({
          where,
          include: {
            images: { orderBy: { order: "asc" } },
            category: true,
            careGuide: true,
          },
          orderBy,
          skip: (page - 1) * limit,
          take: limit,
        }),
      ]);

      if (dbPlants && dbPlants.length > 0) {
        return {
          plants: dbPlants.map(normalizePlant),
          totalCount,
          totalPages: Math.ceil(totalCount / limit),
          currentPage: page,
        };
      }
    } catch {
      // Fallback gracefully to high-fidelity seed dataset
    }

    // Fallback in-memory filter on PLANTS_DATA
    let filtered = [...PLANTS_DATA];

    if (search) {
      const q = search.toLowerCase();
      filtered = filtered.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.botanicalName.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      );
    }

    if (category && category !== "all") {
      filtered = filtered.filter((p) => p.categorySlug === category);
    }

    if (minPrice !== undefined) {
      filtered = filtered.filter((p) => (p.discountPrice ?? p.price) >= minPrice);
    }

    if (maxPrice !== undefined) {
      filtered = filtered.filter((p) => (p.discountPrice ?? p.price) <= maxPrice);
    }

    if (sunlight && sunlight !== "ALL") {
      filtered = filtered.filter((p) => p.sunlight === sunlight);
    }

    if (difficulty && difficulty !== "ALL") {
      filtered = filtered.filter((p) => p.difficulty === difficulty);
    }

    if (petFriendly) {
      filtered = filtered.filter((p) => p.isPetFriendly);
    }

    if (airPurifying) {
      filtered = filtered.filter((p) => p.isAirPurifying);
    }

    // Sort
    if (sortBy === "price-asc") {
      filtered.sort((a, b) => (a.discountPrice ?? a.price) - (b.discountPrice ?? b.price));
    } else if (sortBy === "price-desc") {
      filtered.sort((a, b) => (b.discountPrice ?? b.price) - (a.discountPrice ?? a.price));
    } else if (sortBy === "rating") {
      filtered.sort((a, b) => b.rating - a.rating);
    } else {
      // popularity
      filtered.sort((a, b) => (b.isBestSeller ? 1 : 0) - (a.isBestSeller ? 1 : 0));
    }

    const totalCount = filtered.length;
    const startIndex = (page - 1) * limit;
    const paginated = filtered.slice(startIndex, startIndex + limit);

    return {
      plants: paginated.map(normalizePlant),
      totalCount,
      totalPages: Math.ceil(totalCount / limit),
      currentPage: page,
    };
  }

  /**
   * Get featured plants for homepage
   */
  static async getFeaturedPlants(limit = 4): Promise<Plant[]> {
    try {
      const dbPlants = await prisma.plant.findMany({
        where: { isFeatured: true },
        include: {
          images: { orderBy: { order: "asc" } },
          category: true,
          careGuide: true,
        },
        take: limit,
      });
      if (dbPlants && dbPlants.length > 0) {
        return dbPlants.map(normalizePlant);
      }
    } catch {
      // Fallback
    }

    return PLANTS_DATA.filter((p) => p.isFeatured).slice(0, limit).map(normalizePlant);
  }

  /**
   * Get best seller plants for homepage
   */
  static async getBestSellers(limit = 8): Promise<Plant[]> {
    try {
      const dbPlants = await prisma.plant.findMany({
        where: { isBestSeller: true },
        include: {
          images: { orderBy: { order: "asc" } },
          category: true,
          careGuide: true,
        },
        take: limit,
      });
      if (dbPlants && dbPlants.length > 0) {
        return dbPlants.map(normalizePlant);
      }
    } catch {
      // Fallback
    }

    return PLANTS_DATA.filter((p) => p.isBestSeller).slice(0, limit).map(normalizePlant);
  }

  /**
   * Get single plant by slug
   */
  static async getPlantBySlug(slug: string): Promise<Plant | null> {
    try {
      const plant = await prisma.plant.findUnique({
        where: { slug },
        include: {
          images: { orderBy: { order: "asc" } },
          category: true,
          careGuide: true,
          reviews: {
            include: {
              user: {
                select: { name: true, image: true },
              },
            },
            orderBy: { createdAt: "desc" },
            take: 10,
          },
        },
      });

      if (plant) return normalizePlant(plant);
    } catch {
      // Fallback
    }

    const found = PLANTS_DATA.find((p) => p.slug === slug);
    return found ? normalizePlant(found) : null;
  }

  /**
   * Get related plants by category
   */
  static async getRelatedPlants(plantId: string, categorySlug: string, limit = 4): Promise<Plant[]> {
    try {
      const dbPlants = await prisma.plant.findMany({
        where: {
          id: { not: plantId },
          category: { slug: categorySlug },
        },
        include: {
          images: { orderBy: { order: "asc" } },
          category: true,
          careGuide: true,
        },
        take: limit,
      });

      if (dbPlants && dbPlants.length > 0) {
        return dbPlants.map(normalizePlant);
      }
    } catch {
      // Fallback
    }

    return PLANTS_DATA.filter(
      (p) => p.id !== plantId && (p.categorySlug === categorySlug || p.isFeatured)
    )
      .slice(0, limit)
      .map(normalizePlant);
  }

  /**
   * Get all categories
   */
  static async getCategories(): Promise<Category[]> {
    try {
      const dbCategories = await prisma.category.findMany({
        include: {
          _count: {
            select: { plants: true },
          },
        },
        orderBy: { name: "asc" },
      });

      if (dbCategories && dbCategories.length > 0) {
        return dbCategories.map((c) => ({
          id: c.id,
          name: c.name,
          slug: c.slug,
          description: c.description,
          image: c.image,
          createdAt: c.createdAt,
          updatedAt: c.updatedAt,
          _count: c._count,
        }));
      }
    } catch {
      // Fallback
    }

    return CATEGORIES_DATA.map((c, idx) => ({
      id: `cat-${idx + 1}`,
      name: c.name,
      slug: c.slug,
      description: c.description,
      image: c.image,
      createdAt: new Date(),
      updatedAt: new Date(),
      _count: {
        plants: PLANTS_DATA.filter((p) => p.categorySlug === c.slug).length || 4,
      },
    }));
  }
}

