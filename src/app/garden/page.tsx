import React from "react";
import { Metadata } from "next";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { PlantCareService } from "@/services/plant-care.service";
import { GardenClient } from "@/features/plant-care/GardenClient";

export const metadata: Metadata = {
  title: "My Verdélle Garden — Care Ecosystem & Dashboard | VERDÉLLE",
  description:
    "Manage your personal plant collection, scheduled watering reminders, fertilizing cycles, and growth journal.",
};

export default async function GardenPage() {
  const session = await getServerSession(authOptions);
  // @ts-expect-error id on custom session
  const userId = session?.user?.id || "user-customer-demo";

  const { collections, stats, upcomingTasks } = await PlantCareService.getUserGarden(userId);

  return (
    <div className="bg-ivory min-h-screen py-10 sm:py-16">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center sm:text-left">
          <p className="text-xs uppercase tracking-widest text-gold-600 font-semibold mb-1">
            Personal Care Sanctuary
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-forest-950">
            My Verdélle Garden
          </h1>
          <p className="text-sm text-charcoal-700 mt-2 max-w-2xl leading-relaxed">
            Your living digital ecosystem. Track individual specimen nicknames, monitor moisture reminders, and log growth milestones.
          </p>
        </div>

        <GardenClient
          initialCollections={collections}
          initialStats={stats}
          initialUpcomingTasks={upcomingTasks}
        />
      </div>
    </div>
  );
}

