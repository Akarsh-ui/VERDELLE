"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight, Sparkles, ShieldCheck } from "lucide-react";
import { useCartStore } from "@/store/cart-store";
import { formatPrice } from "@/lib/utils";

export function CartDrawer() {
  const router = useRouter();
  const {
    items,
    isOpen,
    closeCart,
    removeItem,
    updateQuantity,
    getSubtotal,
    getTotalItems,
  } = useCartStore();

  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const subtotal = getSubtotal();
  const totalItems = getTotalItems();
  const freeShippingThreshold = 2499;
  const progressPercent = Math.min(100, Math.round((subtotal / freeShippingThreshold) * 100));
  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - subtotal);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="absolute inset-0 bg-charcoal-950/60 backdrop-blur-xs transition-opacity"
          />

          <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.3, ease: "easeOut" }}
              className="w-screen max-w-md bg-ivory flex flex-col shadow-2xl border-l border-sage-200/50"
            >
              {/* Header */}
              <div className="p-6 bg-white border-b border-sage-200/50 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <ShoppingBag className="w-5 h-5 text-forest-900" />
                  <h2 className="font-serif text-xl font-bold text-forest-900">
                    Your Botanical Cart ({totalItems})
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={closeCart}
                  className="p-1 rounded-full text-charcoal hover:bg-sage-100 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Free Shipping Progress Indicator */}
              <div className="bg-forest-50 p-4 border-b border-sage-200/60">
                <div className="flex items-center justify-between text-xs text-forest-900 mb-1.5 font-medium">
                  {remainingForFreeShipping === 0 ? (
                    <span className="flex items-center gap-1.5 text-forest-800 font-semibold">
                      <Sparkles className="w-3.5 h-3.5 text-gold-500" />
                      Congratulations! You unlocked Free Botanical Delivery
                    </span>
                  ) : (
                    <span>
                      Add <strong className="text-forest-950">{formatPrice(remainingForFreeShipping)}</strong> more for Free Delivery
                    </span>
                  )}
                  <span>{progressPercent}%</span>
                </div>
                <div className="w-full bg-sage-200/70 rounded-full h-1.5 overflow-hidden">
                  <div
                    className="bg-forest-700 h-1.5 rounded-full transition-all duration-500"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>

              {/* Cart Items List */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {items.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center py-12">
                    <div className="w-16 h-16 rounded-full bg-sage-100 flex items-center justify-center text-forest-700 mb-4">
                      <ShoppingBag className="w-8 h-8 opacity-70" />
                    </div>
                    <h3 className="font-serif text-lg font-bold text-forest-900">
                      Your cart is blooming empty
                    </h3>
                    <p className="text-xs text-muted-foreground mt-1 max-w-xs">
                      Discover our thoughtfully curated living plants to bring freshness into your spaces.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        closeCart();
                        router.push("/shop");
                      }}
                      className="mt-6 px-6 py-2.5 rounded-full bg-forest-900 text-ivory text-xs font-semibold hover:bg-forest-800 transition-colors"
                    >
                      Explore Living Collection
                    </button>
                  </div>
                ) : (
                  items.map((item) => {
                    const price = item.plant.discountPrice ?? item.plant.price;
                    const primaryImage =
                      item.plant.images.find((img) => img.isPrimary)?.url ||
                      item.plant.images[0]?.url ||
                      "/placeholder-plant.jpg";

                    return (
                      <div
                        key={`${item.plant.id}-${item.selectedPotColor}`}
                        className="flex gap-4 p-3 bg-white rounded-xl border border-sage-200/60 shadow-xs"
                      >
                        <div className="relative w-20 h-20 rounded-lg overflow-hidden bg-sage-50 flex-shrink-0">
                          <Image
                            src={primaryImage}
                            alt={item.plant.name}
                            fill
                            className="object-cover"
                          />
                        </div>

                        <div className="flex-1 flex flex-col justify-between">
                          <div>
                            <div className="flex items-start justify-between">
                              <Link
                                href={`/shop/${item.plant.slug}`}
                                onClick={closeCart}
                                className="font-serif text-sm font-semibold text-forest-900 hover:text-forest-700 line-clamp-1"
                              >
                                {item.plant.name}
                              </Link>
                              <button
                                type="button"
                                onClick={() => removeItem(item.plant.id)}
                                className="text-muted-foreground hover:text-red-600 transition-colors p-0.5"
                                aria-label="Remove item"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                            <p className="text-[11px] text-muted-foreground">
                              Pot: {item.selectedPotColor}
                            </p>
                            <p className="text-xs font-semibold text-forest-900 mt-1">
                              {formatPrice(price)}
                            </p>
                          </div>

                          <div className="flex items-center justify-between mt-2 pt-1 border-t border-sage-100">
                            <div className="flex items-center border border-sage-200 rounded-lg">
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.plant.id, item.quantity - 1)}
                                className="p-1 text-charcoal hover:bg-sage-50 rounded-l-lg transition-colors"
                                aria-label="Decrease quantity"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="px-2.5 text-xs font-semibold text-charcoal">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.plant.id, item.quantity + 1)}
                                className="p-1 text-charcoal hover:bg-sage-50 rounded-r-lg transition-colors"
                                aria-label="Increase quantity"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>

                            <span className="text-xs font-bold text-forest-900">
                              {formatPrice(price * item.quantity)}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>

              {/* Footer / Checkout */}
              {items.length > 0 && (
                <div className="p-6 bg-white border-t border-sage-200/60 space-y-4">
                  <div className="space-y-1.5 text-xs">
                    <div className="flex justify-between text-muted-foreground">
                      <span>Subtotal</span>
                      <span className="font-medium text-charcoal">{formatPrice(subtotal)}</span>
                    </div>
                    <div className="flex justify-between text-muted-foreground">
                      <span>Botanical Safe Crating</span>
                      <span className="text-forest-700 font-medium">Complimentary</span>
                    </div>
                    <div className="flex justify-between text-muted-foreground">
                      <span>Delivery</span>
                      <span>
                        {remainingForFreeShipping === 0 ? (
                          <span className="text-forest-800 font-semibold">FREE</span>
                        ) : (
                          <span>₹149 (or ₹0 above ₹2,499)</span>
                        )}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm font-bold text-forest-950 pt-2 border-t border-sage-100">
                      <span>Estimated Total</span>
                      <span>
                        {formatPrice(subtotal + (remainingForFreeShipping === 0 ? 0 : 149))}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      closeCart();
                      router.push("/checkout");
                    }}
                    className="w-full py-3.5 px-4 rounded-xl bg-forest-900 text-ivory font-semibold text-sm hover:bg-forest-800 transition-colors shadow-md flex items-center justify-center gap-2 group"
                  >
                    <span>Proceed to Botanical Checkout</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>

                  <div className="flex items-center justify-center gap-2 text-[11px] text-muted-foreground">
                    <ShieldCheck className="w-3.5 h-3.5 text-forest-700" />
                    <span>30-Day Plant Guarantee & Safe Nursery Delivery</span>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
}

