"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Heart,
  ShoppingBag,
  Rotate3d,
  Sun,
  Droplets,
  Thermometer,
  ShieldCheck,
  Truck,
  Sparkles,
  Check,
  Plus,
  Minus,
  MapPin,
  ChevronDown,
  Info,
  Calendar,
} from "lucide-react";
import { Plant } from "@/types";
import { formatPrice } from "@/lib/utils";
import { useCartStore } from "@/store/cart-store";
import { useWishlistStore } from "@/store/wishlist-store";
import { Viewer3DWrapper } from "@/components/3d/Viewer3DWrapper";

interface ProductDetailsClientProps {
  plant: Plant;
}

const POT_COLORS = [
  { name: "Terracotta Matte", hex: "#D97746" },
  { name: "Ivory Ceramic", hex: "#F2EFE8" },
  { name: "Charcoal Basalt", hex: "#2B2B2B" },
  { name: "Forest Glaze", hex: "#285B43" },
];

export function ProductDetailsClient({ plant }: ProductDetailsClientProps) {
  const addItem = useCartStore((state) => state.addItem);
  const toggleWishlist = useWishlistStore((state) => state.toggleWishlist);
  const isInWishlist = useWishlistStore((state) => state.isInWishlist(plant.id));

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [is3DMode, setIs3DMode] = useState(plant.has3DModel);
  const [selectedPot, setSelectedPot] = useState(POT_COLORS[0].name);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [pincode, setPincode] = useState("");
  const [pincodeStatus, setPincodeStatus] = useState<"idle" | "checking" | "serviceable" | "invalid">("idle");
  const [openAccordion, setOpenAccordion] = useState<string>("watering");

  const currentPrice = plant.discountPrice ?? plant.price;
  const isDiscounted = plant.discountPrice && plant.discountPrice < plant.price;
  const savings = isDiscounted ? plant.price - plant.discountPrice! : 0;

  const images = plant.images.length > 0 ? plant.images : [
    { id: "img-0", plantId: plant.id, url: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&w=1000&q=80", altText: plant.name, isPrimary: true, order: 0 }
  ];

  const handleAddToCart = () => {
    addItem(plant, quantity, selectedPot);
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  };

  const handlePincodeCheck = (e: React.FormEvent) => {
    e.preventDefault();
    if (pincode.trim().length === 6 && /^\d+$/.test(pincode.trim())) {
      setPincodeStatus("checking");
      setTimeout(() => setPincodeStatus("serviceable"), 400);
    } else {
      setPincodeStatus("invalid");
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
      {/* Left Column: Visual Media (Image Gallery / 3D Viewer) */}
      <div className="lg:col-span-7 space-y-4">
        {/* Main Display Area */}
        <div className="relative rounded-3xl overflow-hidden bg-white border border-sage-200 shadow-sm">
          {is3DMode ? (
            <div className="w-full">
              <Viewer3DWrapper
                modelType={plant.modelType}
                model3DUrl={plant.model3DUrl}
                fallbackImageUrl={images[activeImageIndex]?.url || images[0].url}
                plantName={plant.name}
              />
            </div>
          ) : (
            <div className="relative w-full h-[450px] sm:h-[540px] bg-sage-50">
              <Image
                src={images[activeImageIndex]?.url || images[0].url}
                alt={images[activeImageIndex]?.altText || plant.name}
                fill
                priority
                className="object-cover"
              />
            </div>
          )}

          {/* Toggle between 3D Model and High-Res Photography */}
          {plant.has3DModel && (
            <button
              type="button"
              onClick={() => setIs3DMode(!is3DMode)}
              className="absolute top-4 right-4 z-20 px-3.5 py-1.5 rounded-full bg-forest-900/90 backdrop-blur-md text-ivory text-xs font-semibold hover:bg-forest-800 transition-all shadow-md flex items-center gap-1.5 border border-gold-400/20"
            >
              <Rotate3d className="w-3.5 h-3.5 text-gold-400" />
              <span>{is3DMode ? "View Photos" : "Switch to 3D Orbit"}</span>
            </button>
          )}

          {/* Wishlist Button */}
          <button
            type="button"
            onClick={() => toggleWishlist(plant)}
            className="absolute top-4 left-4 z-20 w-9 h-9 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center text-charcoal hover:text-red-600 transition-all shadow-sm"
            aria-label="Save to Wishlist"
          >
            <Heart
              className={`w-4 h-4 ${
                isInWishlist ? "fill-red-500 text-red-500" : "text-charcoal-700"
              }`}
            />
          </button>
        </div>

        {/* Thumbnail Selector */}
        {images.length > 1 && (
          <div className="flex items-center gap-3 overflow-x-auto pb-2">
            {images.map((img, idx) => (
              <button
                key={img.id}
                type="button"
                onClick={() => {
                  setActiveImageIndex(idx);
                  setIs3DMode(false);
                }}
                className={`relative w-20 h-20 rounded-xl overflow-hidden border-2 transition-all flex-shrink-0 ${
                  !is3DMode && activeImageIndex === idx
                    ? "border-forest-900 scale-95 shadow-sm"
                    : "border-transparent opacity-75 hover:opacity-100"
                }`}
              >
                <Image src={img.url} alt={img.altText || ""} fill className="object-cover" />
              </button>
            ))}

            {plant.has3DModel && (
              <button
                type="button"
                onClick={() => setIs3DMode(true)}
                className={`w-20 h-20 rounded-xl border-2 flex flex-col items-center justify-center text-[10px] font-semibold gap-1 bg-sage-50 text-forest-900 flex-shrink-0 transition-all ${
                  is3DMode ? "border-forest-900 scale-95" : "border-sage-200"
                }`}
              >
                <Rotate3d className="w-5 h-5 text-gold-500" />
                <span>3D View</span>
              </button>
            )}
          </div>
        )}
      </div>

      {/* Right Column: Product Overview, Specs, & Purchasing */}
      <div className="lg:col-span-5 space-y-6">
        <div>
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs uppercase tracking-widest text-gold-600 font-semibold">
              {plant.category?.name ?? "Indoor Plants"}
            </span>
            <span
              className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                plant.stock > 0
                  ? "bg-green-100 text-green-800"
                  : "bg-red-100 text-red-800"
              }`}
            >
              {plant.stock > 0 ? `In Stock (${plant.stock} ready)` : "Sold Out"}
            </span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-forest-950">
            {plant.name}
          </h1>
          <p className="font-serif text-sm italic text-muted-foreground mt-0.5">
            {plant.botanicalName}
          </p>

          <div className="mt-2.5 flex items-center gap-3 text-xs">
            <div className="flex items-center text-gold-500 font-bold">
              <span>★ {plant.rating.toFixed(1)}</span>
            </div>
            <span className="text-muted-foreground">({plant.reviewsCount} customer reviews)</span>
            <span className="text-sage-300">•</span>
            <span className="text-forest-800 font-medium">SKU: {plant.sku}</span>
          </div>
        </div>

        {/* Pricing */}
        <div className="p-4 rounded-2xl bg-white border border-sage-200/80 flex items-baseline justify-between shadow-xs">
          <div>
            <div className="flex items-baseline gap-2.5">
              <span className="font-serif text-3xl font-bold text-forest-950">
                {formatPrice(currentPrice)}
              </span>
              {isDiscounted && (
                <span className="text-sm text-muted-foreground line-through">
                  {formatPrice(plant.price)}
                </span>
              )}
            </div>
            <p className="text-[11px] text-muted-foreground mt-0.5">
              Includes acclimated plant, organic nursery medium, & pot.
            </p>
          </div>

          {isDiscounted && (
            <span className="px-2.5 py-1 rounded-full bg-gold-100 text-gold-800 font-bold text-xs">
              Save {formatPrice(savings)}
            </span>
          )}
        </div>

        {/* Description */}
        <p className="text-sm text-charcoal-700 leading-relaxed">
          {plant.description}
        </p>

        {/* Pot Color Finish Selector */}
        <div>
          <label className="block text-xs font-bold text-forest-950 uppercase tracking-wider mb-2.5">
            Hand-Crafted Ceramic Pot: <span className="font-medium text-forest-700">{selectedPot}</span>
          </label>
          <div className="flex items-center gap-3">
            {POT_COLORS.map((pot) => (
              <button
                key={pot.name}
                type="button"
                onClick={() => setSelectedPot(pot.name)}
                className={`flex items-center gap-2 px-3 py-2 rounded-xl border text-xs font-medium transition-all ${
                  selectedPot === pot.name
                    ? "border-forest-900 bg-forest-50/50 shadow-xs ring-1 ring-forest-900"
                    : "border-sage-200 hover:bg-white text-charcoal"
                }`}
              >
                <span
                  className="w-3.5 h-3.5 rounded-full border border-black/10 shadow-xs"
                  style={{ backgroundColor: pot.hex }}
                />
                <span>{pot.name.split(" ")[0]}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Quantity & Add to Cart Controls */}
        <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
          <div className="flex items-center border border-sage-300 rounded-xl bg-white p-1 w-fit">
            <button
              type="button"
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="p-2 text-charcoal hover:bg-sage-50 rounded-lg transition-colors"
              aria-label="Decrease quantity"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span className="px-4 text-sm font-bold text-forest-950">{quantity}</span>
            <button
              type="button"
              onClick={() => setQuantity(Math.min(plant.stock, quantity + 1))}
              className="p-2 text-charcoal hover:bg-sage-50 rounded-lg transition-colors"
              aria-label="Increase quantity"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>

          <button
            type="button"
            onClick={handleAddToCart}
            disabled={plant.stock === 0}
            className={`flex-1 py-3.5 px-6 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 shadow-md transition-all ${
              added
                ? "bg-forest-700 text-ivory"
                : plant.stock === 0
                ? "bg-sage-200 text-muted-foreground cursor-not-allowed"
                : "bg-forest-900 text-ivory hover:bg-forest-800 hover:shadow-lg active:scale-98"
            }`}
          >
            {added ? (
              <>
                <Check className="w-4 h-4 text-gold-400" />
                <span>Added to Sanctuary Cart</span>
              </>
            ) : plant.stock === 0 ? (
              <span>Currently Sold Out</span>
            ) : (
              <>
                <ShoppingBag className="w-4 h-4" />
                <span>Add to Cart • {formatPrice(currentPrice * quantity)}</span>
              </>
            )}
          </button>
        </div>

        {/* Pincode Delivery Availability Checker */}
        <div className="p-4 rounded-2xl bg-white border border-sage-200/80 space-y-2">
          <div className="flex items-center gap-2 text-xs font-semibold text-forest-950">
            <MapPin className="w-4 h-4 text-forest-700" />
            <span>Check Botanical Transit Serviceability</span>
          </div>

          <form onSubmit={handlePincodeCheck} className="flex gap-2">
            <input
              type="text"
              maxLength={6}
              value={pincode}
              onChange={(e) => setPincode(e.target.value)}
              placeholder="Enter 6-digit Pincode (e.g. 560001)"
              className="flex-1 px-3 py-2 text-xs rounded-xl border border-sage-200 bg-ivory/50 focus:outline-none focus:ring-1 focus:ring-forest-800"
            />
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-forest-900 text-ivory text-xs font-semibold hover:bg-forest-800"
            >
              Verify
            </button>
          </form>

          {pincodeStatus === "serviceable" && (
            <p className="text-xs text-green-700 flex items-center gap-1.5 font-medium pt-1">
              <Check className="w-3.5 h-3.5" />
              <span>Serviceable: Express delivery available within 2-4 business days.</span>
            </p>
          )}
          {pincodeStatus === "invalid" && (
            <p className="text-xs text-red-600 pt-1">
              Please enter a valid 6-digit Indian postal code.
            </p>
          )}
        </div>

        {/* Quick Highlights Metrics Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-2">
          <div className="p-3 rounded-xl bg-sage-50/70 border border-sage-200/60 text-center">
            <Sun className="w-4 h-4 text-gold-500 mx-auto mb-1" />
            <p className="text-[10px] text-muted-foreground uppercase font-medium">Sunlight</p>
            <p className="text-xs font-bold text-forest-950 capitalize">
              {plant.sunlight.replace("_", " ").toLowerCase()}
            </p>
          </div>

          <div className="p-3 rounded-xl bg-sage-50/70 border border-sage-200/60 text-center">
            <Droplets className="w-4 h-4 text-forest-600 mx-auto mb-1" />
            <p className="text-[10px] text-muted-foreground uppercase font-medium">Watering</p>
            <p className="text-xs font-bold text-forest-950">
              Every {plant.careGuide?.wateringFrequencyDays ?? 7}d
            </p>
          </div>

          <div className="p-3 rounded-xl bg-sage-50/70 border border-sage-200/60 text-center">
            <ShieldCheck className="w-4 h-4 text-forest-700 mx-auto mb-1" />
            <p className="text-[10px] text-muted-foreground uppercase font-medium">Pet Safe</p>
            <p className="text-xs font-bold text-forest-950">
              {plant.isPetFriendly ? "Yes (Safe)" : "Caution (Toxic)"}
            </p>
          </div>

          <div className="p-3 rounded-xl bg-sage-50/70 border border-sage-200/60 text-center">
            <Thermometer className="w-4 h-4 text-gold-600 mx-auto mb-1" />
            <p className="text-[10px] text-muted-foreground uppercase font-medium">Difficulty</p>
            <p className="text-xs font-bold text-forest-950 capitalize">
              {plant.difficulty.toLowerCase()}
            </p>
          </div>
        </div>

        {/* Botanical Care Guide Accordion */}
        {plant.careGuide && (
          <div className="border-t border-sage-200 pt-6 space-y-3">
            <h3 className="font-serif text-lg font-bold text-forest-950">
              Botanical Care & Horticultural Guide
            </h3>

            {[
              {
                id: "watering",
                title: "Watering Ritual",
                content: plant.careGuide.wateringInstructions,
                frequency: `Frequency: Every ${plant.careGuide.wateringFrequencyDays} days`,
              },
              {
                id: "sunlight",
                title: "Sunlight & Exposure",
                content: plant.careGuide.sunlightText,
                frequency: `Placement: ${plant.suitablePlacements.join(", ")}`,
              },
              {
                id: "soil",
                title: "Soil & Temperature",
                content: `Soil Formulation: ${plant.careGuide.soilType}. Optimal Temperature: ${plant.careGuide.temperatureRange}. Ambient Humidity: ${plant.careGuide.humidityRequirements}.`,
                frequency: `Repotting: Every ${plant.careGuide.repottingFrequencyMonths} months`,
              },
              {
                id: "troubleshooting",
                title: "Common Plant Signals & Diagnosis",
                content: plant.careGuide.commonProblems,
                frequency: `Toxicity: ${plant.careGuide.toxicityInfo}`,
              },
            ].map((section) => {
              const isOpen = openAccordion === section.id;
              return (
                <div
                  key={section.id}
                  className="rounded-xl border border-sage-200 overflow-hidden bg-white"
                >
                  <button
                    type="button"
                    onClick={() => setOpenAccordion(isOpen ? "" : section.id)}
                    className="w-full p-4 text-left flex items-center justify-between text-xs font-bold text-forest-950 hover:bg-sage-50 transition-colors"
                  >
                    <span>{section.title}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-forest-700 transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-4 pb-4 text-xs text-charcoal-700 space-y-2 border-t border-sage-100 pt-3">
                      <p className="leading-relaxed">{section.content}</p>
                      <p className="text-[11px] font-semibold text-forest-800 bg-sage-50 p-2 rounded-lg">
                        {section.frequency}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export default ProductDetailsClient;

