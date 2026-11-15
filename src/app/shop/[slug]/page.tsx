import React from "react";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, ArrowLeft } from "lucide-react";
import { PlantService } from "@/services/plant.service";
import { ProductDetailsClient } from "@/features/plants/ProductDetailsClient";
import { PlantCard } from "@/components/plants/PlantCard";
import { ReviewSection } from "@/components/plants/ReviewSection";

interface ProductPageProps {
  params: {
    slug: string;
  };
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const plant = await PlantService.getPlantBySlug(params.slug);
  if (!plant) {
    return {
      title: "Plant Not Found | VERDÉLLE",
    };
  }

  return {
    title: `${plant.name} (${plant.botanicalName}) | VERDÉLLE Botanical Nursery`,
    description: plant.description.slice(0, 160),
    openGraph: {
      title: `${plant.name} | VERDÉLLE`,
      description: plant.description.slice(0, 160),
      images: plant.images[0]?.url ? [{ url: plant.images[0].url }] : [],
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const plant = await PlantService.getPlantBySlug(params.slug);

  if (!plant) {
    notFound();
  }

  const relatedPlants = await PlantService.getRelatedPlants(
    plant.id,
    plant.category?.slug || "indoor-plants",
    4
  );

  return (
    <div className="bg-ivory min-h-screen py-8 sm:py-12">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb Navigation */}
        <nav className="flex items-center gap-2 text-xs text-muted-foreground mb-8 overflow-x-auto whitespace-nowrap">
          <Link href="/" className="hover:text-forest-900 transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 flex-shrink-0" />
          <Link href="/shop" className="hover:text-forest-900 transition-colors">
            Shop
          </Link>
          <ChevronRight className="w-3.5 h-3.5 flex-shrink-0" />
          <Link
            href={`/categories/${plant.category?.slug ?? "indoor-plants"}`}
            className="hover:text-forest-900 transition-colors"
          >
            {plant.category?.name ?? "Indoor Plants"}
          </Link>
          <ChevronRight className="w-3.5 h-3.5 flex-shrink-0" />
          <span className="font-semibold text-forest-950 truncate">{plant.name}</span>
        </nav>

        {/* Core Product Experience Client Component */}
        <ProductDetailsClient plant={plant} />

        {/* Customer Reviews Section */}
        <ReviewSection
          plantId={plant.id}
          plantName={plant.name}
          initialRating={plant.rating}
          initialReviewCount={plant.reviewsCount}
        />

        {/* Related Botanical Flora */}
        {relatedPlants.length > 0 && (
          <section className="mt-20 pt-16 border-t border-sage-200">
            <div className="flex items-center justify-between mb-8">
              <div>
                <p className="text-xs uppercase tracking-widest text-gold-600 font-semibold mb-1">
                  Complementary Greens
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-forest-950">
                  You May Also Cherish
                </h2>
              </div>
              <Link
                href={`/categories/${plant.category?.slug ?? "indoor-plants"}`}
                className="text-xs font-semibold text-forest-900 hover:text-forest-700 hidden sm:inline"
              >
                Browse Category →
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedPlants.map((item) => (
                <PlantCard key={item.id} plant={item} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

