"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Heart, ShoppingBag, Rotate3d, ShieldCheck, Sun, Droplets, Check } from "lucide-react";
import { Plant } from "@/types";
import { formatPrice } from "@/lib/utils";
import { useCartStore } from "@/store/cart-store";
import { useWishlistStore } from "@/store/wishlist-store";

interface PlantCardProps {
  plant: Plant;
}

export function PlantCard({ plant }: PlantCardProps) {
  const addItem = useCartStore((state) => state.addItem);
  const toggleWishlist = useWishlistStore((state) => state.toggleWishlist);
  const isInWishlist = useWishlistStore((state) => state.isInWishlist(plant.id));

  const [addedAnimation, setAddedAnimation] = useState(false);

  const primaryImage =
    plant.images.find((img) => img.isPrimary)?.url ||
    plant.images[0]?.url ||
    "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&w=800&q=80";

  const currentPrice = plant.discountPrice ?? plant.price;
  const isDiscounted = plant.discountPrice && plant.discountPrice < plant.price;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(plant, 1, "Terracotta");
    setAddedAnimation(true);
    setTimeout(() => setAddedAnimation(false), 1400);
  };

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(plant);
  };

  return (
    <div className="group relative bg-white rounded-2xl overflow-hidden border border-sage-200/70 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between">
      {/* Image Container with Badges */}
      <Link href={`/shop/${plant.slug}`} className="block relative aspect-square overflow-hidden bg-sage-50">
        <Image
          src={primaryImage}
          alt={plant.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          {plant.isBestSeller && (
            <span className="px-2.5 py-1 rounded-full bg-forest-900 text-ivory text-[10px] font-bold tracking-wider uppercase shadow-sm">
              Best Seller
            </span>
          )}
          {plant.has3DModel && (
            <span className="px-2 py-0.5 rounded-full bg-white/90 backdrop-blur-md text-forest-900 text-[10px] font-medium tracking-wide flex items-center gap-1 border border-sage-200 shadow-xs">
              <Rotate3d className="w-3 h-3 text-gold-500" />
              <span>3D Orbit</span>
            </span>
          )}
          {plant.isPetFriendly && (
            <span className="px-2 py-0.5 rounded-full bg-sage-100 text-forest-800 text-[10px] font-medium border border-sage-200/60 shadow-xs">
              Pet-Friendly
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          type="button"
          onClick={handleWishlistToggle}
          className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center text-charcoal hover:text-red-600 hover:scale-110 transition-all shadow-sm"
          aria-label="Save to Wishlist"
        >
          <Heart
            className={`w-4 h-4 ${
              isInWishlist ? "fill-red-500 text-red-500" : "text-charcoal-700"
            }`}
          />
        </button>

        {/* Subtle Quick Care Pill on Hover */}
        <div className="absolute bottom-2.5 left-2.5 right-2.5 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <div className="bg-white/90 backdrop-blur-md rounded-xl p-2 text-[10px] text-charcoal-700 flex items-center justify-around border border-sage-200/60 shadow-xs">
            <span className="flex items-center gap-1">
              <Sun className="w-3 h-3 text-gold-500" />
              {plant.sunlight === "LOW_LIGHT"
                ? "Low Light"
                : plant.sunlight === "DIRECT"
                ? "Direct Sun"
                : "Indirect"}
            </span>
            <span className="w-px h-3 bg-sage-200" />
            <span className="flex items-center gap-1">
              <Droplets className="w-3 h-3 text-forest-600" />
              Every {plant.careGuide?.wateringFrequencyDays ?? 7}d
            </span>
          </div>
        </div>
      </Link>

      {/* Card Content */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          <p className="text-[11px] font-sans italic text-muted-foreground line-clamp-1 mb-0.5">
            {plant.botanicalName}
          </p>
          <Link href={`/shop/${plant.slug}`}>
            <h3 className="font-serif text-base font-bold text-forest-900 group-hover:text-forest-700 transition-colors line-clamp-1">
              {plant.name}
            </h3>
          </Link>
          <div className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
            <span className="text-gold-500 font-bold">★ {plant.rating.toFixed(1)}</span>
            <span>({plant.reviewsCount})</span>
            <span className="text-sage-300">•</span>
            <span className="text-forest-800 capitalize font-medium">{plant.difficulty.toLowerCase()} care</span>
          </div>
        </div>

        {/* Price & Add to Cart */}
        <div className="mt-4 pt-3 border-t border-sage-100 flex items-center justify-between">
          <div className="flex flex-col">
            <div className="flex items-baseline gap-1.5">
              <span className="font-serif text-base font-bold text-forest-950">
                {formatPrice(currentPrice)}
              </span>
              {isDiscounted && (
                <span className="text-xs text-muted-foreground line-through">
                  {formatPrice(plant.price)}
                </span>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={handleAddToCart}
            disabled={plant.stock === 0}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all shadow-xs ${
              addedAnimation
                ? "bg-forest-700 text-ivory"
                : plant.stock === 0
                ? "bg-sage-100 text-muted-foreground cursor-not-allowed"
                : "bg-forest-900 hover:bg-forest-800 text-ivory active:scale-95"
            }`}
          >
            {addedAnimation ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>Added</span>
              </>
            ) : plant.stock === 0 ? (
              <span>Sold Out</span>
            ) : (
              <>
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>Add</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

export default PlantCard;

