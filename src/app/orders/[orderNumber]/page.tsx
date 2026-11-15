import React from "react";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  CheckCircle2,
  Package,
  Truck,
  MapPin,
  Calendar,
  CreditCard,
  Sprout,
  ArrowRight,
  ShieldCheck,
  Clock,
} from "lucide-react";
import { OrderService } from "@/services/order.service";
import { formatPrice, formatDate } from "@/lib/utils";

interface OrderDetailPageProps {
  params: {
    orderNumber: string;
  };
}

export async function generateMetadata({ params }: OrderDetailPageProps): Promise<Metadata> {
  return {
    title: `Order ${params.orderNumber} Details & Tracking | VERDÉLLE`,
  };
}

export default async function OrderDetailPage({ params }: OrderDetailPageProps) {
  const order = await OrderService.getOrderByNumber(params.orderNumber);

  if (!order) {
    notFound();
  }

  const timelineSteps = [
    { title: "Order Confirmed", desc: "Payment verified & order acknowledged", done: true },
    {
      title: "Botanical Crating",
      desc: "Moisture stabilization & protective root wrapping",
      done: order.status !== "PENDING",
    },
    {
      title: "Climate-Controlled Transit",
      desc: order.shipment?.trackingNumber
        ? `Tracking: ${order.shipment.trackingNumber}`
        : "Dispatched with climate express",
      done: order.status === "SHIPPED" || order.status === "DELIVERED",
    },
    {
      title: "Out for Delivery",
      desc: "Local botanical courier vehicle dispatch",
      done: order.status === "DELIVERED",
    },
    {
      title: "Delivered & Inspected",
      desc: "Successfully handed over to sanctuary",
      done: order.status === "DELIVERED",
    },
  ];

  return (
    <div className="bg-ivory min-h-screen py-10 sm:py-16">
      <div className="container mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Top Confirmation Hero */}
        <div className="bg-white rounded-3xl p-8 sm:p-10 border border-sage-200/80 shadow-xs mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-sage-100">
            <div>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-forest-900 text-ivory flex items-center justify-center">
                  <CheckCircle2 className="w-4 h-4 text-gold-400" />
                </div>
                <h1 className="font-serif text-2xl sm:text-3xl font-bold text-forest-950">
                  Botanical Order Confirmed
                </h1>
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                Order <strong className="font-mono text-forest-900">{order.orderNumber}</strong> placed on {formatDate(order.createdAt)}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <span
                className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                  order.status === "DELIVERED"
                    ? "bg-green-100 text-green-800"
                    : order.status === "CANCELLED"
                    ? "bg-red-100 text-red-800"
                    : "bg-forest-100 text-forest-900"
                }`}
              >
                {order.status}
              </span>
            </div>
          </div>

          {/* Sync Notice to My Verdélle Garden */}
          <div className="mt-6 p-4 rounded-2xl bg-forest-50/80 border border-sage-200/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-forest-900 text-ivory flex items-center justify-center flex-shrink-0">
                <Sprout className="w-5 h-5 text-gold-400" />
              </div>
              <div>
                <h4 className="font-serif font-bold text-xs text-forest-950">
                  Flora Added to &quot;My Verdélle Garden&quot;
                </h4>
                <p className="text-[11px] text-muted-foreground mt-0.5">
                  Your care schedules, watering timers, and growth journals have been initialized.
                </p>
              </div>
            </div>
            <Link
              href="/garden"
              className="px-4 py-2 rounded-xl bg-forest-900 text-ivory text-xs font-semibold hover:bg-forest-800 transition-colors flex items-center gap-1.5 flex-shrink-0"
            >
              <span>View in Garden</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Delivery Tracking Timeline */}
        <div className="bg-white rounded-3xl p-8 sm:p-10 border border-sage-200/80 shadow-xs mb-8 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-lg sm:text-xl font-bold text-forest-950 flex items-center gap-2">
              <Truck className="w-5 h-5 text-forest-900" />
              <span>Climate-Controlled Delivery Journey</span>
            </h2>
            {order.shipment?.trackingNumber && (
              <span className="font-mono text-xs font-semibold text-forest-800 bg-sage-50 px-3 py-1 rounded-lg border border-sage-200">
                Tracking #{order.shipment.trackingNumber}
              </span>
            )}
          </div>

          <div className="relative pl-6 space-y-8 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-sage-200">
            {timelineSteps.map((step, idx) => (
              <div key={idx} className="relative flex items-start gap-4">
                <div
                  className={`absolute -left-6 top-0.5 w-5 h-5 rounded-full flex items-center justify-center text-ivory text-xs ${
                    step.done ? "bg-forest-900" : "bg-sage-300"
                  }`}
                >
                  {step.done ? <CheckCircle2 className="w-3.5 h-3.5 text-gold-400" /> : "•"}
                </div>
                <div>
                  <h4
                    className={`font-serif text-sm font-bold ${
                      step.done ? "text-forest-950" : "text-muted-foreground"
                    }`}
                  >
                    {step.title}
                  </h4>
                  <p className="text-xs text-muted-foreground mt-0.5">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Order Details & Summary Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Ordered Plants */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-sage-200/80 shadow-xs space-y-4">
            <h3 className="font-serif text-base font-bold text-forest-950 pb-3 border-b border-sage-100 flex items-center gap-2">
              <Package className="w-4 h-4 text-forest-900" />
              <span>Living Flora Items</span>
            </h3>

            <div className="space-y-3">
              {order.items.map((item) => (
                <div key={item.id} className="flex items-center gap-3.5 py-1">
                  <div className="relative w-14 h-14 rounded-xl overflow-hidden bg-sage-50 flex-shrink-0">
                    <Image
                      src={
                        item.plant?.images?.[0]?.url ||
                        "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&w=400&q=80"
                      }
                      alt={item.plant?.name || "Botanical Specimen"}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-serif text-xs font-bold text-forest-950 truncate">
                      {item.plant?.name || "Botanical Specimen"}
                    </h4>
                    <p className="text-[11px] text-muted-foreground">
                      Quantity: {item.quantity} • Unit: {formatPrice(item.unitPrice)}
                    </p>
                  </div>
                  <span className="text-xs font-bold text-forest-950">
                    {formatPrice(item.totalPrice)}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-sage-100 space-y-1.5 text-xs">
              <div className="flex justify-between text-muted-foreground">
                <span>Subtotal</span>
                <span>{formatPrice(order.subtotal)}</span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>Delivery Option ({order.deliveryOption})</span>
                <span>{order.shippingFee === 0 ? "FREE" : formatPrice(order.shippingFee)}</span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>Horticultural Tax (5%)</span>
                <span>{formatPrice(order.tax)}</span>
              </div>
              <div className="flex justify-between text-sm font-bold text-forest-950 pt-2 border-t border-sage-200">
                <span>Total Amount</span>
                <span>{formatPrice(order.total)}</span>
              </div>
            </div>
          </div>

          {/* Delivery & Payment Information */}
          <div className="space-y-6">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-sage-200/80 shadow-xs space-y-3">
              <h3 className="font-serif text-base font-bold text-forest-950 pb-3 border-b border-sage-100 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-forest-900" />
                <span>Delivery Destination</span>
              </h3>
              <p className="text-xs font-bold text-forest-950">{order.address.fullName}</p>
              <p className="text-xs text-charcoal-700 leading-relaxed">
                {order.address.street} {order.address.apartment && `, ${order.address.apartment}`}
                <br />
                {order.address.city}, {order.address.state} — {order.address.postalCode}
                <br />
                Phone: {order.address.phone}
              </p>
            </div>

            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-sage-200/80 shadow-xs space-y-3">
              <h3 className="font-serif text-base font-bold text-forest-950 pb-3 border-b border-sage-100 flex items-center gap-2">
                <CreditCard className="w-4 h-4 text-forest-900" />
                <span>Payment Verification</span>
              </h3>
              <div className="text-xs space-y-1">
                <p className="text-muted-foreground">
                  Status: <strong className="text-green-700 uppercase">Paid</strong>
                </p>
                <p className="text-muted-foreground">
                  Gateway: <strong>Razorpay Secured</strong>
                </p>
                {order.payment?.razorpayPaymentId && (
                  <p className="text-muted-foreground">
                    Ref ID: <strong className="font-mono">{order.payment.razorpayPaymentId}</strong>
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
