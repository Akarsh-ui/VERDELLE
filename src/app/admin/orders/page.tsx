import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { Package, ExternalLink, Filter } from "lucide-react";
import { AdminService } from "@/services/admin.service";
import { formatPrice, formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Order Management | VERDÉLLE Admin",
};

export default async function AdminOrdersPage() {
  const analytics = await AdminService.getDashboardAnalytics();

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs uppercase tracking-widest text-forest-700 font-bold">
            Fulfillment Operations
          </span>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-forest-950">
            Order Fulfillment & Deliveries
          </h1>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-sage-200/80 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-sage-50/60 border-b border-sage-200 text-muted-foreground uppercase font-bold text-[10px]">
                <th className="py-3 px-4">Order #</th>
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4">Customer</th>
                <th className="py-3 px-4">Fulfillment Status</th>
                <th className="py-3 px-4">Items</th>
                <th className="py-3 px-4">Total</th>
                <th className="py-3 px-4">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-sage-100">
              {analytics.recentOrders.map((ord) => (
                <tr key={ord.id} className="hover:bg-sage-50/40">
                  <td className="py-3.5 px-4 font-mono font-bold text-forest-950">
                    {ord.orderNumber}
                  </td>
                  <td className="py-3.5 px-4 text-muted-foreground">
                    {formatDate(ord.createdAt)}
                  </td>
                  <td className="py-3.5 px-4">
                    <p className="font-semibold text-charcoal">{ord.customerName}</p>
                    <p className="text-[10px] text-muted-foreground">{ord.email}</p>
                  </td>
                  <td className="py-3.5 px-4">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                        ord.status === "DELIVERED"
                          ? "bg-green-100 text-green-800"
                          : ord.status === "CANCELLED"
                          ? "bg-red-100 text-red-800"
                          : "bg-forest-100 text-forest-900"
                      }`}
                    >
                      {ord.status}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-charcoal">
                    {ord.itemsCount} specimen(s)
                  </td>
                  <td className="py-3.5 px-4 font-bold text-forest-950">
                    {formatPrice(ord.total)}
                  </td>
                  <td className="py-3.5 px-4">
                    <Link
                      href={`/orders/${ord.orderNumber}`}
                      target="_blank"
                      className="text-forest-800 hover:underline font-semibold flex items-center gap-1"
                    >
                      <span>Inspect</span>
                      <ExternalLink className="w-3 h-3" />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

