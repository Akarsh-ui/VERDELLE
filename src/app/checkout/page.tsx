import React from "react";
import { Metadata } from "next";
import { CheckoutClient } from "@/features/checkout/CheckoutClient";

export const metadata: Metadata = {
  title: "Botanical Checkout | VERDÉLLE Nursery",
  description: "Complete your botanical order with secure payment and insured plant crating.",
};

export default function CheckoutPage() {
  return (
    <div className="bg-ivory min-h-screen py-10 sm:py-16">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center sm:text-left">
          <p className="text-xs uppercase tracking-widest text-gold-600 font-semibold mb-1">
            Order Sanctuary
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-forest-950">
            Botanical Checkout
          </h1>
          <p className="text-xs text-muted-foreground mt-1">
            Carefully inspected, moisture-balanced, and delivered in sustainable transit crates.
          </p>
        </div>

        <CheckoutClient />
      </div>
    </div>
  );
}

