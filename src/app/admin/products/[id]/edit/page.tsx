"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  Sparkles,
  Upload,
  Plus,
  Trash2,
  Check,
  AlertCircle,
  Sprout,
} from "lucide-react";

const CATEGORIES = [
  { id: "indoor-plants", name: "Indoor Plants" },
  { id: "outdoor-plants", name: "Outdoor Plants" },
  { id: "flowering-plants", name: "Flowering Plants" },
  { id: "succulents", name: "Succulents & Cacti" },
  { id: "air-purifying", name: "Air-Purifying Plants" },
  { id: "low-maintenance", name: "Low-Maintenance Plants" },
  { id: "pet-friendly", name: "Pet-Friendly Plants" },
];

const SUNLIGHT_OPTIONS = [
  { value: "LOW_LIGHT", label: "Low Light" },
  { value: "INDIRECT", label: "Indirect Light" },
  { value: "BRIGHT_INDIRECT", label: "Bright Indirect Light" },
  { value: "DIRECT", label: "Direct Sunlight" },
];

const DIFFICULTY_OPTIONS = [
  { value: "EASY", label: "Easy (Beginner Friendly)" },
  { value: "MODERATE", label: "Moderate" },
  { value: "EXPERT", label: "Expert" },
];

const SIZE_OPTIONS = [
  { value: "SMALL", label: "Small (< 30cm)" },
  { value: "MEDIUM", label: "Medium (30-60cm)" },
  { value: "LARGE", label: "Large (60-120cm)" },
  { value: "EXTRA_LARGE", label: "Extra Large (> 120cm)" },
];

const PLACEMENT_OPTIONS = [
  "Living Room",
  "Bedroom",
  "Office",
  "Balcony",
  "Garden",
];

interface EditProductPageProps {
  params: { id: string };
}

export default function EditProductPage({ params }: EditProductPageProps) {
  const router = useRouter();
  const plantId = params.id;

  const [fetching, setFetching] = useState(true);
  const [name, setName] = useState("");
  const [botanicalName, setBotanicalName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [discountPrice, setDiscountPrice] = useState("");
  const [stock, setStock] = useState("");
  const [sku, setSku] = useState("");
  const [categoryId, setCategoryId] = useState(CATEGORIES[0].id);
  const [sunlight, setSunlight] = useState("BRIGHT_INDIRECT");
  const [difficulty, setDifficulty] = useState("EASY");
  const [size, setSize] = useState("MEDIUM");
  const [heightCm, setHeightCm] = useState("45");
  const [potDiameterCm, setPotDiameterCm] = useState("18");
  const [isPetFriendly, setIsPetFriendly] = useState(false);
  const [isAirPurifying, setIsAirPurifying] = useState(true);
  const [isFeatured, setIsFeatured] = useState(false);
  const [isBestSeller, setIsBestSeller] = useState(false);
  const [placements, setPlacements] = useState<string[]>([]);
  const [imageUrls, setImageUrls] = useState<string[]>([]);
  const [uploading, setUploading] = useState(false);

  const [loading, setLoading] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    async function loadPlant() {
      try {
        const res = await fetch(`/api/admin/products/${plantId}`);
        if (res.ok) {
          const plant = await res.json();
          setName(plant.name || "");
          setBotanicalName(plant.botanicalName || "");
          setDescription(plant.description || "");
          setPrice(plant.price?.toString() || "");
          setDiscountPrice(plant.discountPrice ? plant.discountPrice.toString() : "");
          setStock(plant.stock?.toString() || "0");
          setSku(plant.sku || "");
          setCategoryId(plant.categoryId || CATEGORIES[0].id);
          setSunlight(plant.sunlight || "BRIGHT_INDIRECT");
          setDifficulty(plant.difficulty || "EASY");
          setSize(plant.size || "MEDIUM");
          setHeightCm(plant.heightCm?.toString() || "45");
          setPotDiameterCm(plant.potDiameterCm?.toString() || "18");
          setIsPetFriendly(!!plant.isPetFriendly);
          setIsAirPurifying(!!plant.isAirPurifying);
          setIsFeatured(!!plant.isFeatured);
          setIsBestSeller(!!plant.isBestSeller);
          setPlacements(plant.suitablePlacements || ["Living Room"]);
          const imgs = (plant.images || []).map((img: any) =>
            typeof img === "string" ? img : img.url
          );
          setImageUrls(
            imgs.length > 0
              ? imgs
              : ["https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&w=800&q=80"]
          );
        } else {
          setError("Failed to load specimen data.");
        }
      } catch {
        setError("Network error loading specimen.");
      } finally {
        setFetching(false);
      }
    }

    loadPlant();
  }, [plantId]);

  const togglePlacement = (placement: string) => {
    setPlacements((prev) =>
      prev.includes(placement)
        ? prev.filter((p) => p !== placement)
        : [...prev, placement]
    );
  };

  const handleAddImageUrl = () => {
    setImageUrls((prev) => [...prev, ""]);
  };

  const handleUpdateImageUrl = (idx: number, val: string) => {
    setImageUrls((prev) => {
      const copy = [...prev];
      copy[idx] = val;
      return copy;
    });
  };

  const handleRemoveImageUrl = (idx: number) => {
    setImageUrls((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setError("");

    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      if (res.ok) {
        const data = await res.json();
        if (data.url) {
          setImageUrls((prev) => [...prev.filter((u) => u.trim() !== ""), data.url]);
        }
      } else {
        const err = await res.json().catch(() => ({}));
        setError(err.error || "Image upload failed.");
      }
    } catch {
      setError("Network error uploading image.");
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const cleanImages = imageUrls.filter((u) => u.trim().length > 0);
      if (cleanImages.length === 0) {
        setError("Please provide at least one product image URL.");
        setLoading(false);
        return;
      }

      const payload = {
        name: name.trim(),
        botanicalName: botanicalName.trim(),
        description: description.trim(),
        price: parseFloat(price),
        discountPrice: discountPrice ? parseFloat(discountPrice) : null,
        stock: parseInt(stock, 10),
        sku: sku.trim().toUpperCase(),
        categoryId,
        sunlight,
        difficulty,
        size,
        heightCm: parseInt(heightCm, 10),
        potDiameterCm: parseInt(potDiameterCm, 10),
        isPetFriendly,
        isAirPurifying,
        isFeatured,
        isBestSeller,
        suitablePlacements: placements,
        images: cleanImages,
      };

      const res = await fetch(`/api/admin/products/${plantId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        setSuccess(true);
        setTimeout(() => {
          router.push("/admin/products");
          router.refresh();
        }, 1200);
      } else {
        const data = await res.json().catch(() => ({}));
        setError(data.error || "Failed to update specimen.");
        setLoading(false);
      }
    } catch {
      setError("An unexpected network error occurred.");
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm(`Are you sure you want to permanently remove "${name}" from the catalog?`)) {
      return;
    }

    setDeleting(true);
    setError("");

    try {
      const res = await fetch(`/api/admin/products/${plantId}`, {
        method: "DELETE",
      });

      if (res.ok) {
        router.push("/admin/products");
        router.refresh();
      } else {
        const data = await res.json().catch(() => ({}));
        setError(data.error || "Failed to delete specimen.");
        setDeleting(false);
      }
    } catch {
      setError("Network error deleting specimen.");
      setDeleting(false);
    }
  };

  if (fetching) {
    return (
      <div className="max-w-4xl mx-auto py-16 text-center space-y-3">
        <Sparkles className="w-8 h-8 text-gold-500 animate-spin mx-auto" />
        <p className="text-xs text-muted-foreground font-medium">
          Retrieving botanical specimen profile...
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12">
      {/* Top Bar */}
      <div className="flex items-center justify-between">
        <Link
          href="/admin/products"
          className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-forest-900 transition-colors font-medium"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Catalog</span>
        </Link>
        <span className="text-xs uppercase tracking-widest text-forest-700 font-bold">
          Botanical Specimen Editor
        </span>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-bold text-forest-950 flex items-center gap-2.5">
            <Sprout className="w-7 h-7 text-forest-700" />
            <span>Edit {name || "Specimen"}</span>
          </h1>
          <p className="text-xs text-muted-foreground mt-1">
            SKU: <span className="font-mono font-bold text-forest-900">{sku}</span>
          </p>
        </div>

        <button
          type="button"
          onClick={handleDelete}
          disabled={deleting}
          className="px-4 py-2 rounded-xl border border-red-200 text-red-700 text-xs font-semibold hover:bg-red-50 transition-colors inline-flex items-center gap-1.5 w-fit"
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span>{deleting ? "Removing..." : "Delete Specimen"}</span>
        </button>
      </div>

      {error && (
        <div className="p-4 rounded-2xl bg-red-50 border border-red-200 flex items-center gap-2.5 text-xs text-red-800">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {success && (
        <div className="p-4 rounded-2xl bg-green-50 border border-green-200 flex items-center gap-2.5 text-xs text-green-800">
          <Check className="w-4 h-4 flex-shrink-0" />
          <span>Specimen profile updated! Redirecting to catalog...</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Nomenclature */}
        <div className="bg-white rounded-3xl border border-sage-200/80 p-6 sm:p-8 space-y-5 shadow-xs">
          <h2 className="font-serif text-lg font-bold text-forest-950 border-b border-sage-100 pb-3">
            Botanical Nomenclature & Identity
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-forest-950 uppercase tracking-wider mb-1.5">
                Common Specimen Name *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-sage-200 text-xs text-charcoal bg-ivory/40 focus:outline-none focus:ring-2 focus:ring-forest-800"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-forest-950 uppercase tracking-wider mb-1.5">
                Botanical / Latin Name *
              </label>
              <input
                type="text"
                required
                value={botanicalName}
                onChange={(e) => setBotanicalName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-sage-200 text-xs text-charcoal bg-ivory/40 focus:outline-none focus:ring-2 focus:ring-forest-800 italic"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-forest-950 uppercase tracking-wider mb-1.5">
                SKU Identifier *
              </label>
              <input
                type="text"
                required
                value={sku}
                onChange={(e) => setSku(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-sage-200 text-xs font-mono uppercase text-charcoal bg-ivory/40 focus:outline-none focus:ring-2 focus:ring-forest-800"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-forest-950 uppercase tracking-wider mb-1.5">
                Botanical Category *
              </label>
              <select
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-sage-200 text-xs text-charcoal bg-ivory/40 focus:outline-none focus:ring-2 focus:ring-forest-800"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-forest-950 uppercase tracking-wider mb-1.5">
              Botanical Description & Editorial Narrative *
            </label>
            <textarea
              required
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-sage-200 text-xs text-charcoal bg-ivory/40 focus:outline-none focus:ring-2 focus:ring-forest-800 resize-none"
            />
          </div>
        </div>

        {/* Pricing & Glasshouse Inventory */}
        <div className="bg-white rounded-3xl border border-sage-200/80 p-6 sm:p-8 space-y-5 shadow-xs">
          <h2 className="font-serif text-lg font-bold text-forest-950 border-b border-sage-100 pb-3">
            Pricing, Acclimatization & Glasshouse Stock
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-forest-950 uppercase tracking-wider mb-1.5">
                Standard Retail Price (INR) *
              </label>
              <input
                type="number"
                required
                min="0"
                step="1"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-sage-200 text-xs font-semibold text-charcoal bg-ivory/40 focus:outline-none focus:ring-2 focus:ring-forest-800"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-forest-950 uppercase tracking-wider mb-1.5">
                Discount / Sanctuary Price (INR)
              </label>
              <input
                type="number"
                min="0"
                step="1"
                value={discountPrice}
                onChange={(e) => setDiscountPrice(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-sage-200 text-xs text-charcoal bg-ivory/40 focus:outline-none focus:ring-2 focus:ring-forest-800"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-forest-950 uppercase tracking-wider mb-1.5">
                Available Glasshouse Units *
              </label>
              <input
                type="number"
                required
                min="0"
                step="1"
                value={stock}
                onChange={(e) => setStock(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-sage-200 text-xs text-charcoal bg-ivory/40 focus:outline-none focus:ring-2 focus:ring-forest-800"
              />
            </div>
          </div>
        </div>

        {/* Horticultural Parameters */}
        <div className="bg-white rounded-3xl border border-sage-200/80 p-6 sm:p-8 space-y-5 shadow-xs">
          <h2 className="font-serif text-lg font-bold text-forest-950 border-b border-sage-100 pb-3">
            Horticultural Attributes & Care Profile
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-forest-950 uppercase tracking-wider mb-1.5">
                Sunlight Exposure
              </label>
              <select
                value={sunlight}
                onChange={(e) => setSunlight(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-sage-200 text-xs text-charcoal bg-ivory/40 focus:outline-none focus:ring-2 focus:ring-forest-800"
              >
                {SUNLIGHT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-forest-950 uppercase tracking-wider mb-1.5">
                Maintenance Level
              </label>
              <select
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-sage-200 text-xs text-charcoal bg-ivory/40 focus:outline-none focus:ring-2 focus:ring-forest-800"
              >
                {DIFFICULTY_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-forest-950 uppercase tracking-wider mb-1.5">
                Specimen Scale
              </label>
              <select
                value={size}
                onChange={(e) => setSize(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-sage-200 text-xs text-charcoal bg-ivory/40 focus:outline-none focus:ring-2 focus:ring-forest-800"
              >
                {SIZE_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-forest-950 uppercase tracking-wider mb-1.5">
                Approximate Height (cm)
              </label>
              <input
                type="number"
                min="5"
                value={heightCm}
                onChange={(e) => setHeightCm(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-sage-200 text-xs text-charcoal bg-ivory/40 focus:outline-none focus:ring-2 focus:ring-forest-800"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-forest-950 uppercase tracking-wider mb-1.5">
                Ceramic Pot Diameter (cm)
              </label>
              <input
                type="number"
                min="5"
                value={potDiameterCm}
                onChange={(e) => setPotDiameterCm(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-sage-200 text-xs text-charcoal bg-ivory/40 focus:outline-none focus:ring-2 focus:ring-forest-800"
              />
            </div>
          </div>

          {/* Placement Checkboxes */}
          <div>
            <label className="block text-xs font-bold text-forest-950 uppercase tracking-wider mb-2">
              Suitable Living Sanctuary Placements
            </label>
            <div className="flex flex-wrap gap-2.5">
              {PLACEMENT_OPTIONS.map((p) => {
                const active = placements.includes(p);
                return (
                  <button
                    key={p}
                    type="button"
                    onClick={() => togglePlacement(p)}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all border ${
                      active
                        ? "bg-forest-900 text-ivory border-forest-900 shadow-xs"
                        : "bg-sage-50 text-charcoal border-sage-200 hover:bg-sage-100"
                    }`}
                  >
                    {active ? "✓ " : "+ "}
                    {p}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Safety & Badges */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2">
            <label className="flex items-center gap-2 text-xs font-semibold text-charcoal cursor-pointer">
              <input
                type="checkbox"
                checked={isPetFriendly}
                onChange={(e) => setIsPetFriendly(e.target.checked)}
                className="w-4 h-4 rounded text-forest-900 focus:ring-forest-800"
              />
              <span>Pet Friendly</span>
            </label>

            <label className="flex items-center gap-2 text-xs font-semibold text-charcoal cursor-pointer">
              <input
                type="checkbox"
                checked={isAirPurifying}
                onChange={(e) => setIsAirPurifying(e.target.checked)}
                className="w-4 h-4 rounded text-forest-900 focus:ring-forest-800"
              />
              <span>Air Purifying</span>
            </label>

            <label className="flex items-center gap-2 text-xs font-semibold text-charcoal cursor-pointer">
              <input
                type="checkbox"
                checked={isFeatured}
                onChange={(e) => setIsFeatured(e.target.checked)}
                className="w-4 h-4 rounded text-forest-900 focus:ring-forest-800"
              />
              <span>Featured Homepage</span>
            </label>

            <label className="flex items-center gap-2 text-xs font-semibold text-charcoal cursor-pointer">
              <input
                type="checkbox"
                checked={isBestSeller}
                onChange={(e) => setIsBestSeller(e.target.checked)}
                className="w-4 h-4 rounded text-forest-900 focus:ring-forest-800"
              />
              <span>Best Seller</span>
            </label>
          </div>
        </div>

        {/* Botanical Visual Imagery */}
        <div className="bg-white rounded-3xl border border-sage-200/80 p-6 sm:p-8 space-y-5 shadow-xs">
          <div className="flex items-center justify-between border-b border-sage-100 pb-3">
            <h2 className="font-serif text-lg font-bold text-forest-950">
              High-Resolution Botanical Photography
            </h2>

            <label className="cursor-pointer px-3 py-1.5 rounded-xl bg-sage-100 hover:bg-sage-200 text-forest-900 text-xs font-semibold transition-colors flex items-center gap-1.5">
              <Upload className="w-3.5 h-3.5" />
              <span>{uploading ? "Uploading..." : "Upload Image"}</span>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                disabled={uploading}
                className="hidden"
              />
            </label>
          </div>

          <div className="space-y-3">
            {imageUrls.map((url, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <input
                  type="url"
                  required={idx === 0}
                  value={url}
                  onChange={(e) => handleUpdateImageUrl(idx, e.target.value)}
                  placeholder="https://images.unsplash.com/..."
                  className="flex-1 px-3.5 py-2.5 rounded-xl border border-sage-200 text-xs font-mono text-charcoal bg-ivory/40 focus:outline-none focus:ring-2 focus:ring-forest-800"
                />
                {imageUrls.length > 1 && (
                  <button
                    type="button"
                    onClick={() => handleRemoveImageUrl(idx)}
                    className="p-2.5 rounded-xl text-muted-foreground hover:text-red-700 hover:bg-red-50 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            ))}

            <button
              type="button"
              onClick={handleAddImageUrl}
              className="text-xs text-forest-800 hover:text-forest-950 font-semibold inline-flex items-center gap-1 mt-1"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Another Image URL</span>
            </button>
          </div>
        </div>

        {/* Submit Actions */}
        <div className="flex items-center justify-end gap-3 pt-4">
          <Link
            href="/admin/products"
            className="px-5 py-3 rounded-xl border border-sage-200 text-xs font-semibold text-charcoal hover:bg-white transition-colors"
          >
            Cancel
          </Link>

          <button
            type="submit"
            disabled={loading}
            className="px-7 py-3 rounded-xl bg-forest-900 text-ivory text-xs font-semibold hover:bg-forest-800 transition-colors shadow-md flex items-center gap-2 disabled:opacity-50"
          >
            {loading ? (
              <>
                <Sparkles className="w-4 h-4 animate-spin text-gold-400" />
                <span>Updating Specimen...</span>
              </>
            ) : (
              <>
                <Check className="w-4 h-4 text-gold-400" />
                <span>Save Changes to Catalog</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}

