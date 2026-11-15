"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Sparkles,
  ArrowRight,
  ArrowLeft,
  RotateCcw,
  Sun,
  ShieldCheck,
  ShoppingBag,
  CheckCircle2,
  Home,
  Check,
} from "lucide-react";
import { PlantFinderResult, PlantFinderQuestionnaire } from "@/types";
import { formatPrice } from "@/lib/utils";
import { useCartStore } from "@/store/cart-store";

export function PlantFinderClient() {
  const addItem = useCartStore((state) => state.addItem);

  const [step, setStep] = useState(1);
  const [answers, setAnswers] = useState<PlantFinderQuestionnaire>({
    placement: "Living Room",
    sunlight: "indirect",
    maintenance: "beginner",
    budget: 2500,
    hasPets: false,
  });

  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState<PlantFinderResult[] | null>(null);
  const [addedPlantId, setAddedPlantId] = useState<string | null>(null);

  const totalSteps = 5;

  const handleNext = () => {
    if (step < totalSteps) {
      setStep(step + 1);
    } else {
      generateRecommendations();
    }
  };

  const handlePrev = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const generateRecommendations = async () => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/plant-finder", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(answers),
      });

      const data = await res.json();
      setResults(data.recommendations || []);
    } catch {
      // Fallback
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddToCart = (plant: any) => {
    addItem(plant, 1, "Terracotta");
    setAddedPlantId(plant.id);
    setTimeout(() => setAddedPlantId(null), 1500);
  };

  const resetQuiz = () => {
    setResults(null);
    setStep(1);
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Questionnaire View */}
      {!results ? (
        <div className="bg-white rounded-3xl p-6 sm:p-12 border border-sage-200/80 shadow-lg space-y-8">
          {/* Progress Header */}
          <div>
            <div className="flex items-center justify-between text-xs font-semibold text-muted-foreground mb-2">
              <span className="uppercase tracking-wider text-forest-900">
                Question {step} of {totalSteps}
              </span>
              <span>{Math.round((step / totalSteps) * 100)}% Completed</span>
            </div>
            <div className="w-full bg-sage-100 rounded-full h-1.5 overflow-hidden">
              <div
                className="bg-forest-900 h-1.5 rounded-full transition-all duration-300"
                style={{ width: `${(step / totalSteps) * 100}%` }}
              />
            </div>
          </div>

          {/* Question 1: Placement */}
          {step === 1 && (
            <div className="space-y-4">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-forest-950">
                Where will you place your new plant companion?
              </h2>
              <p className="text-xs text-muted-foreground">
                Different areas in your home have unique humidity and air patterns.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {[
                  { name: "Living Room", desc: "Expansive airy space, variable light." },
                  { name: "Bedroom", desc: "Peaceful environment, air-purifying focus." },
                  { name: "Balcony", desc: "Open air breeze with seasonal sun." },
                  { name: "Office", desc: "Desk sanctuary, enhances calm focus." },
                  { name: "Garden", desc: "Outdoor courtyard, high natural elements." },
                ].map((item) => (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() =>
                      setAnswers((prev) => ({
                        ...prev,
                        placement: item.name as any,
                      }))
                    }
                    className={`p-4 rounded-2xl border text-left transition-all ${
                      answers.placement === item.name
                        ? "border-forest-900 bg-forest-50/60 shadow-xs ring-1 ring-forest-900"
                        : "border-sage-200 hover:bg-sage-50/40"
                    }`}
                  >
                    <h4 className="font-serif font-bold text-sm text-forest-950">{item.name}</h4>
                    <p className="text-[11px] text-muted-foreground mt-0.5">{item.desc}</p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Question 2: Sunlight */}
          {step === 2 && (
            <div className="space-y-4">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-forest-950">
                How much sunlight reaches that spot?
              </h2>
              <p className="text-xs text-muted-foreground">
                Sunlight is the vital energy source for photosynthesis.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                {[
                  {
                    id: "low",
                    title: "Low Light",
                    desc: "Dim room, small north window, or far from windows.",
                  },
                  {
                    id: "indirect",
                    title: "Indirect / Filtered",
                    desc: "Bright room with sheer curtains or east morning light.",
                  },
                  {
                    id: "direct",
                    title: "Direct Sunlight",
                    desc: "Uncovered south or west window with intense sun rays.",
                  },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() =>
                      setAnswers((prev) => ({
                        ...prev,
                        sunlight: item.id as any,
                      }))
                    }
                    className={`p-5 rounded-2xl border text-left transition-all flex flex-col justify-between ${
                      answers.sunlight === item.id
                        ? "border-forest-900 bg-forest-50/60 shadow-xs ring-1 ring-forest-900"
                        : "border-sage-200 hover:bg-sage-50/40"
                    }`}
                  >
                    <div>
                      <h4 className="font-serif font-bold text-sm text-forest-950">{item.title}</h4>
                      <p className="text-[11px] text-muted-foreground mt-1 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Question 3: Care Maintenance Level */}
          {step === 3 && (
            <div className="space-y-4">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-forest-950">
                How much time can you dedicate to plant care?
              </h2>
              <p className="text-xs text-muted-foreground">
                Be honest with your lifestyle! There is a perfect plant for every routine.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                {[
                  {
                    id: "beginner",
                    title: "Beginner / Busy",
                    desc: "Forgiving species. Tolerates occasional missed waterings.",
                  },
                  {
                    id: "intermediate",
                    title: "Mindful Parent",
                    desc: "Weekly care ritual with checking soil moisture & misting.",
                  },
                  {
                    id: "advanced",
                    title: "Master Enthusiast",
                    desc: "Passionate about micro-climates, feeding, and humidity.",
                  },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() =>
                      setAnswers((prev) => ({
                        ...prev,
                        maintenance: item.id as any,
                      }))
                    }
                    className={`p-5 rounded-2xl border text-left transition-all flex flex-col justify-between ${
                      answers.maintenance === item.id
                        ? "border-forest-900 bg-forest-50/60 shadow-xs ring-1 ring-forest-900"
                        : "border-sage-200 hover:bg-sage-50/40"
                    }`}
                  >
                    <h4 className="font-serif font-bold text-sm text-forest-950">{item.title}</h4>
                    <p className="text-[11px] text-muted-foreground mt-1 leading-relaxed">
                      {item.desc}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Question 4: Budget */}
          {step === 4 && (
            <div className="space-y-4">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-forest-950">
                What is your target botanical budget?
              </h2>
              <p className="text-xs text-muted-foreground">
                Includes nursery plant, organic potting substrate, and custom ceramic planter.
              </p>

              <div className="pt-4 space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-semibold text-muted-foreground">Budget Limit</span>
                  <span className="font-serif text-2xl font-bold text-forest-950">
                    {formatPrice(answers.budget)}
                  </span>
                </div>

                <input
                  type="range"
                  min="600"
                  max="4500"
                  step="100"
                  value={answers.budget}
                  onChange={(e) =>
                    setAnswers((prev) => ({
                      ...prev,
                      budget: Number(e.target.value),
                    }))
                  }
                  className="w-full accent-forest-900 cursor-pointer"
                />

                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>₹600 (Compact flora)</span>
                  <span>₹4,500+ (Grand specimen)</span>
                </div>

                <div className="flex gap-2 pt-2">
                  {[800, 1500, 2500, 3500].map((amt) => (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => setAnswers((prev) => ({ ...prev, budget: amt }))}
                      className={`px-3 py-1.5 rounded-xl border text-xs font-semibold transition-colors ${
                        answers.budget === amt
                          ? "bg-forest-900 text-ivory border-forest-900"
                          : "border-sage-200 text-charcoal hover:bg-sage-50"
                      }`}
                    >
                      {formatPrice(amt)}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Question 5: Pet Safety */}
          {step === 5 && (
            <div className="space-y-4">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-forest-950">
                Do you share your sanctuary with pets?
              </h2>
              <p className="text-xs text-muted-foreground">
                Certain botanical species contain harmless sap for humans but can upset cats or dogs.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => setAnswers((prev) => ({ ...prev, hasPets: true }))}
                  className={`p-6 rounded-2xl border text-left transition-all ${
                    answers.hasPets === true
                      ? "border-forest-900 bg-forest-50/60 shadow-xs ring-1 ring-forest-900"
                      : "border-sage-200 hover:bg-sage-50/40"
                  }`}
                >
                  <h4 className="font-serif font-bold text-base text-forest-950">
                    🐾 Yes, I have pets
                  </h4>
                  <p className="text-xs text-muted-foreground mt-1">
                    Filter exclusively for certified 100% pet-friendly, non-toxic species.
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => setAnswers((prev) => ({ ...prev, hasPets: false }))}
                  className={`p-6 rounded-2xl border text-left transition-all ${
                    answers.hasPets === false
                      ? "border-forest-900 bg-forest-50/60 shadow-xs ring-1 ring-forest-900"
                      : "border-sage-200 hover:bg-sage-50/40"
                  }`}
                >
                  <h4 className="font-serif font-bold text-base text-forest-950">
                    🌿 No pets at home
                  </h4>
                  <p className="text-xs text-muted-foreground mt-1">
                    Show all botanical flora without pet restriction filters.
                  </p>
                </button>
              </div>
            </div>
          )}

          {/* Navigation Controls */}
          <div className="pt-6 border-t border-sage-100 flex items-center justify-between">
            <button
              type="button"
              onClick={handlePrev}
              disabled={step === 1}
              className="flex items-center gap-1.5 text-xs font-semibold text-charcoal hover:text-forest-900 disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>

            <button
              type="button"
              onClick={handleNext}
              disabled={isLoading}
              className="px-6 py-3 rounded-full bg-forest-900 text-ivory text-xs font-semibold hover:bg-forest-800 transition-colors shadow-md flex items-center gap-2"
            >
              {isLoading ? (
                <span>Matching Botanical Flora...</span>
              ) : step === totalSteps ? (
                <>
                  <Sparkles className="w-4 h-4 text-gold-400" />
                  <span>Reveal My Matches</span>
                </>
              ) : (
                <>
                  <span>Next Step</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </div>
      ) : (
        /* Results View */
        <div className="space-y-8">
          <div className="bg-white rounded-3xl p-8 sm:p-10 border border-sage-200/80 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs uppercase tracking-widest text-gold-600 font-semibold">
                Personalized Recommendation Results
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-forest-950 mt-1">
                Your Botanical Companions
              </h2>
              <p className="text-xs text-muted-foreground mt-1">
                Algorithmic scoring matched for {answers.placement} with {answers.sunlight} light
                {answers.hasPets ? " • 100% Pet-Safe" : ""}.
              </p>
            </div>

            <button
              type="button"
              onClick={resetQuiz}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl border border-sage-200 text-xs font-semibold text-charcoal hover:bg-sage-50 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Retake Quiz</span>
            </button>
          </div>

          {results.length === 0 ? (
            <div className="bg-white rounded-3xl p-12 text-center border border-sage-200">
              <h3 className="font-serif text-xl font-bold text-forest-950">
                No exact match found for these strict parameters
              </h3>
              <p className="text-xs text-muted-foreground mt-2">
                Try expanding your budget range or choosing flexible sunlight options.
              </p>
              <button
                type="button"
                onClick={resetQuiz}
                className="mt-6 px-6 py-2.5 rounded-full bg-forest-900 text-ivory text-xs font-semibold"
              >
                Try Again
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {results.map(({ plant, matchScore, matchReasons }) => {
                const img =
                  plant.images.find((i) => i.isPrimary)?.url ||
                  plant.images[0]?.url ||
                  "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&w=800&q=80";

                const isAdded = addedPlantId === plant.id;

                return (
                  <div
                    key={plant.id}
                    className="bg-white rounded-3xl p-6 border border-sage-200/80 shadow-xs hover:shadow-xl transition-all flex flex-col justify-between"
                  >
                    <div>
                      {/* Top Match Badge */}
                      <div className="flex items-center justify-between pb-3 border-b border-sage-100 mb-4">
                        <div className="flex items-center gap-1.5 text-xs font-bold text-forest-900">
                          <Sparkles className="w-4 h-4 text-gold-500" />
                          <span>{matchScore}% Botanical Match</span>
                        </div>
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-sage-100 text-forest-900 uppercase">
                          {plant.difficulty} Care
                        </span>
                      </div>

                      <div className="flex gap-4">
                        <div className="relative w-24 h-24 rounded-2xl overflow-hidden bg-sage-50 flex-shrink-0">
                          <Image src={img} alt={plant.name} fill className="object-cover" />
                        </div>

                        <div className="flex-1 min-w-0">
                          <p className="text-[11px] font-serif italic text-muted-foreground truncate">
                            {plant.botanicalName}
                          </p>
                          <Link href={`/shop/${plant.slug}`}>
                            <h3 className="font-serif text-lg font-bold text-forest-950 hover:text-forest-700 transition-colors truncate">
                              {plant.name}
                            </h3>
                          </Link>
                          <p className="font-serif text-base font-bold text-forest-950 mt-1">
                            {formatPrice(plant.discountPrice ?? plant.price)}
                          </p>
                        </div>
                      </div>

                      {/* Match Reasons */}
                      <div className="mt-4 pt-3 border-t border-sage-100 space-y-1.5">
                        <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-wider">
                          Why this plant fits you:
                        </p>
                        {matchReasons.map((reason, idx) => (
                          <div key={idx} className="flex items-start gap-1.5 text-xs text-charcoal-700">
                            <CheckCircle2 className="w-3.5 h-3.5 text-forest-700 flex-shrink-0 mt-0.5" />
                            <span>{reason}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="mt-6 pt-4 border-t border-sage-100 flex items-center gap-3">
                      <Link
                        href={`/shop/${plant.slug}`}
                        className="flex-1 py-2.5 px-3 rounded-xl border border-sage-200 text-center text-xs font-semibold text-charcoal hover:bg-sage-50 transition-colors"
                      >
                        View Details
                      </Link>

                      <button
                        type="button"
                        onClick={() => handleAddToCart(plant)}
                        className={`flex-1 py-2.5 px-3 rounded-xl text-xs font-semibold transition-all flex items-center justify-center gap-1.5 shadow-xs ${
                          isAdded
                            ? "bg-forest-700 text-ivory"
                            : "bg-forest-900 text-ivory hover:bg-forest-800"
                        }`}
                      >
                        {isAdded ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            <span>Added</span>
                          </>
                        ) : (
                          <>
                            <ShoppingBag className="w-3.5 h-3.5" />
                            <span>Add to Cart</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default PlantFinderClient;

