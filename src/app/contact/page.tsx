"use client";

import React, { useState } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle2, Sprout } from "lucide-react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-ivory min-h-screen py-12 sm:py-20">
      <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center">
          <div className="w-12 h-12 rounded-full bg-forest-900 text-ivory flex items-center justify-center mx-auto mb-3">
            <Sprout className="w-6 h-6 text-gold-400" />
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-forest-950">
            Horticultural Advisory & Support
          </h1>
          <p className="text-xs text-muted-foreground mt-2 max-w-md mx-auto">
            Our certified plant specialists are here to answer lighting queries, diagnose plant issues, or assist with orders.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-5 bg-forest-900 text-ivory p-8 rounded-3xl space-y-6">
            <h3 className="font-serif text-lg font-bold">Verdélle Studio</h3>
            <p className="text-xs text-sage-200 leading-relaxed">
              Drop by our botanical greenhouse or get in touch for custom commercial interior plant design.
            </p>

            <div className="space-y-4 pt-4 text-xs text-sage-300">
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-gold-400 flex-shrink-0" />
                <span>Indiranagar Botanical Sanctuary, Bangalore 560038</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-gold-400 flex-shrink-0" />
                <span>+91 80 4912 8800 (Mon–Sat 9AM–6PM)</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-gold-400 flex-shrink-0" />
                <span>care@verdelle.botanical</span>
              </div>
            </div>
          </div>

          <div className="md:col-span-7 bg-white p-8 rounded-3xl border border-sage-200/80 shadow-xs">
            {submitted ? (
              <div className="py-12 text-center space-y-3">
                <CheckCircle2 className="w-10 h-10 text-green-600 mx-auto" />
                <h3 className="font-serif text-xl font-bold text-forest-950">
                  Message Dispatched to Botanist Team
                </h3>
                <p className="text-xs text-muted-foreground">
                  A resident specialist will review your inquiry and reply within 12 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-forest-950 uppercase tracking-wider mb-1">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-sage-200 text-xs text-charcoal bg-ivory/40 focus:outline-none focus:ring-1 focus:ring-forest-800"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-forest-950 uppercase tracking-wider mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-sage-200 text-xs text-charcoal bg-ivory/40 focus:outline-none focus:ring-1 focus:ring-forest-800"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-forest-950 uppercase tracking-wider mb-1">
                    Subject / Plant Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-sage-200 text-xs text-charcoal bg-ivory/40 focus:outline-none focus:ring-1 focus:ring-forest-800"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-forest-950 uppercase tracking-wider mb-1">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-2 text-xs rounded-xl border border-sage-200 text-charcoal bg-ivory/40 focus:outline-none focus:ring-1 focus:ring-forest-800"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-forest-900 text-ivory text-xs font-semibold hover:bg-forest-800 transition-colors shadow-md flex items-center justify-center gap-2"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send Message to Botanist</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

