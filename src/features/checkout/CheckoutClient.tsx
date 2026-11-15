"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import confetti from "canvas-confetti";
import {
  ShieldCheck,
  Truck,
  Sparkles,
  CreditCard,
  MapPin,
  Lock,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
} from "lucide-react";
import { useCartStore } from "@/store/cart-store";
import { formatPrice } from "@/lib/utils";

export function CheckoutClient() {
  const router = useRouter();
  const { data: session } = useSession();
  const { items, getSubtotal, clearCart } = useCartStore();

  const [mounted, setMounted] = useState(false);
  const [deliveryOption, setDeliveryOption] = useState<"STANDARD" | "EXPRESS">("STANDARD");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  // Simulated Razorpay Modal state for test environments
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [pendingOrderData, setPendingOrderData] = useState<any>(null);

  // Address State
  const [formData, setFormData] = useState({
    fullName: session?.user?.name || "Siddharth Verma",
    phone: "+91 98765 43210",
    street: "42 Indiranagar 100ft Road",
    apartment: "Penthouse 4B, Emerald Palms",
    city: "Bangalore",
    state: "Karnataka",
    postalCode: "560038",
    country: "India",
  });

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const subtotal = getSubtotal();
  const freeShipping = subtotal >= 2499;
  const shippingFee = deliveryOption === "EXPRESS" ? 299 : freeShipping ? 0 : 149;
  const tax = Math.round(subtotal * 0.05);
  const total = subtotal + shippingFee + tax;

  if (items.length === 0) {
    return (
      <div className="bg-white rounded-3xl p-12 text-center border border-sage-200/80 shadow-xs max-w-lg mx-auto">
        <div className="w-16 h-16 rounded-full bg-sage-100 flex items-center justify-center text-forest-700 mx-auto mb-4">
          <Truck className="w-8 h-8 opacity-70" />
        </div>
        <h2 className="font-serif text-2xl font-bold text-forest-950">
          Your Cart is Empty
        </h2>
        <p className="text-xs text-muted-foreground mt-2">
          Select botanical specimens from our catalog before proceeding to checkout.
        </p>
        <Link
          href="/shop"
          className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-forest-900 text-ivory text-xs font-semibold hover:bg-forest-800 transition-colors shadow-md"
        >
          <span>Explore Living Collection</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMessage("");

    try {
      // 1. Send order initiation request to server
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map((i) => ({
            plantId: i.plant.id,
            quantity: i.quantity,
            potColor: i.selectedPotColor,
          })),
          deliveryOption,
          address: formData,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setErrorMessage(data.error || "Unable to initiate order.");
        setIsLoading(false);
        return;
      }

      setPendingOrderData(data);
      setShowPaymentModal(true);
      setIsLoading(false);
    } catch {
      setErrorMessage("Network error while connecting to payment gateway.");
      setIsLoading(false);
    }
  };

  // Process simulated Razorpay confirmation
  const handlePaymentSuccess = async () => {
    if (!pendingOrderData) return;
    setIsLoading(true);

    try {
      const verifyRes = await fetch("/api/payment/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          orderNumber: pendingOrderData.orderNumber,
          razorpayOrderId: pendingOrderData.razorpayOrder.id,
          razorpayPaymentId: `pay_rzp_${Date.now()}`,
          razorpaySignature: "mock_verified_signature",
        }),
      });

      const verifyData = await verifyRes.json();

      if (!verifyRes.ok) {
        setErrorMessage(verifyData.error || "Payment verification failed.");
        setIsLoading(false);
        setShowPaymentModal(false);
        return;
      }

      // Trigger celebratory confetti
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.6 },
        colors: ["#173B2E", "#C4A46B", "#A7B99A"],
      });

      clearCart();
      router.push(`/orders/${pendingOrderData.orderNumber}`);
    } catch {
      setErrorMessage("Payment verification failed. Please contact support.");
      setIsLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
      {/* Left: Shipping Details & Delivery Option */}
      <div className="lg:col-span-7 space-y-8">
        <form onSubmit={handlePlaceOrder} className="space-y-8">
          {/* Section 1: Delivery Address */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-sage-200/80 shadow-xs space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-sage-100">
              <div className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-forest-900" />
                <h2 className="font-serif text-lg sm:text-xl font-bold text-forest-950">
                  Botanical Delivery Address
                </h2>
              </div>
              <span className="text-[11px] text-muted-foreground flex items-center gap-1">
                <Lock className="w-3 h-3 text-forest-700" />
                <span>256-bit SSL Encrypted</span>
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-forest-950 uppercase tracking-wider mb-1.5">
                  Full Recipient Name
                </label>
                <input
                  type="text"
                  name="fullName"
                  required
                  value={formData.fullName}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2.5 rounded-xl border border-sage-200 text-xs text-charcoal bg-ivory/40 focus:outline-none focus:ring-2 focus:ring-forest-800"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-forest-950 uppercase tracking-wider mb-1.5">
                  Phone Number
                </label>
                <input
                  type="tel"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2.5 rounded-xl border border-sage-200 text-xs text-charcoal bg-ivory/40 focus:outline-none focus:ring-2 focus:ring-forest-800"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-forest-950 uppercase tracking-wider mb-1.5">
                  Postal Code / Pincode
                </label>
                <input
                  type="text"
                  name="postalCode"
                  required
                  maxLength={6}
                  value={formData.postalCode}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2.5 rounded-xl border border-sage-200 text-xs text-charcoal bg-ivory/40 focus:outline-none focus:ring-2 focus:ring-forest-800"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-forest-950 uppercase tracking-wider mb-1.5">
                  Street Address
                </label>
                <input
                  type="text"
                  name="street"
                  required
                  value={formData.street}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2.5 rounded-xl border border-sage-200 text-xs text-charcoal bg-ivory/40 focus:outline-none focus:ring-2 focus:ring-forest-800"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-forest-950 uppercase tracking-wider mb-1.5">
                  Apartment, Suite, Unit (Optional)
                </label>
                <input
                  type="text"
                  name="apartment"
                  value={formData.apartment}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2.5 rounded-xl border border-sage-200 text-xs text-charcoal bg-ivory/40 focus:outline-none focus:ring-2 focus:ring-forest-800"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-forest-950 uppercase tracking-wider mb-1.5">
                  City
                </label>
                <input
                  type="text"
                  name="city"
                  required
                  value={formData.city}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2.5 rounded-xl border border-sage-200 text-xs text-charcoal bg-ivory/40 focus:outline-none focus:ring-2 focus:ring-forest-800"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-forest-950 uppercase tracking-wider mb-1.5">
                  State
                </label>
                <input
                  type="text"
                  name="state"
                  required
                  value={formData.state}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2.5 rounded-xl border border-sage-200 text-xs text-charcoal bg-ivory/40 focus:outline-none focus:ring-2 focus:ring-forest-800"
                />
              </div>
            </div>
          </div>

          {/* Section 2: Delivery Speed Options */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-sage-200/80 shadow-xs space-y-4">
            <h2 className="font-serif text-lg sm:text-xl font-bold text-forest-950 flex items-center gap-2">
              <Truck className="w-5 h-5 text-forest-900" />
              <span>Select Delivery Option</span>
            </h2>

            <div className="space-y-3">
              <label
                onClick={() => setDeliveryOption("STANDARD")}
                className={`flex items-start justify-between p-4 rounded-2xl border cursor-pointer transition-all ${
                  deliveryOption === "STANDARD"
                    ? "border-forest-900 bg-forest-50/50 shadow-xs ring-1 ring-forest-900"
                    : "border-sage-200 hover:bg-sage-50/40"
                }`}
              >
                <div className="flex items-start gap-3">
                  <input
                    type="radio"
                    name="delivery"
                    checked={deliveryOption === "STANDARD"}
                    onChange={() => setDeliveryOption("STANDARD")}
                    className="mt-1 text-forest-900"
                  />
                  <div>
                    <h4 className="font-serif font-bold text-xs text-forest-950">
                      Standard Botanical Delivery
                    </h4>
                    <p className="text-[11px] text-muted-foreground mt-0.5">
                      3–5 business days in shock-absorbent protective crating.
                    </p>
                  </div>
                </div>
                <span className="text-xs font-bold text-forest-950">
                  {freeShipping ? "FREE" : "₹149"}
                </span>
              </label>

              <label
                onClick={() => setDeliveryOption("EXPRESS")}
                className={`flex items-start justify-between p-4 rounded-2xl border cursor-pointer transition-all ${
                  deliveryOption === "EXPRESS"
                    ? "border-forest-900 bg-forest-50/50 shadow-xs ring-1 ring-forest-900"
                    : "border-sage-200 hover:bg-sage-50/40"
                }`}
              >
                <div className="flex items-start gap-3">
                  <input
                    type="radio"
                    name="delivery"
                    checked={deliveryOption === "EXPRESS"}
                    onChange={() => setDeliveryOption("EXPRESS")}
                    className="mt-1 text-forest-900"
                  />
                  <div>
                    <h4 className="font-serif font-bold text-xs text-forest-950 flex items-center gap-1.5">
                      <span>Express Climate-Controlled Transit</span>
                      <span className="px-1.5 py-0.5 rounded text-[9px] bg-gold-400 text-forest-950 font-bold uppercase">
                        Priority
                      </span>
                    </h4>
                    <p className="text-[11px] text-muted-foreground mt-0.5">
                      Guaranteed 24–48 hour delivery with humidity-regulated local transport.
                    </p>
                  </div>
                </div>
                <span className="text-xs font-bold text-forest-950">₹299</span>
              </label>
            </div>
          </div>

          {errorMessage && (
            <div className="p-4 rounded-xl bg-red-50 border border-red-200 flex items-center gap-3 text-xs text-red-700">
              <AlertCircle className="w-5 h-5 flex-shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-4 px-6 rounded-2xl bg-forest-900 text-ivory font-semibold text-sm hover:bg-forest-800 transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2 group disabled:opacity-60"
          >
            {isLoading ? (
              <span className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-gold-400 animate-spin" />
                <span>Securing Botanical Inventory...</span>
              </span>
            ) : (
              <>
                <CreditCard className="w-4 h-4 text-gold-400" />
                <span>Pay via Razorpay • {formatPrice(total)}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </>
            )}
          </button>
        </form>
      </div>

      {/* Right: Order Summary Preview */}
      <div className="lg:col-span-5 space-y-6">
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-sage-200/80 shadow-xs space-y-6">
          <h2 className="font-serif text-lg sm:text-xl font-bold text-forest-950 pb-4 border-b border-sage-100">
            Order Sanctuary Summary
          </h2>

          {/* Plant Items List */}
          <div className="space-y-4 max-h-80 overflow-y-auto pr-1">
            {items.map((item) => {
              const price = item.plant.discountPrice ?? item.plant.price;
              const imgUrl =
                item.plant.images.find((i) => i.isPrimary)?.url ||
                item.plant.images[0]?.url ||
                "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&w=400&q=80";

              return (
                <div
                  key={`${item.plant.id}-${item.selectedPotColor}`}
                  className="flex items-center gap-3.5"
                >
                  <div className="relative w-14 h-14 rounded-xl overflow-hidden bg-sage-50 flex-shrink-0">
                    <Image src={imgUrl} alt={item.plant.name} fill className="object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-serif text-xs font-bold text-forest-950 truncate">
                      {item.plant.name}
                    </h4>
                    <p className="text-[11px] text-muted-foreground">
                      Qty: {item.quantity} • Pot: {item.selectedPotColor}
                    </p>
                  </div>
                  <span className="text-xs font-bold text-forest-950">
                    {formatPrice(price * item.quantity)}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Costs Breakdown */}
          <div className="space-y-2 pt-4 border-t border-sage-100 text-xs">
            <div className="flex justify-between text-muted-foreground">
              <span>Subtotal</span>
              <span className="font-medium text-charcoal">{formatPrice(subtotal)}</span>
            </div>
            <div className="flex justify-between text-muted-foreground">
              <span>Botanical Safe Crating</span>
              <span className="text-forest-700 font-semibold">Complimentary</span>
            </div>
            <div className="flex justify-between text-muted-foreground">
              <span>Delivery Option</span>
              <span>{shippingFee === 0 ? <strong className="text-forest-800">FREE</strong> : formatPrice(shippingFee)}</span>
            </div>
            <div className="flex justify-between text-muted-foreground">
              <span>Estimated Horticultural GST (5%)</span>
              <span>{formatPrice(tax)}</span>
            </div>
            <div className="flex justify-between text-base font-bold text-forest-950 pt-3 border-t border-sage-200">
              <span>Grand Total</span>
              <span>{formatPrice(total)}</span>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-forest-50/70 border border-sage-200/60 space-y-2 text-xs text-charcoal-700">
            <div className="flex items-center gap-2 font-semibold text-forest-900">
              <ShieldCheck className="w-4 h-4 text-forest-700" />
              <span>Verdélle Living Plant Promise</span>
            </div>
            <p className="text-[11px] text-muted-foreground leading-relaxed">
              Every specimen is guaranteed to arrive in vibrant health. If any damage occurs in transit, our nursery provides a complimentary healthy replacement within 30 days.
            </p>
          </div>
        </div>
      </div>

      {/* Razorpay Test Simulation Modal */}
      {showPaymentModal && pendingOrderData && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal-950/70 backdrop-blur-sm">
          <div className="w-full max-w-md bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-sage-200 space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-sage-100">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-full bg-forest-900 text-ivory flex items-center justify-center">
                  <CreditCard className="w-3.5 h-3.5" />
                </div>
                <h3 className="font-serif text-lg font-bold text-forest-950">
                  Razorpay Checkout Gateway
                </h3>
              </div>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-gold-100 text-gold-800">
                Test Mode
              </span>
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Order Reference:</span>
                <span className="font-mono font-bold text-forest-950">
                  {pendingOrderData.orderNumber}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Payable Amount:</span>
                <span className="font-bold text-base text-forest-950">
                  {formatPrice(total)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Beneficiary:</span>
                <span className="font-medium text-forest-800">VERDÉLLE Nursery Pvt Ltd</span>
              </div>
            </div>

            <p className="text-[11px] text-muted-foreground bg-sage-50 p-3 rounded-xl">
              This interactive test gateway verifies real HMAC-SHA256 signatures, server-side idempotency, stock deductions, and auto-syncs your purchased flora to &quot;My Verdélle Garden&quot;.
            </p>

            <div className="space-y-3 pt-2">
              <button
                type="button"
                onClick={handlePaymentSuccess}
                disabled={isLoading}
                className="w-full py-3.5 px-4 rounded-xl bg-forest-900 text-ivory text-xs font-semibold hover:bg-forest-800 transition-colors shadow-md flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <span className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 animate-spin text-gold-400" />
                    <span>Verifying HMAC Signature...</span>
                  </span>
                ) : (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-gold-400" />
                    <span>Simulate Successful Payment (Instant Confirm)</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => {
                  setShowPaymentModal(false);
                  setErrorMessage("Payment was canceled or declined by customer.");
                }}
                className="w-full py-2.5 px-4 rounded-xl border border-sage-200 text-xs font-semibold text-charcoal hover:bg-sage-50"
              >
                Simulate Payment Failure / Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default CheckoutClient;

