import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Truck,
  Droplets,
  Sun,
  Leaf,
  Heart,
  ChevronRight,
  CheckCircle2,
  Calendar,
  BookOpen,
} from "lucide-react";
import { PlantService } from "@/services/plant.service";
import { PlantCard } from "@/components/plants/PlantCard";
import { Hero3DWrapper } from "@/components/3d/Hero3DWrapper";

export const revalidate = 60; // ISR cache revalidation

export default async function HomePage() {
  const [featuredPlants, bestSellers, categories] = await Promise.all([
    PlantService.getFeaturedPlants(4),
    PlantService.getBestSellers(8),
    PlantService.getCategories(),
  ]);

  return (
    <div className="flex flex-col w-full overflow-hidden">
      {/* =========================================================================
          SECTION 1: IMMERSIVE 3D HERO
          ========================================================================= */}
      <section className="relative min-h-[85vh] lg:min-h-[92vh] flex items-center bg-radial from-sage-100/50 via-ivory to-ivory border-b border-sage-200/40">
        {/* Subtle decorative background watermarks */}
        <div className="absolute top-10 left-8 text-sage-200/30 select-none pointer-events-none font-serif text-[180px] font-bold leading-none hidden xl:block">
          VERDÉLLE
        </div>

        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Column: Hero Editorial Copy */}
            <div className="lg:col-span-6 flex flex-col justify-center space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-forest-900/10 text-forest-900 text-xs font-semibold tracking-wider uppercase border border-sage-300/40 w-fit mx-auto lg:mx-0">
                <Sparkles className="w-3.5 h-3.5 text-gold-500" />
                <span>The Luxury Botanical Sanctuary</span>
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-forest-950 leading-[1.12]">
                Bring Nature <br />
                <span className="italic font-normal text-forest-700">Into Your World.</span>
              </h1>

              <p className="text-base sm:text-lg text-charcoal-700 max-w-xl leading-relaxed mx-auto lg:mx-0">
                Discover thoughtfully curated plants that transform spaces into living experiences.
                Nursery-acclimated specimens, bespoke ceramic planters, and bespoke botanical care.
              </p>

              {/* Call-to-actions */}
              <div className="flex flex-col sm:flex-row items-center gap-4 pt-2 justify-center lg:justify-start">
                <Link
                  href="/shop"
                  className="w-full sm:w-auto px-8 py-4 rounded-full bg-forest-900 text-ivory font-semibold text-sm hover:bg-forest-800 transition-all shadow-md hover:shadow-xl flex items-center justify-center gap-2 group"
                >
                  <span>Explore Collection</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>

                <Link
                  href="/plant-finder"
                  className="w-full sm:w-auto px-8 py-4 rounded-full bg-white text-forest-950 font-semibold text-sm border border-forest-900/20 hover:bg-sage-50 transition-all shadow-xs flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4 text-gold-500" />
                  <span>Find Your Plant</span>
                </Link>
              </div>

              {/* Trust Metric Badges */}
              <div className="pt-6 border-t border-sage-200/60 grid grid-cols-3 gap-4 text-center lg:text-left">
                <div>
                  <p className="font-serif text-2xl font-bold text-forest-950">25,000+</p>
                  <p className="text-[11px] text-muted-foreground">Plants Flourishing</p>
                </div>
                <div>
                  <p className="font-serif text-2xl font-bold text-forest-950">30-Day</p>
                  <p className="text-[11px] text-muted-foreground">Health Guarantee</p>
                </div>
                <div>
                  <p className="font-serif text-2xl font-bold text-forest-950">4.9 / 5.0</p>
                  <p className="text-[11px] text-muted-foreground">Botanist Rating</p>
                </div>
              </div>
            </div>

            {/* Right Column: 3D Botanical Hero Canvas */}
            <div className="lg:col-span-6 relative">
              <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
                <Hero3DWrapper />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 2: SHOP BY BOTANICAL CATEGORY
          ========================================================================= */}
      <section className="py-20 bg-ivory">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <p className="text-xs uppercase tracking-widest text-gold-600 font-semibold mb-2">
                Curated Collections
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-forest-950">
                Explore by Botanical Category
              </h2>
            </div>
            <Link
              href="/categories"
              className="mt-4 md:mt-0 inline-flex items-center gap-1.5 text-sm font-semibold text-forest-900 hover:text-forest-700 group"
            >
              <span>View All Categories</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {categories.slice(0, 7).map((category) => (
              <Link
                key={category.slug}
                href={`/categories/${category.slug}`}
                className="group relative h-64 sm:h-72 rounded-2xl overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300"
              >
                <Image
                  src={category.image || "https://images.unsplash.com/photo-1545241047-6083a3684587?auto=format&fit=crop&w=800&q=80"}
                  alt={category.name}
                  fill
                  className="object-cover group-hover:scale-108 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-950/80 via-forest-950/30 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-ivory">
                  <h3 className="font-serif text-lg sm:text-xl font-bold mb-1 group-hover:text-gold-300 transition-colors">
                    {category.name}
                  </h3>
                  <p className="text-xs text-sage-200 line-clamp-1">
                    {category._count?.plants ?? 4}+ Varieties
                  </p>
                </div>
              </Link>
            ))}

            {/* Smart Plant Finder CTA Card inside Category Grid */}
            <Link
              href="/plant-finder"
              className="group relative h-64 sm:h-72 rounded-2xl overflow-hidden p-6 bg-forest-900 text-ivory flex flex-col justify-between shadow-xs hover:shadow-xl transition-all duration-300 border border-gold-400/30"
            >
              <div className="w-10 h-10 rounded-full bg-gold-400/20 flex items-center justify-center text-gold-400">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-wider text-gold-300 font-bold">
                  Interactive Quiz
                </span>
                <h3 className="font-serif text-xl font-bold mt-1 text-ivory group-hover:text-gold-200 transition-colors">
                  Not Sure What to Choose?
                </h3>
                <p className="text-xs text-sage-300 mt-2">
                  Take our 60-second quiz for personalized plant recommendations.
                </p>
              </div>
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-gold-300 group-hover:text-white">
                <span>Start Quiz</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 3: BESTSELLING BOTANICAL SPECIMENS
          ========================================================================= */}
      <section className="py-20 bg-sage-50/50 border-y border-sage-200/50">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <p className="text-xs uppercase tracking-widest text-forest-700 font-semibold mb-2">
                Most Cherished by Enthusiasts
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-forest-950">
                Bestselling Botanical Specimens
              </h2>
            </div>
            <Link
              href="/shop"
              className="mt-4 md:mt-0 inline-flex items-center gap-1.5 text-sm font-semibold text-forest-900 hover:text-forest-700 group"
            >
              <span>Explore All Plants</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {bestSellers.map((plant) => (
              <PlantCard key={plant.id} plant={plant} />
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 4: SMART PLANT FINDER FEATURE BANNER
          ========================================================================= */}
      <section className="py-20 bg-forest-900 text-ivory relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute -right-20 -bottom-20 w-96 h-96 rounded-full bg-forest-800/40 blur-3xl pointer-events-none" />
        <div className="absolute -left-20 -top-20 w-96 h-96 rounded-full bg-forest-800/40 blur-3xl pointer-events-none" />

        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-400/20 text-gold-300 text-xs font-semibold uppercase tracking-wider border border-gold-400/30">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Smart Botanical Matching Engine</span>
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-ivory leading-tight">
                Find Your Perfect <br />
                <span className="italic font-normal text-gold-300">Green Companion.</span>
              </h2>

              <p className="text-base text-sage-200 leading-relaxed max-w-xl">
                Every space is unique. Whether you reside in a sun-drenched penthouse, a dimly-lit studio, or share your home with inquisitive pets, our rule-based algorithm pairs your living conditions with compatible flora.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                <div className="p-4 rounded-xl bg-forest-800/80 border border-forest-700/60">
                  <Sun className="w-5 h-5 text-gold-400 mb-2" />
                  <h4 className="font-serif font-semibold text-sm text-ivory">Lighting Check</h4>
                  <p className="text-xs text-sage-300 mt-1">Calibrated to direct, indirect, or low light windows.</p>
                </div>
                <div className="p-4 rounded-xl bg-forest-800/80 border border-forest-700/60">
                  <Heart className="w-5 h-5 text-gold-400 mb-2" />
                  <h4 className="font-serif font-semibold text-sm text-ivory">Pet Safety</h4>
                  <p className="text-xs text-sage-300 mt-1">100% non-toxic species for cats and dogs.</p>
                </div>
                <div className="p-4 rounded-xl bg-forest-800/80 border border-forest-700/60">
                  <Droplets className="w-5 h-5 text-gold-400 mb-2" />
                  <h4 className="font-serif font-semibold text-sm text-ivory">Routine Effort</h4>
                  <p className="text-xs text-sage-300 mt-1">Beginner-friendly to master gardener species.</p>
                </div>
              </div>

              <div className="pt-4">
                <Link
                  href="/plant-finder"
                  className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-gold-400 text-forest-950 font-semibold text-sm hover:bg-gold-300 transition-all shadow-lg hover:shadow-xl group"
                >
                  <span>Launch Plant Recommendation Quiz</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-4/3 rounded-2xl overflow-hidden shadow-2xl border border-gold-400/20">
                <Image
                  src="https://images.unsplash.com/photo-1545241047-6083a3684587?auto=format&fit=crop&w=1000&q=80"
                  alt="Living room curated with lush indoor plants"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-950/70 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 bg-forest-900/90 backdrop-blur-md p-4 rounded-xl border border-sage-500/20 text-xs text-sage-200">
                  <p className="font-serif font-bold text-sm text-ivory mb-1">
                    Matched: Monstera Deliciosa & Laurentii
                  </p>
                  <p>98% compatibility with filtered light & moderate watering schedule.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 5: PLANTS FOR EVERY LIFESTYLE
          ========================================================================= */}
      <section className="py-20 bg-ivory">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="text-xs uppercase tracking-widest text-gold-600 font-semibold mb-2">
              Botanical Environments
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-forest-950">
              Plants For Different Lifestyles
            </h2>
            <p className="text-sm text-charcoal-700 mt-3">
              Whether you are an ambitious professional, a mindful parent, or a frequent traveler, our botanicals fit seamlessly into your daily rhythm.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "Desk Sanctuaries",
                description: "Compact greens with calm presence to enhance focus and clear mental clutter.",
                tag: "Small & Resilient",
                href: "/shop?difficulty=EASY",
                image: "https://images.unsplash.com/photo-1598880940080-ff9a29891b85?auto=format&fit=crop&w=600&q=80",
              },
              {
                title: "Dimly-Lit Apartments",
                description: "Species that thrive in ambient shade without demanding bright south windows.",
                tag: "Low Light Heroes",
                href: "/shop?sunlight=LOW_LIGHT",
                image: "https://images.unsplash.com/photo-1593482892290-f54927ae1bf6?auto=format&fit=crop&w=600&q=80",
              },
              {
                title: "Pet-Friendly Homes",
                description: "Certified non-toxic botanicals that keep furry companions completely safe.",
                tag: "100% Non-Toxic",
                href: "/shop?petFriendly=true",
                image: "https://images.unsplash.com/photo-1588880331179-bc9b93a0cb5e?auto=format&fit=crop&w=600&q=80",
              },
              {
                title: "Sun-Soaked Balconies",
                description: "Sun-loving Mediterranean and tropical species that relish direct light and warm breezes.",
                tag: "Outdoor Thrivers",
                href: "/categories/outdoor-plants",
                image: "https://images.unsplash.com/photo-1512428813834-c702c7702b78?auto=format&fit=crop&w=600&q=80",
              },
            ].map((lifestyle) => (
              <Link
                key={lifestyle.title}
                href={lifestyle.href}
                className="group relative rounded-2xl overflow-hidden bg-white border border-sage-200/60 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div className="relative h-48 w-full overflow-hidden">
                  <Image
                    src={lifestyle.image}
                    alt={lifestyle.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-forest-900/80 backdrop-blur-md text-[10px] font-semibold text-ivory">
                    {lifestyle.tag}
                  </div>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-serif text-lg font-bold text-forest-950 group-hover:text-forest-700 transition-colors">
                      {lifestyle.title}
                    </h3>
                    <p className="text-xs text-muted-foreground mt-2 leading-relaxed">
                      {lifestyle.description}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-sage-100 flex items-center justify-between text-xs font-semibold text-forest-900 group-hover:text-forest-700">
                    <span>Explore Collection</span>
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 6: BOTANICAL CARE ECOSYSTEM & MY VERDÉLLE
          ========================================================================= */}
      <section className="py-20 bg-sage-100/40 border-t border-sage-200/50">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-forest-900/10 text-forest-900 text-xs font-semibold uppercase tracking-wider border border-forest-900/20">
                <Leaf className="w-3.5 h-3.5 text-forest-700" />
                <span>My Verdélle Garden Dashboard</span>
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-forest-950 leading-tight">
                Your Personal Botanical <br />
                <span className="italic font-normal text-forest-700">Care Sanctuary.</span>
              </h2>

              <p className="text-sm text-charcoal-700 leading-relaxed">
                Never second-guess when to water, fertilize, or repot again. Verdélle automatically synchronizes your purchased plants into your digital garden, providing tailored reminders, health tracking, and growth journals.
              </p>

              <div className="space-y-3 pt-2">
                {[
                  "Automated smart watering and seasonal fertilization schedules.",
                  "Personal plant nicknames, placement logs, and growth journaling.",
                  "Direct access to botanical troubleshooting guides and repotting advice.",
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs text-charcoal-800">
                    <CheckCircle2 className="w-4 h-4 text-forest-700 flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4 flex items-center gap-4">
                <Link
                  href="/garden"
                  className="px-6 py-3 rounded-full bg-forest-900 text-ivory text-xs font-semibold hover:bg-forest-800 transition-colors shadow-md"
                >
                  Enter My Verdélle Garden
                </Link>
                <Link
                  href="/care"
                  className="px-6 py-3 rounded-full bg-white text-forest-900 border border-forest-900/20 text-xs font-semibold hover:bg-sage-50 transition-colors"
                >
                  Browse Care Library
                </Link>
              </div>
            </div>

            {/* Simulated Dashboard Visual Card */}
            <div className="lg:col-span-6">
              <div className="bg-white rounded-3xl p-6 shadow-xl border border-sage-200/80 space-y-6">
                <div className="flex items-center justify-between pb-4 border-b border-sage-100">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-forest-900 text-ivory flex items-center justify-center font-serif font-bold text-sm">
                      MV
                    </div>
                    <div>
                      <h4 className="font-serif text-sm font-bold text-forest-950">
                        My Verdélle Garden
                      </h4>
                      <p className="text-[11px] text-muted-foreground">3 Plants in Living Collection</p>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-green-100 text-green-800 text-[10px] font-semibold">
                    All Healthy
                  </span>
                </div>

                {/* Simulated Care Reminders List */}
                <div className="space-y-3">
                  <div className="p-3.5 rounded-xl bg-forest-50/70 border border-sage-200/60 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-forest-700 text-ivory flex items-center justify-center">
                        <Droplets className="w-4 h-4 text-sage-200" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-forest-950">Water &quot;Monty&quot;</p>
                        <p className="text-[11px] text-muted-foreground">Monstera Deliciosa • Due Today</p>
                      </div>
                    </div>
                    <span className="text-[10px] font-bold text-forest-800 px-2 py-0.5 bg-forest-100 rounded-md">
                      Due Today
                    </span>
                  </div>

                  <div className="p-3.5 rounded-xl bg-ivory border border-sage-200/60 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-gold-500 text-ivory flex items-center justify-center">
                        <Sparkles className="w-4 h-4 text-ivory" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-charcoal">Fertilize &quot;Fiona&quot;</p>
                        <p className="text-[11px] text-muted-foreground">Fiddle Leaf Fig • In 3 days</p>
                      </div>
                    </div>
                    <span className="text-[10px] text-muted-foreground">In 3 Days</span>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-sage-50 text-xs text-charcoal-700 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-forest-700" />
                    <span>Next full botanical rotation scheduled for Sunday</span>
                  </div>
                  <span className="text-forest-900 font-bold">10:00 AM</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 7: WHY CHOOSE VERDÉLLE
          ========================================================================= */}
      <section className="py-20 bg-ivory">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="text-xs uppercase tracking-widest text-gold-600 font-semibold mb-2">
              The Botanical Difference
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-forest-950">
              Why Discerning Growers Choose Verdélle
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl border border-sage-200/70 shadow-xs hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 rounded-xl bg-forest-50 text-forest-800 flex items-center justify-center mb-6">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-lg font-bold text-forest-950 mb-2">
                30-Day Root-to-Leaf Guarantee
              </h3>
              <p className="text-xs text-charcoal-700 leading-relaxed">
                We cultivate every plant under optimal conditions before dispatch. If your plant struggles within 30 days of arrival, our master botanists diagnose or replace it without hassle.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl border border-sage-200/70 shadow-xs hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 rounded-xl bg-forest-50 text-forest-800 flex items-center justify-center mb-6">
                <Truck className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-lg font-bold text-forest-950 mb-2">
                Shock-Absorbing Transit Crating
              </h3>
              <p className="text-xs text-charcoal-700 leading-relaxed">
                Engineered with recyclable honeycomb stabilization that locks soil, cradles fragile stems, and protects root systems against transit shock and temperature variances.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl border border-sage-200/70 shadow-xs hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 rounded-xl bg-forest-50 text-forest-800 flex items-center justify-center mb-6">
                <BookOpen className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-lg font-bold text-forest-950 mb-2">
                Lifetime Botanical Advisory
              </h3>
              <p className="text-xs text-charcoal-700 leading-relaxed">
                Purchasing from Verdélle begins an ongoing relationship. Chat with certified horticulturalists anytime for soil analysis, pest prevention, and lighting guidance.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 8: CLIENT TESTIMONIALS
          ========================================================================= */}
      <section className="py-20 bg-forest-950 text-ivory">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="text-xs uppercase tracking-widest text-gold-400 font-semibold mb-2">
              Verified Plant Parents
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-ivory">
              Stories from Living Spaces
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                quote:
                  "Verdélle completely transformed our studio apartment. The 3D viewer let me visualize exactly how the Monstera would fit next to our reading chair. The packaging was immaculate.",
                name: "Ananya Deshmukh",
                role: "Interior Architect, Bangalore",
                plant: "Monstera Deliciosa",
              },
              {
                quote:
                  "Finding genuine pet-safe houseplants used to take hours of googling. The Smart Plant Finder filtered everything in 30 seconds. My Calathea Orbifolia arrived in pristine health.",
                name: "Rohan & Siddharth",
                role: "Dog Parents, Mumbai",
                plant: "Calathea Orbifolia",
              },
              {
                quote:
                  "The care reminders on 'My Verdélle' have kept my Fiddle Leaf Fig thriving for six months without dropping a single leaf. Truly a portfolio-grade experience.",
                name: "Dr. Meera Sen",
                role: "Botanical Collector, New Delhi",
                plant: "Fiddle Leaf Fig",
              },
            ].map((testimonial, idx) => (
              <div
                key={idx}
                className="bg-forest-900/80 p-8 rounded-2xl border border-forest-800 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-1 text-gold-400 text-sm mb-4">
                    {"★★★★★"}
                  </div>
                  <p className="text-xs text-sage-200 leading-relaxed italic">
                    &quot;{testimonial.quote}&quot;
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-forest-800">
                  <h4 className="font-serif text-sm font-bold text-ivory">{testimonial.name}</h4>
                  <p className="text-[11px] text-sage-300">{testimonial.role}</p>
                  <span className="inline-block mt-2 text-[10px] font-medium text-gold-300 bg-forest-800 px-2 py-0.5 rounded">
                    Cultivating: {testimonial.plant}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

