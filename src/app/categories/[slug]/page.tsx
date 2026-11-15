import React from "react";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, ArrowLeft } from "lucide-react";
import { PlantService } from "@/services/plant.service";
import { PlantCard } from "@/components/plants/PlantCard";

interface CategoryPageProps {
  params: {
    slug: string;
  };
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const categories = await PlantService.getCategories();
  const category = categories.find((c) => c.slug === params.slug);

  if (!category) {
    return {
      title: "Category Not Found | VERDÉLLE",
    };
  }

  return {
    title: `${category.name} | VERDÉLLE Botanical Nursery`,
    description: category.description || `Explore our hand-selected ${category.name} botanical collection.`,
  };
}

export default async function CategoryDetailPage({ params }: CategoryPageProps) {
  const categories = await PlantService.getCategories();
  const category = categories.find((c) => c.slug === params.slug);

  if (!category) {
    notFound();
  }

  const { plants, totalCount } = await PlantService.getPlants({
    category: params.slug,
    limit: 24,
  });

  return (
    <div className="bg-ivory min-h-screen py-10 sm:py-16">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs text-muted-foreground mb-8">
          <Link href="/" className="hover:text-forest-900 transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link href="/categories" className="hover:text-forest-900 transition-colors">
            Categories
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="font-semibold text-forest-950">{category.name}</span>
        </nav>

        {/* Category Header */}
        <div className="mb-12 bg-white rounded-3xl p-8 sm:p-12 border border-sage-200/80 shadow-xs">
          <span className="text-xs uppercase tracking-widest text-gold-600 font-semibold">
            Botanical Specialty Collection
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-forest-950 mt-1 mb-3">
            {category.name}
          </h1>
          <p className="text-sm text-charcoal-700 max-w-2xl leading-relaxed">
            {category.description ||
              "Discover our acclimated specimens cultivated for optimal structural beauty and vitality in residential interiors."}
          </p>
          <div className="mt-4 pt-4 border-t border-sage-100 flex items-center gap-4 text-xs font-medium text-forest-800">
            <span>{totalCount} Curated Specimens Available</span>
            <span>•</span>
            <Link href="/plant-finder" className="hover:underline flex items-center gap-1">
              <span>Quiz Me for this Category →</span>
            </Link>
          </div>
        </div>

        {/* Plants Grid */}
        {plants.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center border border-sage-200">
            <h3 className="font-serif text-xl font-bold text-forest-950">
              No specimens currently available in this category
            </h3>
            <p className="text-xs text-muted-foreground mt-2">
              Our nursery is acclimatizing new botanical batches. Please check back shortly.
            </p>
            <Link
              href="/shop"
              className="mt-6 inline-block px-6 py-2.5 rounded-full bg-forest-900 text-ivory text-xs font-semibold"
            >
              Browse Full Catalog
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {plants.map((plant) => (
              <PlantCard key={plant.id} plant={plant} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

