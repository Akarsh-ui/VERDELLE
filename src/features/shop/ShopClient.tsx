"use client";

import React, { useState, useTransition } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Search,
  SlidersHorizontal,
  X,
  ChevronDown,
  RotateCcw,
  Sparkles,
  Sun,
  ShieldAlert,
  Wind,
  Check,
} from "lucide-react";
import { Plant, Category } from "@/types";
import { PlantCard } from "@/components/plants/PlantCard";
import { formatPrice } from "@/lib/utils";

interface ShopClientProps {
  initialPlants: Plant[];
  totalCount: number;
  totalPages: number;
  currentPage: number;
  categories: Category[];
}

export function ShopClient({
  initialPlants,
  totalCount,
  totalPages,
  currentPage,
  categories,
}: ShopClientProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  // Local state initialized from query params
  const [search, setSearch] = useState(searchParams.get("q") || "");
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get("category") || "all");
  const [selectedSunlight, setSelectedSunlight] = useState(searchParams.get("sunlight") || "ALL");
  const [selectedDifficulty, setSelectedDifficulty] = useState(searchParams.get("difficulty") || "ALL");
  const [petFriendly, setPetFriendly] = useState(searchParams.get("petFriendly") === "true");
  const [airPurifying, setAirPurifying] = useState(searchParams.get("airPurifying") === "true");
  const [sortBy, setSortBy] = useState(searchParams.get("sortBy") || "popularity");
  const [priceRange, setPriceRange] = useState<number>(
    Number(searchParams.get("maxPrice")) || 5000
  );

  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Sync state to URL
  const applyFilters = (overrides: Record<string, string | number | boolean | undefined> = {}) => {
    const params = new URLSearchParams();

    const currentFilters = {
      q: search.trim() || undefined,
      category: selectedCategory !== "all" ? selectedCategory : undefined,
      sunlight: selectedSunlight !== "ALL" ? selectedSunlight : undefined,
      difficulty: selectedDifficulty !== "ALL" ? selectedDifficulty : undefined,
      petFriendly: petFriendly ? "true" : undefined,
      airPurifying: airPurifying ? "true" : undefined,
      sortBy: sortBy !== "popularity" ? sortBy : undefined,
      maxPrice: priceRange < 5000 ? priceRange.toString() : undefined,
      page: "1", // reset to page 1 on filter change
      ...overrides,
    };

    Object.entries(currentFilters).forEach(([key, val]) => {
      if (val !== undefined && val !== "") {
        params.set(key, String(val));
      }
    });

    startTransition(() => {
      router.push(`/shop?${params.toString()}`);
    });
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    applyFilters({ q: search.trim() || undefined });
  };

  const handleClearFilters = () => {
    setSearch("");
    setSelectedCategory("all");
    setSelectedSunlight("ALL");
    setSelectedDifficulty("ALL");
    setPetFriendly(false);
    setAirPurifying(false);
    setSortBy("popularity");
    setPriceRange(5000);
    startTransition(() => {
      router.push("/shop");
    });
  };

  const handlePageChange = (newPage: number) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("page", String(newPage));
    startTransition(() => {
      router.push(`/shop?${params.toString()}`);
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  };

  const activeFiltersCount = [
    searchParams.get("q"),
    searchParams.get("category") && searchParams.get("category") !== "all",
    searchParams.get("sunlight") && searchParams.get("sunlight") !== "ALL",
    searchParams.get("difficulty") && searchParams.get("difficulty") !== "ALL",
    searchParams.get("petFriendly") === "true",
    searchParams.get("airPurifying") === "true",
    searchParams.get("maxPrice"),
  ].filter(Boolean).length;

  return (
    <div className="w-full">
      {/* Top Bar: Search, Mobile Filter Button, Sort Dropdown */}
      <div className="bg-white p-4 sm:p-6 rounded-2xl border border-sage-200/60 shadow-xs mb-8 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Search Bar */}
        <form onSubmit={handleSearchSubmit} className="w-full md:w-96 relative">
          <Search className="absolute left-3.5 top-3 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search plant name, species, foliage..."
            className="w-full pl-10 pr-20 py-2.5 rounded-xl border border-sage-200 text-xs text-charcoal bg-ivory/50 focus:outline-none focus:ring-2 focus:ring-forest-800"
          />
          <button
            type="submit"
            className="absolute right-1.5 top-1.5 px-3 py-1.5 rounded-lg bg-forest-900 text-ivory text-xs font-semibold hover:bg-forest-800 transition-colors"
          >
            Search
          </button>
        </form>

        <div className="flex items-center justify-between w-full md:w-auto gap-3">
          {/* Mobile Filter Toggle */}
          <button
            type="button"
            onClick={() => setMobileFiltersOpen(true)}
            className="lg:hidden flex items-center gap-2 px-4 py-2.5 rounded-xl border border-sage-200 text-xs font-semibold text-forest-900 bg-white hover:bg-sage-50"
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span>Filters</span>
            {activeFiltersCount > 0 && (
              <span className="w-5 h-5 rounded-full bg-forest-900 text-ivory flex items-center justify-center text-[10px]">
                {activeFiltersCount}
              </span>
            )}
          </button>

          {/* Sort Dropdown */}
          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground hidden sm:inline">Sort:</span>
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => {
                  const val = e.target.value;
                  setSortBy(val);
                  applyFilters({ sortBy: val });
                }}
                className="appearance-none bg-ivory/60 border border-sage-200 text-xs text-charcoal font-medium py-2.5 pl-3.5 pr-8 rounded-xl focus:outline-none focus:ring-1 focus:ring-forest-800 cursor-pointer"
              >
                <option value="popularity">Most Popular</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Top Rated</option>
                <option value="newest">Newest Arrivals</option>
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-muted-foreground absolute right-2.5 top-3 pointer-events-none" />
            </div>
          </div>
        </div>
      </div>

      {/* Main Layout: Sidebar Filters + Products Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Desktop Sidebar Filters */}
        <aside className="hidden lg:block space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-sage-200/70 shadow-xs space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-sage-100">
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-forest-900" />
                <h3 className="font-serif text-base font-bold text-forest-950">
                  Botanical Filters
                </h3>
              </div>
              {activeFiltersCount > 0 && (
                <button
                  type="button"
                  onClick={handleClearFilters}
                  className="text-xs text-forest-700 hover:text-forest-950 flex items-center gap-1"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Reset</span>
                </button>
              )}
            </div>

            {/* Categories */}
            <div>
              <label className="block text-xs font-bold text-forest-950 uppercase tracking-wider mb-3">
                Category
              </label>
              <div className="space-y-1.5 text-xs">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory("all");
                    applyFilters({ category: undefined });
                  }}
                  className={`w-full text-left px-3 py-2 rounded-lg transition-colors flex items-center justify-between ${
                    selectedCategory === "all"
                      ? "bg-forest-900 text-ivory font-semibold"
                      : "text-charcoal-700 hover:bg-sage-50"
                  }`}
                >
                  <span>All Categories</span>
                  <span>{totalCount}</span>
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat.slug}
                    type="button"
                    onClick={() => {
                      setSelectedCategory(cat.slug);
                      applyFilters({ category: cat.slug });
                    }}
                    className={`w-full text-left px-3 py-2 rounded-lg transition-colors flex items-center justify-between ${
                      selectedCategory === cat.slug
                        ? "bg-forest-900 text-ivory font-semibold"
                        : "text-charcoal-700 hover:bg-sage-50"
                    }`}
                  >
                    <span>{cat.name}</span>
                    <span>{cat._count?.plants ?? ""}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Price Filter */}
            <div className="pt-4 border-t border-sage-100">
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs font-bold text-forest-950 uppercase tracking-wider">
                  Max Price
                </label>
                <span className="text-xs font-bold text-forest-900">{formatPrice(priceRange)}</span>
              </div>
              <input
                type="range"
                min="400"
                max="5000"
                step="100"
                value={priceRange}
                onChange={(e) => setPriceRange(Number(e.target.value))}
                onMouseUp={() => applyFilters({ maxPrice: priceRange < 5000 ? priceRange : undefined })}
                onTouchEnd={() => applyFilters({ maxPrice: priceRange < 5000 ? priceRange : undefined })}
                className="w-full accent-forest-900 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-muted-foreground mt-1">
                <span>₹400</span>
                <span>₹5,000+</span>
              </div>
            </div>

            {/* Sunlight Requirements */}
            <div className="pt-4 border-t border-sage-100">
              <label className="block text-xs font-bold text-forest-950 uppercase tracking-wider mb-2.5">
                Sunlight Condition
              </label>
              <div className="grid grid-cols-2 gap-1.5">
                {[
                  { label: "Any Light", value: "ALL" },
                  { label: "Low Light", value: "LOW_LIGHT" },
                  { label: "Indirect", value: "INDIRECT" },
                  { label: "Bright", value: "BRIGHT_INDIRECT" },
                  { label: "Direct Sun", value: "DIRECT" },
                ].map((s) => (
                  <button
                    key={s.value}
                    type="button"
                    onClick={() => {
                      setSelectedSunlight(s.value);
                      applyFilters({ sunlight: s.value !== "ALL" ? s.value : undefined });
                    }}
                    className={`py-1.5 px-2 text-xs rounded-lg border text-center transition-colors ${
                      selectedSunlight === s.value
                        ? "bg-forest-900 text-ivory border-forest-900 font-semibold"
                        : "border-sage-200 text-charcoal hover:bg-sage-50"
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Maintenance Difficulty */}
            <div className="pt-4 border-t border-sage-100">
              <label className="block text-xs font-bold text-forest-950 uppercase tracking-wider mb-2.5">
                Care Difficulty
              </label>
              <div className="space-y-1.5">
                {[
                  { label: "All Levels", value: "ALL" },
                  { label: "Beginner (Easy)", value: "EASY" },
                  { label: "Moderate Care", value: "MODERATE" },
                  { label: "Expert Horticulturist", value: "EXPERT" },
                ].map((d) => (
                  <button
                    key={d.value}
                    type="button"
                    onClick={() => {
                      setSelectedDifficulty(d.value);
                      applyFilters({ difficulty: d.value !== "ALL" ? d.value : undefined });
                    }}
                    className={`w-full text-left py-1.5 px-3 text-xs rounded-lg border transition-colors ${
                      selectedDifficulty === d.value
                        ? "bg-forest-900 text-ivory border-forest-900 font-semibold"
                        : "border-sage-200 text-charcoal hover:bg-sage-50"
                    }`}
                  >
                    {d.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Special Attributes Checkboxes */}
            <div className="pt-4 border-t border-sage-100 space-y-3">
              <label className="block text-xs font-bold text-forest-950 uppercase tracking-wider">
                Lifestyle & Safety
              </label>

              <label className="flex items-center gap-2.5 text-xs text-charcoal cursor-pointer">
                <input
                  type="checkbox"
                  checked={petFriendly}
                  onChange={(e) => {
                    const checked = e.target.checked;
                    setPetFriendly(checked);
                    applyFilters({ petFriendly: checked ? "true" : undefined });
                  }}
                  className="rounded border-sage-300 text-forest-900 focus:ring-forest-800"
                />
                <span>Pet-Friendly (Non-toxic)</span>
              </label>

              <label className="flex items-center gap-2.5 text-xs text-charcoal cursor-pointer">
                <input
                  type="checkbox"
                  checked={airPurifying}
                  onChange={(e) => {
                    const checked = e.target.checked;
                    setAirPurifying(checked);
                    applyFilters({ airPurifying: checked ? "true" : undefined });
                  }}
                  className="rounded border-sage-300 text-forest-900 focus:ring-forest-800"
                />
                <span>Air-Purifying Species</span>
              </label>
            </div>
          </div>
        </aside>

        {/* Product Grid & Pagination */}
        <main className="lg:col-span-3">
          {/* Result Count and Active Filters Pills */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <p className="text-xs text-muted-foreground font-medium">
              Showing <strong className="text-forest-950">{initialPlants.length}</strong> of{" "}
              <strong className="text-forest-950">{totalCount}</strong> botanical plants
            </p>

            {activeFiltersCount > 0 && (
              <button
                type="button"
                onClick={handleClearFilters}
                className="text-xs font-semibold text-forest-800 hover:underline"
              >
                Clear all filters ({activeFiltersCount})
              </button>
            )}
          </div>

          {/* Grid */}
          {initialPlants.length === 0 ? (
            <div className="bg-white rounded-2xl p-12 text-center border border-sage-200/80 shadow-xs">
              <div className="w-16 h-16 rounded-full bg-sage-100 flex items-center justify-center text-forest-800 mx-auto mb-4">
                <Sparkles className="w-8 h-8 opacity-70" />
              </div>
              <h3 className="font-serif text-xl font-bold text-forest-950">
                No botanical plants match your criteria
              </h3>
              <p className="text-xs text-muted-foreground mt-2 max-w-sm mx-auto">
                Try widening your price range, clearing sunlight filters, or searching for broader terms like &quot;Monstera&quot; or &quot;Indoor&quot;.
              </p>
              <button
                type="button"
                onClick={handleClearFilters}
                className="mt-6 px-6 py-2.5 rounded-full bg-forest-900 text-ivory text-xs font-semibold hover:bg-forest-800 transition-colors"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {initialPlants.map((plant) => (
                <PlantCard key={plant.id} plant={plant} />
              ))}
            </div>
          )}

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="mt-12 flex items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="px-4 py-2 rounded-xl border border-sage-200 text-xs font-semibold text-forest-900 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-white"
              >
                Previous
              </button>

              {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => handlePageChange(p)}
                  className={`w-9 h-9 rounded-xl text-xs font-bold transition-colors ${
                    p === currentPage
                      ? "bg-forest-900 text-ivory"
                      : "border border-sage-200 text-charcoal hover:bg-white"
                  }`}
                >
                  {p}
                </button>
              ))}

              <button
                type="button"
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="px-4 py-2 rounded-xl border border-sage-200 text-xs font-semibold text-forest-900 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-white"
              >
                Next
              </button>
            </div>
          )}
        </main>
      </div>

      {/* Mobile Filters Slideover Modal */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden overflow-hidden">
          <div
            onClick={() => setMobileFiltersOpen(false)}
            className="absolute inset-0 bg-charcoal-950/60 backdrop-blur-xs"
          />
          <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
            <div className="w-screen max-w-xs bg-white p-6 shadow-2xl flex flex-col justify-between overflow-y-auto">
              <div className="space-y-6">
                <div className="flex items-center justify-between pb-4 border-b border-sage-200">
                  <h3 className="font-serif text-lg font-bold text-forest-950">Filters</h3>
                  <button
                    type="button"
                    onClick={() => setMobileFiltersOpen(false)}
                    className="p-1 rounded-full text-charcoal hover:bg-sage-100"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Mobile Categories */}
                <div>
                  <label className="block text-xs font-bold text-forest-950 uppercase tracking-wider mb-2">
                    Category
                  </label>
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="w-full p-2.5 text-xs rounded-xl border border-sage-200 bg-ivory/50"
                  >
                    <option value="all">All Categories</option>
                    {categories.map((c) => (
                      <option key={c.slug} value={c.slug}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Mobile Sunlight */}
                <div>
                  <label className="block text-xs font-bold text-forest-950 uppercase tracking-wider mb-2">
                    Sunlight
                  </label>
                  <select
                    value={selectedSunlight}
                    onChange={(e) => setSelectedSunlight(e.target.value)}
                    className="w-full p-2.5 text-xs rounded-xl border border-sage-200 bg-ivory/50"
                  >
                    <option value="ALL">Any Sunlight</option>
                    <option value="LOW_LIGHT">Low Light</option>
                    <option value="INDIRECT">Indirect Light</option>
                    <option value="BRIGHT_INDIRECT">Bright Indirect</option>
                    <option value="DIRECT">Direct Sunlight</option>
                  </select>
                </div>

                {/* Mobile Care */}
                <div>
                  <label className="block text-xs font-bold text-forest-950 uppercase tracking-wider mb-2">
                    Care Level
                  </label>
                  <select
                    value={selectedDifficulty}
                    onChange={(e) => setSelectedDifficulty(e.target.value)}
                    className="w-full p-2.5 text-xs rounded-xl border border-sage-200 bg-ivory/50"
                  >
                    <option value="ALL">All Care Levels</option>
                    <option value="EASY">Beginner (Easy)</option>
                    <option value="MODERATE">Moderate</option>
                    <option value="EXPERT">Expert</option>
                  </select>
                </div>

                {/* Mobile Checkboxes */}
                <div className="space-y-3 pt-2">
                  <label className="flex items-center gap-2 text-xs">
                    <input
                      type="checkbox"
                      checked={petFriendly}
                      onChange={(e) => setPetFriendly(e.target.checked)}
                      className="rounded border-sage-300 text-forest-900"
                    />
                    <span>Pet-Safe Only</span>
                  </label>
                  <label className="flex items-center gap-2 text-xs">
                    <input
                      type="checkbox"
                      checked={airPurifying}
                      onChange={(e) => setAirPurifying(e.target.checked)}
                      className="rounded border-sage-300 text-forest-900"
                    />
                    <span>Air Purifying</span>
                  </label>
                </div>
              </div>

              <div className="pt-6 border-t border-sage-200 space-y-2">
                <button
                  type="button"
                  onClick={() => {
                    applyFilters();
                    setMobileFiltersOpen(false);
                  }}
                  className="w-full py-3 rounded-xl bg-forest-900 text-ivory text-xs font-semibold hover:bg-forest-800"
                >
                  Apply Filters
                </button>
                <button
                  type="button"
                  onClick={() => {
                    handleClearFilters();
                    setMobileFiltersOpen(false);
                  }}
                  className="w-full py-2.5 rounded-xl border border-sage-200 text-charcoal text-xs font-semibold hover:bg-sage-50"
                >
                  Reset
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ShopClient;

