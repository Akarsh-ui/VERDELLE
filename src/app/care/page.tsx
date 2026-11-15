import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { BookOpen, Droplets, Sun, Sparkles, ShieldCheck, Thermometer, ArrowRight } from "lucide-react";
import { PLANTS_DATA } from "@/lib/data/plants-data";

export const metadata: Metadata = {
  title: "Botanical Care Guides & Horticultural Library | VERDÉLLE",
  description:
    "Comprehensive horticultural care guides covering watering schedules, lighting requirements, soil formulation, and troubleshooting.",
};

export default function CareLibraryPage() {
  return (
    <div className="bg-ivory min-h-screen py-12 sm:py-20">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-forest-900/10 text-forest-900 text-xs font-semibold uppercase tracking-wider mb-3">
            <BookOpen className="w-3.5 h-3.5 text-forest-700" />
            <span>Botanical Encyclopedia</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-forest-950">
            Botanical Care Guides
          </h1>
          <p className="text-sm text-charcoal-700 mt-3 leading-relaxed">
            Written by certified horticultural specialists. Master the art of indoor plant care, from seasonal watering frequencies to soil aeration and pest prevention.
          </p>
        </div>

        {/* Universal Principles Banner */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <div className="bg-white p-6 rounded-3xl border border-sage-200/80 shadow-xs">
            <Droplets className="w-6 h-6 text-forest-700 mb-3" />
            <h3 className="font-serif font-bold text-base text-forest-950 mb-1">
              The 2-Inch Moisture Rule
            </h3>
            <p className="text-xs text-charcoal-700 leading-relaxed">
              Always insert your index finger two inches into the substrate before watering. If cool and damp, delay watering by 48 hours to preserve root health.
            </p>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-sage-200/80 shadow-xs">
            <Sun className="w-6 h-6 text-gold-500 mb-3" />
            <h3 className="font-serif font-bold text-base text-forest-950 mb-1">
              Diffused Natural Illumination
            </h3>
            <p className="text-xs text-charcoal-700 leading-relaxed">
              Most tropical jungle understory plants crave intense light filtered through sheer drapes rather than harsh, scorching midday ultraviolet exposure.
            </p>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-sage-200/80 shadow-xs">
            <Thermometer className="w-6 h-6 text-forest-800 mb-3" />
            <h3 className="font-serif font-bold text-base text-forest-950 mb-1">
              Climate & Draft Protection
            </h3>
            <p className="text-xs text-charcoal-700 leading-relaxed">
              Maintain ambient temperatures between 18°C–26°C. Position plants away from direct airflow of air conditioners or heating vents.
            </p>
          </div>
        </div>

        {/* Species Care Guide Cards */}
        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-forest-950 mb-8">
          Species-Specific Protocols
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PLANTS_DATA.slice(0, 9).map((plant) => (
            <div
              key={plant.id}
              className="bg-white rounded-3xl p-6 border border-sage-200/80 shadow-xs hover:shadow-lg transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-3.5 mb-4">
                  <div className="relative w-16 h-16 rounded-2xl overflow-hidden bg-sage-50 flex-shrink-0">
                    <Image
                      src={plant.images[0].url}
                      alt={plant.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="font-serif text-base font-bold text-forest-950">
                      {plant.name}
                    </h3>
                    <p className="font-serif text-xs italic text-muted-foreground">
                      {plant.botanicalName}
                    </p>
                    <span className="inline-block mt-1 text-[10px] font-bold text-forest-800 bg-sage-100 px-2 py-0.5 rounded uppercase">
                      {plant.difficulty} Care
                    </span>
                  </div>
                </div>

                <div className="space-y-2 text-xs text-charcoal-700 border-t border-sage-100 pt-3">
                  <p>
                    <strong className="text-forest-950">Watering:</strong>{" "}
                    {plant.careGuide.wateringInstructions}
                  </p>
                  <p>
                    <strong className="text-forest-950">Sunlight:</strong>{" "}
                    {plant.careGuide.sunlightText}
                  </p>
                  <p>
                    <strong className="text-forest-950">Soil:</strong>{" "}
                    {plant.careGuide.soilType}
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-sage-100 flex items-center justify-between">
                <Link
                  href={`/shop/${plant.slug}`}
                  className="text-xs font-semibold text-forest-900 hover:text-forest-700 flex items-center gap-1"
                >
                  <span>View Specimen Page</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

