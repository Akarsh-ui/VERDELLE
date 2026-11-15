import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { OrderService } from "@/services/order.service";
import { formatPrice, formatDate } from "@/lib/utils";
import { Package, ChevronRight, ArrowRight, Truck } from "lucide-react";

export const metadata: Metadata = {
  title: "My Orders & Deliveries | VERDÉLLE",
};

export default async function OrdersHistoryPage() {
  const session = await getServerSession(authOptions);
  // @ts-expect-error id on session
  const userId = session?.user?.id || "user-customer-demo";

  const orders = await OrderService.getUserOrders(userId);

  return (
    <div className="bg-ivory min-h-screen py-10 sm:py-16">
      <div className="container mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center sm:text-left">
          <p className="text-xs uppercase tracking-widest text-gold-600 font-semibold mb-1">
            Account Activity
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-forest-950">
            Botanical Orders & Deliveries
          </h1>
          <p className="text-xs text-muted-foreground mt-1">
            Review delivery status, transit tracking, and crating details for all your orders.
          </p>
        </div>

        {orders.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-sage-200/80 shadow-xs">
            <div className="w-16 h-16 rounded-full bg-sage-100 flex items-center justify-center text-forest-700 mx-auto mb-4">
              <Package className="w-8 h-8 opacity-70" />
            </div>
            <h3 className="font-serif text-xl font-bold text-forest-950">
              No orders found yet
            </h3>
            <p className="text-xs text-muted-foreground mt-2 max-w-sm mx-auto">
              Your botanical journey begins here. Explore our living collection to discover your first green companion.
            </p>
            <Link
              href="/shop"
              className="mt-6 inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-forest-900 text-ivory text-xs font-semibold hover:bg-forest-800 transition-colors"
            >
              <span>Explore Collection</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <div
                key={order.id}
                className="bg-white rounded-2xl p-6 border border-sage-200/80 shadow-xs hover:shadow-md transition-shadow flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-bold text-forest-950">
                      {order.orderNumber}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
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

                  <p className="text-xs text-muted-foreground">
                    Placed on {formatDate(order.createdAt)} • {order.items.length} Living Specimen(s)
                  </p>

                  <p className="text-xs font-serif font-bold text-forest-950">
                    Total: {formatPrice(order.total)}
                  </p>
                </div>

                <div className="flex items-center gap-3 w-full sm:w-auto">
                  <Link
                    href={`/orders/${order.orderNumber}`}
                    className="w-full sm:w-auto px-4 py-2 rounded-xl bg-forest-900 text-ivory text-xs font-semibold hover:bg-forest-800 transition-colors flex items-center justify-center gap-1.5"
                  >
                    <Truck className="w-3.5 h-3.5" />
                    <span>Track Order</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

