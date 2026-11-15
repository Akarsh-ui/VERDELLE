import React from "react";
import { Metadata } from "next";
import Image from "next/image";
import { Sprout, ShieldCheck, Heart, Award } from "lucide-react";

export const metadata: Metadata = {
  title: "Our Story & Sanctuary Nursery | VERDÉLLE",
  description: "Learn about Verdélle botanical lifestyle studio and our living plant philosophy.",
};

export default function AboutPage() {
  return (
    <div className="bg-ivory min-h-screen py-12 sm:py-20">
      <div className="container mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-forest-900/10 text-forest-900 text-xs font-semibold uppercase tracking-wider mb-3">
            <Sprout className="w-3.5 h-3.5" />
            <span>Botanical Philosophy</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-forest-950">
            Where Nature Meets Living
          </h1>
          <p className="text-sm text-charcoal-700 mt-3 leading-relaxed">
            Verdélle was founded with a single pure conviction: that living plants are not mere home decorations, but living architecture that restores stillness and vitality to urban existence.
          </p>
        </div>

        <div className="relative h-96 sm:h-[480px] rounded-3xl overflow-hidden shadow-xl border border-sage-200">
          <Image
            src="https://images.unsplash.com/photo-1545241047-6083a3684587?auto=format&fit=crop&w=1400&q=80"
            alt="Verdélle Botanical Sanctuary Glasshouse"
            fill
            className="object-cover"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-3xl border border-sage-200/80 shadow-xs">
            <ShieldCheck className="w-6 h-6 text-forest-800 mb-3" />
            <h3 className="font-serif font-bold text-lg text-forest-950 mb-2">
              Glasshouse Acclimatization
            </h3>
            <p className="text-xs text-charcoal-700 leading-relaxed">
              Every specimen spends a minimum of 14 days in our controlled transitional greenhouses, conditioning roots to thrive seamlessly in home interiors.
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-sage-200/80 shadow-xs">
            <Heart className="w-6 h-6 text-forest-800 mb-3" />
            <h3 className="font-serif font-bold text-lg text-forest-950 mb-2">
              Ethical Cultivation
            </h3>
            <p className="text-xs text-charcoal-700 leading-relaxed">
              We never collect from the wild. 100% of our botanical specimens are propagated responsibly from certified sustainable nursery networks.
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-sage-200/80 shadow-xs">
            <Award className="w-6 h-6 text-forest-800 mb-3" />
            <h3 className="font-serif font-bold text-lg text-forest-950 mb-2">
              Living Guarantee
            </h3>
            <p className="text-xs text-charcoal-700 leading-relaxed">
              Our relationship doesn&apos;t conclude upon delivery. With our 30-day health guarantee and intelligent care dashboard, we support your botanical journey.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

