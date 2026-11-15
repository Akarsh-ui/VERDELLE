import React from "react";
import { Metadata } from "next";
import { BarChart3, TrendingUp, DollarSign, Sparkles, PieChart } from "lucide-react";
import { AdminService } from "@/services/admin.service";
import { formatPrice } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Sales & Conversion Analytics | VERDÉLLE Admin",
};

export default async function AdminAnalyticsPage() {
  const analytics = await AdminService.getDashboardAnalytics();

  return (
    <div className="space-y-8">
      <div>
        <span className="text-xs uppercase tracking-widest text-forest-700 font-bold">
          Data Intelligence
        </span>
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-forest-950">
          Commercial Botanical Analytics
        </h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-sage-200/80 shadow-xs space-y-1">
          <p className="text-xs text-muted-foreground uppercase font-bold">Repeat Purchase Rate</p>
          <h3 className="font-serif text-3xl font-bold text-forest-950">38.6%</h3>
          <p className="text-[11px] text-green-700">Customers who order 2+ living plants</p>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-sage-200/80 shadow-xs space-y-1">
          <p className="text-xs text-muted-foreground uppercase font-bold">Plant Finder Quiz Conversion</p>
          <h3 className="font-serif text-3xl font-bold text-forest-950">24.2%</h3>
          <p className="text-[11px] text-green-700">Quiz takers that complete checkout</p>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-sage-200/80 shadow-xs space-y-1">
          <p className="text-xs text-muted-foreground uppercase font-bold">Return / Damage Rate</p>
          <h3 className="font-serif text-3xl font-bold text-forest-950">&lt; 0.4%</h3>
          <p className="text-[11px] text-green-700">Eco-crating zero-leaf damage benchmark</p>
        </div>
      </div>

      {/* Trajectory breakdown */}
      <div className="bg-white p-8 rounded-3xl border border-sage-200/80 shadow-xs space-y-6">
        <h3 className="font-serif text-lg font-bold text-forest-950">
          Monthly Revenue Trajectory
        </h3>

        <div className="space-y-4">
          {analytics.monthlyRevenue.map((item) => (
            <div key={item.month} className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="font-bold text-forest-950">{item.month}</span>
                <span className="font-bold text-forest-900">{formatPrice(item.revenue)}</span>
              </div>
              <div className="w-full bg-sage-100 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-forest-900 h-2 rounded-full"
                  style={{ width: `${Math.round((item.revenue / 250000) * 100)}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

