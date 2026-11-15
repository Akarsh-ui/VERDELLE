import React from "react";
import { Metadata } from "next";
import { Boxes, AlertTriangle, CheckCircle2 } from "lucide-react";
import { AdminService } from "@/services/admin.service";
import { formatPrice } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Inventory & Stock Levels | VERDÉLLE Admin",
};

export default async function AdminInventoryPage() {
  const analytics = await AdminService.getDashboardAnalytics();

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs uppercase tracking-widest text-forest-700 font-bold">
            Live Glasshouse Stock
          </span>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-forest-950">
            Nursery Inventory & Warehousing
          </h1>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-sage-200/80 shadow-xs">
          <p className="text-xs text-muted-foreground uppercase font-bold">Low-Stock Watchlist</p>
          <h3 className="font-serif text-3xl font-bold text-amber-600 mt-1">
            {analytics.lowStockCount} Specimens
          </h3>
          <p className="text-[11px] text-muted-foreground mt-1">Under 15 units remaining</p>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-sage-200/80 shadow-xs">
          <p className="text-xs text-muted-foreground uppercase font-bold">Healthy Stock Ratio</p>
          <h3 className="font-serif text-3xl font-bold text-green-700 mt-1">84.2%</h3>
          <p className="text-[11px] text-muted-foreground mt-1">Optimal glasshouse buffers</p>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-sage-200/80 shadow-xs">
          <p className="text-xs text-muted-foreground uppercase font-bold">Avg Acclimatization Cycle</p>
          <h3 className="font-serif text-3xl font-bold text-forest-950 mt-1">14 Days</h3>
          <p className="text-[11px] text-muted-foreground mt-1">Pre-shipment root stabilizing</p>
        </div>
      </div>

      {/* Low-stock Table */}
      <div className="bg-white rounded-3xl border border-sage-200/80 shadow-xs overflow-hidden">
        <div className="p-6 border-b border-sage-100 flex items-center justify-between">
          <h3 className="font-serif text-base font-bold text-forest-950 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-amber-500" />
            <span>Low-Stock Reorder Required</span>
          </h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-sage-50/60 border-b border-sage-200 text-muted-foreground uppercase font-bold text-[10px]">
                <th className="py-3 px-4">Botanical Specimen</th>
                <th className="py-3 px-4">SKU</th>
                <th className="py-3 px-4">Current Stock</th>
                <th className="py-3 px-4">Retail Price</th>
                <th className="py-3 px-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-sage-100">
              {analytics.lowStockProducts.map((p) => (
                <tr key={p.id} className="hover:bg-sage-50/40">
                  <td className="py-3.5 px-4 font-serif font-bold text-forest-950">{p.name}</td>
                  <td className="py-3.5 px-4 font-mono">{p.sku}</td>
                  <td className="py-3.5 px-4">
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-900">
                      {p.stock} units
                    </span>
                  </td>
                  <td className="py-3.5 px-4 font-bold text-forest-950">{formatPrice(p.price)}</td>
                  <td className="py-3.5 px-4 text-amber-700 font-semibold">
                    Reorder Batch Recommended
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

