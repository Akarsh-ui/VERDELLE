import React from "react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy & Terms of Botanical Service | VERDÉLLE",
};

export default function PrivacyPage() {
  return (
    <div className="bg-ivory min-h-screen py-12 sm:py-20">
      <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-forest-950">
          Privacy Policy & Terms
        </h1>

        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-sage-200/80 shadow-xs space-y-6 text-xs text-charcoal-700 leading-relaxed">
          <p>
            At VERDÉLLE, we honor the privacy of your botanical sanctuaries. We collect essential information strictly required to coordinate climate-controlled plant delivery, facilitate secure payment verification via Razorpay, and schedule customized plant care reminders.
          </p>

          <h3 className="font-serif font-bold text-base text-forest-950">
            Payment Security
          </h3>
          <p>
            All online transactions are processed through tokenized, PCI-DSS compliant Razorpay infrastructure. VERDÉLLE does not store or process raw debit or credit card details on internal servers.
          </p>

          <h3 className="font-serif font-bold text-base text-forest-950">
            Botanical Guarantee Terms
          </h3>
          <p>
            All living specimens are backed by our 30-Day Root-to-Leaf Guarantee. Customers must provide reasonable care in accordance with our species-specific guides to qualify for free replacement.
          </p>
        </div>
      </div>
    </div>
  );
}

