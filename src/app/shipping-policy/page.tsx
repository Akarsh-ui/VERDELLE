import React from "react";
import { Metadata } from "next";
import { Truck, ShieldCheck, Box } from "lucide-react";

export const metadata: Metadata = {
  title: "Botanical Transit & Shipping Policy | VERDÉLLE",
};

export default function ShippingPolicyPage() {
  return (
    <div className="bg-ivory min-h-screen py-12 sm:py-20">
      <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center">
          <div className="w-12 h-12 rounded-full bg-forest-900 text-ivory flex items-center justify-center mx-auto mb-3">
            <Truck className="w-6 h-6 text-gold-400" />
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-forest-950">
            Botanical Shipping & Transit Crating
          </h1>
          <p className="text-xs text-muted-foreground mt-2 max-w-lg mx-auto">
            Live botanical transit requires specialized temperature buffering and moisture management.
          </p>
        </div>

        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-sage-200/80 shadow-xs space-y-6 text-xs text-charcoal-700 leading-relaxed">
          <h2 className="font-serif text-xl font-bold text-forest-950">
            Delivery Tiers & Timelines
          </h2>
          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-sage-50/70 border border-sage-200/50">
              <h3 className="font-serif font-bold text-sm text-forest-950">Standard Delivery (3–5 Days)</h3>
              <p className="mt-1">
                Complimentary for all orders exceeding ₹2,499. Otherwise a nominal ₹149 crating fee applies. Shipped in reinforced double-walled protective cartons.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-forest-50/70 border border-sage-200/50">
              <h3 className="font-serif font-bold text-sm text-forest-950">Express Climate-Controlled Transit (24–48 Hours)</h3>
              <p className="mt-1">
                Flat ₹299. Dispatched in temperature-buffered vehicles directly to priority metro zones including Bangalore, Mumbai, Delhi-NCR, Hyderabad, and Pune.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

