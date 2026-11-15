"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Sprout,
  Droplets,
  Sparkles,
  Calendar,
  CheckCircle2,
  Clock,
  Plus,
  Heart,
  AlertTriangle,
  BookOpen,
  MapPin,
  Check,
  ChevronRight,
  X,
} from "lucide-react";
import { UserPlant, CareTask } from "@/types";
import { formatDate } from "@/lib/utils";

interface GardenClientProps {
  initialCollections: UserPlant[];
  initialStats: {
    totalPlants: number;
    pendingTasks: number;
    completedTasks: number;
    needingAttention: number;
  };
  initialUpcomingTasks: CareTask[];
}

export function GardenClient({
  initialCollections,
  initialStats,
  initialUpcomingTasks,
}: GardenClientProps) {
  const [collections, setCollections] = useState<UserPlant[]>(initialCollections);
  const [stats, setStats] = useState(initialStats);
  const [upcomingTasks, setUpcomingTasks] = useState<CareTask[]>(initialUpcomingTasks);
  const [completedTaskIds, setCompletedTaskIds] = useState<string[]>([]);

  // Add Plant Modal state
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newNickname, setNewNickname] = useState("");
  const [newLocation, setNewLocation] = useState("Living Room");
  const [newNotes, setNewNotes] = useState("");
  const [selectedPlantSlug, setSelectedPlantSlug] = useState("monstera-deliciosa");
  const [activeTab, setActiveTab] = useState<"collection" | "tasks" | "journal">("collection");

  const handleMarkComplete = async (taskId: string) => {
    setCompletedTaskIds((prev) => [...prev, taskId]);

    // Optimistic UI updates
    setUpcomingTasks((prev) => prev.filter((t) => t.id !== taskId));
    setStats((prev) => ({
      ...prev,
      pendingTasks: Math.max(0, prev.pendingTasks - 1),
      completedTasks: prev.completedTasks + 1,
    }));

    try {
      await fetch(`/api/care/tasks/${taskId}/complete`, { method: "POST" });
    } catch {
      // Keep optimistic
    }
  };

  const handleAddPlant = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNickname.trim()) return;

    try {
      const res = await fetch("/api/care/collection", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          plantId: "plant-1",
          nickname: newNickname.trim(),
          location: newLocation,
          notes: newNotes,
        }),
      });

      if (res.ok) {
        setIsAddModalOpen(false);
        setNewNickname("");
        setNewNotes("");
        // Reload or update stats
        setStats((prev) => ({ ...prev, totalPlants: prev.totalPlants + 1 }));
      }
    } catch {
      setIsAddModalOpen(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Top Garden Dashboard Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <div className="bg-white p-6 rounded-3xl border border-sage-200/80 shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-forest-900 text-ivory flex items-center justify-center flex-shrink-0">
            <Sprout className="w-6 h-6 text-sage-300" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">
              Total Plants
            </p>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-forest-950 mt-0.5">
              {stats.totalPlants}
            </h3>
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-sage-200/80 shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-forest-50 text-forest-800 flex items-center justify-center flex-shrink-0">
            <Clock className="w-6 h-6 text-gold-500" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">
              Pending Tasks
            </p>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-forest-950 mt-0.5">
              {stats.pendingTasks}
            </h3>
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-sage-200/80 shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-green-50 text-green-700 flex items-center justify-center flex-shrink-0">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">
              Completed Care
            </p>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-forest-950 mt-0.5">
              {stats.completedTasks}
            </h3>
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-sage-200/80 shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-sage-50 text-forest-800 flex items-center justify-center flex-shrink-0">
            <Heart className="w-6 h-6 text-forest-700" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">
              Attention Needed
            </p>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-forest-950 mt-0.5">
              {stats.needingAttention === 0 ? "0 (All Thriving)" : stats.needingAttention}
            </h3>
          </div>
        </div>
      </div>

      {/* Tabs and Add Plant Action */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-sage-200 pb-4">
        <div className="flex items-center gap-2">
          {[
            { id: "collection", label: `My Living Flora (${collections.length})` },
            { id: "tasks", label: `Care Calendar (${upcomingTasks.length})` },
            { id: "journal", label: "Botanical Growth Journal" },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                activeTab === tab.id
                  ? "bg-forest-900 text-ivory shadow-xs"
                  : "bg-white text-charcoal hover:bg-sage-100/60"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setIsAddModalOpen(true)}
          className="px-4 py-2 rounded-xl bg-forest-900 text-ivory text-xs font-semibold hover:bg-forest-800 transition-colors flex items-center gap-1.5 shadow-sm"
        >
          <Plus className="w-4 h-4" />
          <span>Add Plant to Garden</span>
        </button>
      </div>

      {/* Tab 1: Collection Grid */}
      {activeTab === "collection" && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {collections.map((col) => {
            const img =
              col.plant?.images?.find((i) => i.isPrimary)?.url ||
              col.plant?.images?.[0]?.url ||
              "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&w=600&q=80";

            return (
              <div
                key={col.id}
                className="bg-white rounded-3xl p-6 border border-sage-200/80 shadow-xs hover:shadow-xl transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between mb-4">
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase bg-green-100 text-green-800">
                      {col.healthStatus}
                    </span>
                    <span className="text-[11px] text-muted-foreground flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-forest-700" />
                      <span>{col.location}</span>
                    </span>
                  </div>

                  <div className="flex items-center gap-4 mb-4">
                    <div className="relative w-20 h-20 rounded-2xl overflow-hidden bg-sage-50 flex-shrink-0">
                      <Image src={img} alt={col.nickname} fill className="object-cover" />
                    </div>
                    <div>
                      <h4 className="font-serif text-lg font-bold text-forest-950">
                        &quot;{col.nickname}&quot;
                      </h4>
                      <p className="font-serif text-xs italic text-muted-foreground">
                        {col.plant?.botanicalName || "Tropical Plant"}
                      </p>
                      <p className="text-[11px] text-muted-foreground mt-1">
                        Acquired on {formatDate(col.acquiredDate)}
                      </p>
                    </div>
                  </div>

                  {/* Scheduled Care Indicators */}
                  <div className="space-y-2 pt-3 border-t border-sage-100 text-xs">
                    <div className="flex items-center justify-between text-charcoal">
                      <span className="flex items-center gap-1.5 text-muted-foreground">
                        <Droplets className="w-3.5 h-3.5 text-forest-600" />
                        Next Watering:
                      </span>
                      <strong className="text-forest-950">{formatDate(col.nextWaterDate)}</strong>
                    </div>

                    <div className="flex items-center justify-between text-charcoal">
                      <span className="flex items-center gap-1.5 text-muted-foreground">
                        <Sparkles className="w-3.5 h-3.5 text-gold-500" />
                        Next Fertilizing:
                      </span>
                      <strong className="text-forest-950">{formatDate(col.nextFertilizeDate)}</strong>
                    </div>
                  </div>

                  {col.notes && (
                    <div className="mt-4 p-3 rounded-xl bg-sage-50/70 border border-sage-200/50 text-[11px] text-charcoal-700 italic">
                      &quot;{col.notes}&quot;
                    </div>
                  )}
                </div>

                <div className="mt-6 pt-4 border-t border-sage-100 flex items-center justify-between">
                  <Link
                    href={`/shop/${col.plant?.slug}`}
                    className="text-xs font-semibold text-forest-900 hover:text-forest-700 flex items-center gap-1"
                  >
                    <span>View Botanical Guide</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Tab 2: Upcoming Care Calendar & Tasks */}
      {activeTab === "tasks" && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-sage-200/80 shadow-xs space-y-6">
          <div>
            <h3 className="font-serif text-xl font-bold text-forest-950 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-forest-900" />
              <span>Upcoming Care Tasks & Rituals</span>
            </h3>
            <p className="text-xs text-muted-foreground mt-1">
              Mark tasks as completed when performed to auto-calculate the next seasonal rotation.
            </p>
          </div>

          {upcomingTasks.length === 0 ? (
            <div className="p-12 text-center text-xs text-muted-foreground bg-sage-50 rounded-2xl">
              <CheckCircle2 className="w-8 h-8 text-green-600 mx-auto mb-2" />
              <p className="font-serif font-bold text-forest-950 text-sm">
                All scheduled care tasks are complete!
              </p>
              <p className="mt-1">Your botanical companions are hydrated and nourished.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {upcomingTasks.map((task) => (
                <div
                  key={task.id}
                  className="p-4 rounded-2xl bg-ivory/60 border border-sage-200/70 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-forest-900 text-ivory flex items-center justify-center flex-shrink-0">
                      {task.type === "WATER" ? (
                        <Droplets className="w-5 h-5 text-sage-200" />
                      ) : (
                        <Sparkles className="w-5 h-5 text-gold-400" />
                      )}
                    </div>
                    <div>
                      <h4 className="font-serif text-sm font-bold text-forest-950">
                        {task.type === "WATER" ? "Watering Ritual" : "Botanical Fertilizing"}
                      </h4>
                      <p className="text-xs text-muted-foreground">
                        Scheduled for: <strong className="text-forest-900">{formatDate(task.dueDate)}</strong>
                        {task.notes && ` • ${task.notes}`}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleMarkComplete(task.id)}
                    className="w-full sm:w-auto px-4 py-2 rounded-xl bg-forest-900 text-ivory text-xs font-semibold hover:bg-forest-800 transition-colors flex items-center justify-center gap-1.5 shadow-xs"
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>Mark as Done</span>
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tab 3: Botanical Growth Journal */}
      {activeTab === "journal" && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-sage-200/80 shadow-xs space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-sage-100">
            <div>
              <h3 className="font-serif text-xl font-bold text-forest-950 flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-forest-900" />
                <span>Botanical Growth Journal</span>
              </h3>
              <p className="text-xs text-muted-foreground mt-1">
                Log observations, seasonal leaf fenestrations, repotting rituals, and growth milestones.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            {collections.map((col) => (
              <div
                key={col.id}
                className="p-5 rounded-2xl bg-forest-50/50 border border-sage-200/60 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <h4 className="font-serif text-base font-bold text-forest-950">
                    &quot;{col.nickname}&quot; ({col.plant?.name})
                  </h4>
                  <span className="text-xs text-muted-foreground">
                    Added {formatDate(col.acquiredDate)}
                  </span>
                </div>
                <p className="text-xs text-charcoal-700 leading-relaxed">
                  {col.notes ||
                    "No growth journal entries yet. Record your first leaf emergence or soil refresh notes here."}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Add Plant to Garden Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal-950/60 backdrop-blur-xs">
          <div className="w-full max-w-md bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-sage-200 space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-sage-100">
              <h3 className="font-serif text-lg font-bold text-forest-950 flex items-center gap-2">
                <Sprout className="w-5 h-5 text-forest-900" />
                <span>Add Plant to Garden Sanctuary</span>
              </h3>
              <button
                type="button"
                onClick={() => setIsAddModalOpen(false)}
                className="p-1 rounded-full text-charcoal hover:bg-sage-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddPlant} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-forest-950 uppercase tracking-wider mb-1.5">
                  Plant Nickname
                </label>
                <input
                  type="text"
                  required
                  value={newNickname}
                  onChange={(e) => setNewNickname(e.target.value)}
                  placeholder="e.g. Monty, Athena, Sunny"
                  className="w-full px-4 py-2.5 rounded-xl border border-sage-200 text-xs text-charcoal bg-ivory/40 focus:outline-none focus:ring-2 focus:ring-forest-800"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-forest-950 uppercase tracking-wider mb-1.5">
                  Sanctuary Placement
                </label>
                <select
                  value={newLocation}
                  onChange={(e) => setNewLocation(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-sage-200 text-xs text-charcoal bg-ivory/40 focus:outline-none focus:ring-2 focus:ring-forest-800"
                >
                  <option value="Living Room">Living Room Window</option>
                  <option value="Bedroom">Bedroom Sanctuary</option>
                  <option value="Office">Home Office Desk</option>
                  <option value="Balcony">Sunny Balcony</option>
                  <option value="Garden">Outdoor Courtyard</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-forest-950 uppercase tracking-wider mb-1.5">
                  Initial Notes (Optional)
                </label>
                <textarea
                  rows={3}
                  value={newNotes}
                  onChange={(e) => setNewNotes(e.target.value)}
                  placeholder="e.g. Acclimated near morning east window..."
                  className="w-full px-4 py-2 text-xs rounded-xl border border-sage-200 text-charcoal bg-ivory/40 focus:outline-none focus:ring-2 focus:ring-forest-800"
                />
              </div>

              <div className="pt-4 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-sage-200 text-xs font-semibold text-charcoal hover:bg-sage-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 rounded-xl bg-forest-900 text-ivory text-xs font-semibold hover:bg-forest-800 shadow-md"
                >
                  Add to Garden
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default GardenClient;

