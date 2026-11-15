import React from "react";
import { Metadata } from "next";
import { Sparkles } from "lucide-react";
import { PlantFinderClient } from "@/features/plant-finder/PlantFinderClient";

export const metadata: Metadata = {
  title: "Smart Plant Finder — AI Recommendation Engine | VERDÉLLE",
  description:
    "Find your perfect green companion with our personalized 60-second quiz matching lighting, placement, pet safety, and maintenance.",
};

export default function PlantFinderPage() {
  return (
    <div className="bg-ivory min-h-screen py-12 sm:py-20">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-400/20 text-gold-700 text-xs font-semibold uppercase tracking-wider mb-3 border border-gold-300/40">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Interactive Botanical Engine</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-forest-950">
            Find Your Perfect Green Companion
          </h1>
          <p className="text-sm text-charcoal-700 mt-3 leading-relaxed">
            Answer 5 brief questions about your space, sunlight, pet companions, and daily routine. Our algorithmic scoring pairs you with high-compatibility flora.
          </p>
        </div>

        <PlantFinderClient />
      </div>
    </div>
  );
}

