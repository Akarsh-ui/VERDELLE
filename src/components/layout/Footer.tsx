"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Sprout, ShieldCheck, Truck, RefreshCw, Send, CheckCircle2 } from "lucide-react";

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim() && email.includes("@")) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <footer className="bg-forest-900 text-ivory pt-16 pb-12 border-t border-forest-800">
      {/* Value Badges Banner */}
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-12 border-b border-forest-800/80">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          <div className="flex items-center gap-4 justify-center md:justify-start">
            <div className="w-12 h-12 rounded-full bg-forest-800 flex items-center justify-center text-gold-400">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-serif font-semibold text-ivory text-base">
                30-Day Botanical Guarantee
              </h4>
              <p className="text-xs text-sage-300">
                Healthy plant promise with direct horticulturalist assistance.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 justify-center md:justify-start">
            <div className="w-12 h-12 rounded-full bg-forest-800 flex items-center justify-center text-gold-400">
              <Truck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-serif font-semibold text-ivory text-base">
                Eco-Conscious Plant Crating
              </h4>
              <p className="text-xs text-sage-300">
                100% recyclable transit boxing engineered for zero leaf damage.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 justify-center md:justify-start">
            <div className="w-12 h-12 rounded-full bg-forest-800 flex items-center justify-center text-gold-400">
              <RefreshCw className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-serif font-semibold text-ivory text-base">
                Curated Nursery Direct
              </h4>
              <p className="text-xs text-sage-300">
                Sustainably acclimated from premier green sanctuaries to your door.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links & Newsletter */}
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand Info & Newsletter */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-gold-400/20 flex items-center justify-center text-gold-400">
                <Sprout className="w-5 h-5" />
              </div>
              <span className="font-serif text-2xl font-bold tracking-widest text-ivory">
                VERDÉLLE
              </span>
            </div>
            <p className="text-sm text-sage-300 italic">
              &quot;Where Nature Meets Living.&quot;
            </p>
            <p className="text-xs text-sage-200/80 leading-relaxed max-w-sm">
              Verdélle is an artisanal botanical lifestyle studio providing discerning plant enthusiasts with architectural indoor greenery, sustainable ceramic pottery, and intelligent plant care ecosystems.
            </p>

            <div className="pt-2">
              <h5 className="text-xs uppercase tracking-wider text-gold-300 font-semibold mb-2">
                Join the Verdélle Journal
              </h5>
              <p className="text-xs text-sage-300 mb-3">
                Receive weekly seasonal care calendars, early botanical drops, and interior styling guides.
              </p>

              {subscribed ? (
                <div className="flex items-center gap-2 p-3 bg-forest-800 rounded-xl text-sage-200 text-xs">
                  <CheckCircle2 className="w-4 h-4 text-gold-400" />
                  <span>Welcome to our botanical community! Check your inbox soon.</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex gap-2 max-w-sm">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    required
                    className="flex-1 px-4 py-2 text-xs rounded-xl bg-forest-800/90 border border-forest-700 text-ivory placeholder-sage-400 focus:outline-none focus:ring-1 focus:ring-gold-400"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-gold-400 text-forest-950 font-semibold text-xs hover:bg-gold-300 transition-colors flex items-center gap-1.5"
                  >
                    <span>Subscribe</span>
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Column 1: Shop Collections */}
          <div>
            <h5 className="font-serif text-sm font-semibold text-ivory mb-4 tracking-wide uppercase">
              Shop Collections
            </h5>
            <ul className="space-y-2.5 text-xs text-sage-300">
              <li>
                <Link href="/categories/indoor-plants" className="hover:text-gold-300 transition-colors">
                  Indoor Sanctuary Plants
                </Link>
              </li>
              <li>
                <Link href="/categories/low-maintenance" className="hover:text-gold-300 transition-colors">
                  Low-Maintenance Plants
                </Link>
              </li>
              <li>
                <Link href="/categories/pet-friendly" className="hover:text-gold-300 transition-colors">
                  Pet-Safe Foliage
                </Link>
              </li>
              <li>
                <Link href="/categories/air-purifying" className="hover:text-gold-300 transition-colors">
                  Air-Purifying Botanical Greens
                </Link>
              </li>
              <li>
                <Link href="/categories/succulents" className="hover:text-gold-300 transition-colors">
                  Architectural Succulents
                </Link>
              </li>
              <li>
                <Link href="/categories/flowering-plants" className="hover:text-gold-300 transition-colors">
                  Flowering Specimens
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 2: Experiences */}
          <div>
            <h5 className="font-serif text-sm font-semibold text-ivory mb-4 tracking-wide uppercase">
              Experiences
            </h5>
            <ul className="space-y-2.5 text-xs text-sage-300">
              <li>
                <Link href="/plant-finder" className="hover:text-gold-300 transition-colors flex items-center gap-1.5">
                  <span>Smart Plant Finder</span>
                  <span className="text-[9px] bg-gold-400/20 text-gold-300 px-1.5 py-0.5 rounded">AI</span>
                </Link>
              </li>
              <li>
                <Link href="/care" className="hover:text-gold-300 transition-colors">
                  Botanical Care Guides
                </Link>
              </li>
              <li>
                <Link href="/garden" className="hover:text-gold-300 transition-colors">
                  My Verdélle Garden
                </Link>
              </li>
              <li>
                <Link href="/shop" className="hover:text-gold-300 transition-colors">
                  Full Botanical Catalog
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-gold-300 transition-colors">
                  Our Nursery Story
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Customer Care */}
          <div>
            <h5 className="font-serif text-sm font-semibold text-ivory mb-4 tracking-wide uppercase">
              Customer Sanctuary
            </h5>
            <ul className="space-y-2.5 text-xs text-sage-300">
              <li>
                <Link href="/orders" className="hover:text-gold-300 transition-colors">
                  Track Delivery
                </Link>
              </li>
              <li>
                <Link href="/shipping-policy" className="hover:text-gold-300 transition-colors">
                  Botanical Shipping Policy
                </Link>
              </li>
              <li>
                <Link href="/guarantee" className="hover:text-gold-300 transition-colors">
                  30-Day Health Guarantee
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-gold-300 transition-colors">
                  Horticulturalist Support
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-gold-300 transition-colors">
                  Privacy & Terms
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8 border-t border-forest-800 text-xs text-sage-400/70 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p>© {new Date().getFullYear()} VERDÉLLE Botanical Lifestyle Co. All rights reserved.</p>
        <div className="flex items-center gap-6">
          <span>Bangalore • Mumbai • Delhi</span>
          <span className="text-gold-400/80">Cultivated with Passion & Nature</span>
        </div>
      </div>
    </footer>
  );
}

