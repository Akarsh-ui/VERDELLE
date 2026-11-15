"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Heart, Trash2, ShoppingBag, ArrowRight, Sparkles } from "lucide-react";
import { useWishlistStore } from "@/store/wishlist-store";
import { useCartStore } from "@/store/cart-store";
import { formatPrice } from "@/lib/utils";

export default function WishlistPage() {
  const { items, removeItem, clearWishlist } = useWishlistStore();
  const addItem = useCartStore((state) => state.addItem);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center bg-ivory">
        <Sparkles className="w-6 h-6 text-gold-500 animate-spin" />
      </div>
    );
  }

  return (
    <div className="bg-ivory min-h-screen py-12 sm:py-16">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-10 pb-6 border-b border-sage-200">
          <div>
            <p className="text-xs uppercase tracking-widest text-gold-600 font-semibold mb-1">
              Personal Botanical Curation
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-forest-950">
              Saved Wishlist ({items.length})
            </h1>
          </div>
          {items.length > 0 && (
            <button
              type="button"
              onClick={clearWishlist}
              className="mt-4 sm:mt-0 text-xs font-semibold text-muted-foreground hover:text-red-600 transition-colors"
            >
              Clear Wishlist
            </button>
          )}
        </div>

        {items.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 sm:p-16 text-center border border-sage-200/80 shadow-xs max-w-lg mx-auto">
            <div className="w-16 h-16 rounded-full bg-sage-100 flex items-center justify-center text-forest-700 mx-auto mb-4">
              <Heart className="w-8 h-8 opacity-70" />
            </div>
            <h2 className="font-serif text-2xl font-bold text-forest-950">
              Your Wishlist is Empty
            </h2>
            <p className="text-xs text-muted-foreground mt-2 leading-relaxed">
              Explore our architectural indoor plants, rare tropical specimens, and air-purifiers, and tap the heart icon to save your favorites.
            </p>
            <Link
              href="/shop"
              className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-forest-900 text-ivory text-xs font-semibold hover:bg-forest-800 transition-colors shadow-md"
            >
              <span>Discover Plants</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {items.map((plant) => {
              const currentPrice = plant.discountPrice ?? plant.price;
              const primaryImage =
                plant.images.find((img) => img.isPrimary)?.url ||
                plant.images[0]?.url ||
                "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&w=800&q=80";

              return (
                <div
                  key={plant.id}
                  className="bg-white rounded-2xl overflow-hidden border border-sage-200/70 shadow-xs hover:shadow-lg transition-all flex flex-col justify-between"
                >
                  <Link href={`/shop/${plant.slug}`} className="block relative aspect-square bg-sage-50">
                    <Image src={primaryImage} alt={plant.name} fill className="object-cover" />
                    <button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        removeItem(plant.id);
                      }}
                      className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center text-charcoal hover:text-red-600 transition-colors shadow-sm"
                      title="Remove from wishlist"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </Link>

                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-[11px] font-sans italic text-muted-foreground line-clamp-1 mb-0.5">
                        {plant.botanicalName}
                      </p>
                      <Link href={`/shop/${plant.slug}`}>
                        <h3 className="font-serif text-base font-bold text-forest-900 hover:text-forest-700 line-clamp-1">
                          {plant.name}
                        </h3>
                      </Link>
                      <p className="font-serif text-sm font-bold text-forest-950 mt-2">
                        {formatPrice(currentPrice)}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => addItem(plant, 1, "Terracotta")}
                      className="mt-4 w-full py-2.5 px-3 rounded-xl bg-forest-900 text-ivory text-xs font-semibold hover:bg-forest-800 transition-colors flex items-center justify-center gap-1.5"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>Move to Cart</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

