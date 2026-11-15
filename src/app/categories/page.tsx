import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Leaf } from "lucide-react";
import { PlantService } from "@/services/plant.service";

export const metadata: Metadata = {
  title: "Botanical Collections & Categories | VERDÉLLE Nursery",
  description:
    "Browse our signature collections categorized by botanical environment, care level, lighting, and living spaces.",
};

export default async function CategoriesPage() {
  const categories = await PlantService.getCategories();

  return (
    <div className="bg-ivory min-h-screen py-12 sm:py-20">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-forest-900/10 text-forest-900 text-xs font-semibold uppercase tracking-wider mb-3">
            <Leaf className="w-3.5 h-3.5" />
            <span>Living Taxonomy</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-forest-950">
            Botanical Collections
          </h1>
          <p className="text-sm text-charcoal-700 mt-3 leading-relaxed">
            Curated families of living flora specifically selected for indoor architecture, light profiles, air purification, and harmonious coexistence with companions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/categories/${cat.slug}`}
              className="group relative h-96 rounded-3xl overflow-hidden shadow-xs hover:shadow-2xl transition-all duration-500 flex flex-col justify-end p-8 border border-sage-200/60"
            >
              <Image
                src={cat.image || "https://images.unsplash.com/photo-1545241047-6083a3684587?auto=format&fit=crop&w=1000&q=80"}
                alt={cat.name}
                fill
                className="object-cover group-hover:scale-108 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-950/90 via-forest-950/40 to-transparent" />

              <div className="relative z-10 text-ivory space-y-2">
                <span className="text-[10px] uppercase tracking-wider text-gold-300 font-bold">
                  {cat._count?.plants ?? 4}+ Varieties
                </span>
                <h3 className="font-serif text-2xl font-bold group-hover:text-gold-200 transition-colors">
                  {cat.name}
                </h3>
                <p className="text-xs text-sage-200 line-clamp-2 leading-relaxed">
                  {cat.description || "Architectural botanical greens crafted to flourish in living environments."}
                </p>
                <div className="pt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-gold-300 group-hover:text-white">
                  <span>Explore Collection</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

