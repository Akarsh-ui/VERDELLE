import React from "react";
import { Metadata } from "next";
import { PlantService } from "@/services/plant.service";
import { ShopClient } from "@/features/shop/ShopClient";

export const metadata: Metadata = {
  title: "Shop Botanical Collection | VERDÉLLE Nursery",
  description:
    "Explore our complete collection of acclimated indoor plants, architectural foliage, low-maintenance species, and rare botanical wonders.",
};

interface ShopPageProps {
  searchParams: {
    q?: string;
    category?: string;
    minPrice?: string;
    maxPrice?: string;
    sunlight?: string;
    difficulty?: string;
    petFriendly?: string;
    airPurifying?: string;
    sortBy?: "popularity" | "price-asc" | "price-desc" | "rating" | "newest";
    page?: string;
  };
}

export default async function ShopPage({ searchParams }: ShopPageProps) {
  const page = Number(searchParams.page) || 1;
  const minPrice = searchParams.minPrice ? Number(searchParams.minPrice) : undefined;
  const maxPrice = searchParams.maxPrice ? Number(searchParams.maxPrice) : undefined;
  const petFriendly = searchParams.petFriendly === "true";
  const airPurifying = searchParams.airPurifying === "true";

  const [plantsResult, categories] = await Promise.all([
    PlantService.getPlants({
      search: searchParams.q,
      category: searchParams.category,
      minPrice,
      maxPrice,
      sunlight: searchParams.sunlight,
      difficulty: searchParams.difficulty,
      petFriendly: petFriendly || undefined,
      airPurifying: airPurifying || undefined,
      sortBy: searchParams.sortBy,
      page,
      limit: 12,
    }),
    PlantService.getCategories(),
  ]);

  return (
    <div className="bg-ivory min-h-screen py-10 sm:py-16">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header Breadcrumb & Title */}
        <div className="mb-10 text-center sm:text-left">
          <p className="text-xs uppercase tracking-widest text-gold-600 font-semibold mb-2">
            The Living Catalog
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-forest-950">
            Botanical Plant Collection
          </h1>
          <p className="text-sm text-charcoal-700 mt-2 max-w-2xl">
            Each specimen is cultivated in our specialized micro-climate glasshouses, inspect-graded by botanical specialists, and prepared in premium aerated organic potting mediums.
          </p>
        </div>

        {/* Client Interactive Filter & Grid */}
        <ShopClient
          initialPlants={plantsResult.plants}
          totalCount={plantsResult.totalCount}
          totalPages={plantsResult.totalPages}
          currentPage={plantsResult.currentPage}
          categories={categories}
        />
      </div>
    </div>
  );
}

