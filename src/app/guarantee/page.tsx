import React from "react";
import { Metadata } from "next";
import { ShieldCheck, CheckCircle2, ArrowRight } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "30-Day Botanical Health Guarantee | VERDÉLLE",
};

export default function GuaranteePage() {
  return (
    <div className="bg-ivory min-h-screen py-12 sm:py-20">
      <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center">
          <div className="w-12 h-12 rounded-full bg-forest-900 text-ivory flex items-center justify-center mx-auto mb-3">
            <ShieldCheck className="w-6 h-6 text-gold-400" />
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-forest-950">
            The Verdélle 30-Day Living Promise
          </h1>
          <p className="text-xs text-muted-foreground mt-2 max-w-lg mx-auto">
            We understand that bringing living plants into your home requires trust. Here is our unwavering commitment to your green sanctuary.
          </p>
        </div>

        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-sage-200/80 shadow-xs space-y-6 text-xs text-charcoal-700 leading-relaxed">
          <h2 className="font-serif text-xl font-bold text-forest-950">
            What Our Guarantee Covers
          </h2>
          <div className="space-y-3">
            {[
              "Transit shock: Any plant experiencing severe wilting or broken stems upon unboxing is replaced immediately.",
              "Root health: All specimens are certified free of root rot and harmful agricultural pests prior to departure.",
              "30-Day botanical health: If your plant fails to thrive within 30 days while following our care guide, our certified horticulturalists provide custom treatment or a healthy replacement.",
            ].map((text, idx) => (
              <div key={idx} className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-forest-700 flex-shrink-0 mt-0.5" />
                <span>{text}</span>
              </div>
            ))}
          </div>

          <div className="pt-6 border-t border-sage-100 flex items-center justify-between">
            <p className="font-semibold text-forest-900">
              Need assistance with an existing plant?
            </p>
            <Link
              href="/contact"
              className="px-5 py-2.5 rounded-full bg-forest-900 text-ivory text-xs font-semibold hover:bg-forest-800 transition-colors"
            >
              Contact Botanist Support
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

