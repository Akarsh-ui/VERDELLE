import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import {
  TrendingUp,
  Package,
  Users,
  DollarSign,
  AlertTriangle,
  ArrowRight,
  Boxes,
  Plus,
  Sparkles,
} from "lucide-react";
import { AdminService } from "@/services/admin.service";
import { formatPrice, formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Admin Command Overview | VERDÉLLE",
};

export default async function AdminOverviewPage() {
  const analytics = await AdminService.getDashboardAnalytics();

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs uppercase tracking-widest text-forest-700 font-bold">
            Executive Control
          </span>
          <h1 className="font-serif text-2xl sm:text-4xl font-bold text-forest-950 mt-0.5">
            Operations & Performance
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/admin/products"
            className="px-4 py-2.5 rounded-xl bg-forest-900 text-ivory text-xs font-semibold hover:bg-forest-800 transition-colors flex items-center gap-1.5 shadow-sm"
          >
            <Plus className="w-4 h-4" />
            <span>Add Botanical Specimen</span>
          </Link>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <div className="bg-white p-6 rounded-3xl border border-sage-200/80 shadow-xs space-y-2">
          <div className="flex items-center justify-between text-muted-foreground text-xs uppercase font-bold tracking-wider">
            <span>Total Gross Revenue</span>
            <div className="w-8 h-8 rounded-xl bg-forest-50 text-forest-800 flex items-center justify-center">
              <DollarSign className="w-4 h-4" />
            </div>
          </div>
          <h3 className="font-serif text-3xl font-bold text-forest-950">
            {formatPrice(analytics.totalRevenue)}
          </h3>
          <p className="text-[11px] text-green-700 font-medium flex items-center gap-1">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>+18.4% from previous month</span>
          </p>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-sage-200/80 shadow-xs space-y-2">
          <div className="flex items-center justify-between text-muted-foreground text-xs uppercase font-bold tracking-wider">
            <span>Total Orders</span>
            <div className="w-8 h-8 rounded-xl bg-forest-50 text-forest-800 flex items-center justify-center">
              <Package className="w-4 h-4" />
            </div>
          </div>
          <h3 className="font-serif text-3xl font-bold text-forest-950">
            {analytics.totalOrders}
          </h3>
          <p className="text-[11px] text-muted-foreground font-medium">
            98.5% fulfillment success rate
          </p>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-sage-200/80 shadow-xs space-y-2">
          <div className="flex items-center justify-between text-muted-foreground text-xs uppercase font-bold tracking-wider">
            <span>Average Order Value</span>
            <div className="w-8 h-8 rounded-xl bg-forest-50 text-forest-800 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-gold-500" />
            </div>
          </div>
          <h3 className="font-serif text-3xl font-bold text-forest-950">
            {formatPrice(analytics.averageOrderValue)}
          </h3>
          <p className="text-[11px] text-muted-foreground font-medium">
            Driven by large architectural plants
          </p>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-sage-200/80 shadow-xs space-y-2">
          <div className="flex items-center justify-between text-muted-foreground text-xs uppercase font-bold tracking-wider">
            <span>Customer Community</span>
            <div className="w-8 h-8 rounded-xl bg-forest-50 text-forest-800 flex items-center justify-center">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <h3 className="font-serif text-3xl font-bold text-forest-950">
            {analytics.totalCustomers}
          </h3>
          <p className="text-[11px] text-green-700 font-medium">
            +32 active plant parents this week
          </p>
        </div>
      </div>

      {/* Middle Section: Revenue Chart & Bestselling Specimen Rankings */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Monthly Sales Trajectory Chart */}
        <div className="lg:col-span-8 bg-white p-6 sm:p-8 rounded-3xl border border-sage-200/80 shadow-xs space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-serif text-lg font-bold text-forest-950">
                Monthly Revenue Performance (INR)
              </h3>
              <p className="text-xs text-muted-foreground mt-0.5">
                Aggregate gross volume across direct ecommerce orders
              </p>
            </div>
            <span className="text-xs font-semibold text-forest-800 bg-forest-50 px-2.5 py-1 rounded-lg">
              2025 Growth Curve
            </span>
          </div>

          {/* Bar Chart Visualization */}
          <div className="pt-4 flex items-end justify-between gap-3 h-52 border-b border-sage-100 pb-2">
            {analytics.monthlyRevenue.map((item) => {
              const maxRev = 260000;
              const heightPercent = Math.round((item.revenue / maxRev) * 100);

              return (
                <div key={item.month} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                  <span className="text-[10px] font-bold text-forest-950 hidden sm:inline">
                    {formatPrice(item.revenue)}
                  </span>
                  <div
                    className="w-full max-w-[48px] bg-forest-900 hover:bg-forest-700 rounded-t-xl transition-all"
                    style={{ height: `${heightPercent}%` }}
                    title={`${item.month}: ${formatPrice(item.revenue)}`}
                  />
                  <span className="text-xs font-semibold text-charcoal">{item.month}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Top Performing Plants */}
        <div className="lg:col-span-4 bg-white p-6 sm:p-8 rounded-3xl border border-sage-200/80 shadow-xs space-y-4">
          <h3 className="font-serif text-lg font-bold text-forest-950">
            Top Plant Velocity
          </h3>
          <p className="text-xs text-muted-foreground">Most ordered living specimens by unit volume.</p>

          <div className="space-y-3 pt-2">
            {analytics.bestsellingPlants.map((item, idx) => (
              <div
                key={item.name}
                className="p-3 rounded-2xl bg-sage-50/60 border border-sage-200/50 flex items-center justify-between"
              >
                <div className="flex items-center gap-2.5">
                  <span className="w-6 h-6 rounded-full bg-forest-900 text-ivory text-xs font-bold flex items-center justify-center flex-shrink-0">
                    {idx + 1}
                  </span>
                  <div>
                    <h4 className="font-serif text-xs font-bold text-forest-950">{item.name}</h4>
                    <p className="text-[10px] text-muted-foreground">{item.salesCount} units ordered</p>
                  </div>
                </div>
                <span className="text-xs font-bold text-forest-950">
                  {formatPrice(item.revenue)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Section: Low Stock Warning & Recent Orders */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Low-Stock Alerts */}
        <div className="lg:col-span-5 bg-white p-6 sm:p-8 rounded-3xl border border-sage-200/80 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-amber-500" />
              <h3 className="font-serif text-lg font-bold text-forest-950">
                Low-Stock Alerts ({analytics.lowStockCount})
              </h3>
            </div>
            <Link
              href="/admin/inventory"
              className="text-xs font-semibold text-forest-800 hover:underline flex items-center gap-1"
            >
              <span>Manage</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="space-y-3 pt-2">
            {analytics.lowStockProducts.slice(0, 5).map((plant) => (
              <div
                key={plant.id}
                className="p-3.5 rounded-2xl bg-amber-50/60 border border-amber-200/60 flex items-center justify-between"
              >
                <div>
                  <h4 className="font-serif text-xs font-bold text-forest-950">{plant.name}</h4>
                  <p className="text-[10px] text-muted-foreground">SKU: {plant.sku}</p>
                </div>
                <div className="text-right">
                  <span className="inline-block px-2 py-0.5 rounded text-[10px] font-bold bg-amber-200 text-amber-900">
                    {plant.stock} remaining
                  </span>
                  <p className="text-[11px] font-semibold text-forest-950 mt-0.5">
                    {formatPrice(plant.price)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Orders Table */}
        <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-3xl border border-sage-200/80 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-serif text-lg font-bold text-forest-950">
              Recent Fulfillment Orders
            </h3>
            <Link
              href="/admin/orders"
              className="text-xs font-semibold text-forest-800 hover:underline flex items-center gap-1"
            >
              <span>View All</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-sage-200 text-muted-foreground uppercase font-bold text-[10px]">
                  <th className="pb-3">Order #</th>
                  <th className="pb-3">Customer</th>
                  <th className="pb-3">Status</th>
                  <th className="pb-3">Total</th>
                  <th className="pb-3">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-sage-100">
                {analytics.recentOrders.map((ord) => (
                  <tr key={ord.id} className="hover:bg-sage-50/50">
                    <td className="py-3 font-mono font-bold text-forest-950">
                      {ord.orderNumber}
                    </td>
                    <td className="py-3">
                      <p className="font-semibold text-charcoal">{ord.customerName}</p>
                      <p className="text-[10px] text-muted-foreground truncate">{ord.email}</p>
                    </td>
                    <td className="py-3">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[9px] font-bold uppercase ${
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
                    <td className="py-3 font-bold text-forest-950">
                      {formatPrice(ord.total)}
                    </td>
                    <td className="py-3">
                      <Link
                        href={`/orders/${ord.orderNumber}`}
                        className="text-forest-800 hover:underline font-semibold"
                      >
                        Inspect
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

