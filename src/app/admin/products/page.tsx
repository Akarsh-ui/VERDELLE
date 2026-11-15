import React from "react";
import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Sprout, Plus, Search, Filter, ExternalLink, Rotate3d, Edit3 } from "lucide-react";
import { PlantService } from "@/services/plant.service";
import { formatPrice } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Product Catalog Management | VERDÉLLE Admin",
};

export default async function AdminProductsPage() {
  const { plants, totalCount } = await PlantService.getPlants({ limit: 50 });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs uppercase tracking-widest text-forest-700 font-bold">
            Botanical Inventory
          </span>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-forest-950">
            Plant Catalog Management ({totalCount})
          </h1>
        </div>

        <Link
          href="/admin/products/new"
          className="px-4 py-2.5 rounded-xl bg-forest-900 text-ivory text-xs font-semibold hover:bg-forest-800 transition-colors flex items-center gap-1.5 shadow-sm"
        >
          <Plus className="w-4 h-4" />
          <span>New Plant Specimen</span>
        </Link>
      </div>

      {/* Table Container */}
      <div className="bg-white rounded-3xl border border-sage-200/80 shadow-xs overflow-hidden">
        <div className="p-4 sm:p-6 border-b border-sage-100 flex items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            Displaying authoritative database specimens with real-time stock levels.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-sage-50/60 border-b border-sage-200 text-muted-foreground uppercase font-bold text-[10px]">
                <th className="py-3 px-4">Specimen</th>
                <th className="py-3 px-4">SKU</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">Price</th>
                <th className="py-3 px-4">Stock</th>
                <th className="py-3 px-4">Care Level</th>
                <th className="py-3 px-4">3D Orbit</th>
                <th className="py-3 px-4">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-sage-100">
              {plants.map((plant) => {
                const img =
                  plant.images[0]?.url ||
                  "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&w=200&q=80";

                return (
                  <tr key={plant.id} className="hover:bg-sage-50/40 transition-colors">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <div className="relative w-10 h-10 rounded-xl overflow-hidden bg-sage-50 flex-shrink-0">
                          <Image src={img} alt={plant.name} fill className="object-cover" />
                        </div>
                        <div>
                          <p className="font-serif font-bold text-forest-950">{plant.name}</p>
                          <p className="text-[10px] text-muted-foreground italic font-serif">
                            {plant.botanicalName}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="py-3 px-4 font-mono font-bold text-forest-900">
                      {plant.sku}
                    </td>

                    <td className="py-3 px-4 text-charcoal">
                      {plant.category?.name || "Indoor"}
                    </td>

                    <td className="py-3 px-4 font-bold text-forest-950">
                      {formatPrice(plant.discountPrice ?? plant.price)}
                    </td>

                    <td className="py-3 px-4">
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          plant.stock < 15
                            ? "bg-amber-100 text-amber-900"
                            : "bg-green-100 text-green-900"
                        }`}
                      >
                        {plant.stock} units
                      </span>
                    </td>

                    <td className="py-3 px-4 capitalize">
                      {plant.difficulty.toLowerCase()}
                    </td>

                    <td className="py-3 px-4">
                      {plant.has3DModel ? (
                        <span className="inline-flex items-center gap-1 text-gold-600 font-semibold text-[11px]">
                          <Rotate3d className="w-3.5 h-3.5" />
                          <span>Active</span>
                        </span>
                      ) : (
                        <span className="text-muted-foreground text-[10px]">Photo Only</span>
                      )}
                    </td>

                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <Link
                          href={`/admin/products/${plant.id}/edit`}
                          className="p-1 rounded-lg hover:bg-sage-100 text-muted-foreground hover:text-forest-900"
                          title="Edit Specimen"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </Link>
                        <Link
                          href={`/shop/${plant.slug}`}
                          target="_blank"
                          className="p-1 rounded-lg hover:bg-sage-100 text-muted-foreground hover:text-forest-900"
                          title="Preview in Store"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

