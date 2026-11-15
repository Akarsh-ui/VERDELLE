"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import React from "react";
import { Sparkles } from "lucide-react";

const BotanicalHeroCanvas = dynamic(
  () => import("@/components/3d/BotanicalHeroCanvas").then((mod) => mod.BotanicalHeroCanvas),
  {
    ssr: false,
    loading: () => (
      <div className="relative w-full h-[520px] lg:h-[620px] rounded-3xl overflow-hidden bg-forest-900/10 flex items-center justify-center">
        <Image
          src="https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&w=1000&q=80"
          alt="Verdélle Botanical Hero Plant"
          fill
          className="object-cover opacity-80"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-950/60 via-transparent to-transparent" />
        <div className="absolute bottom-8 left-8 right-8 flex items-center justify-between p-4 rounded-2xl bg-forest-900/80 backdrop-blur-md text-ivory border border-gold-400/20">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-gold-400 animate-spin" />
            <span className="text-xs font-serif tracking-wide">
              Initializing 3D Botanical Sanctuary...
            </span>
          </div>
        </div>
      </div>
    ),
  }
);

export function Hero3DWrapper() {
  return <BotanicalHeroCanvas />;
}

export default Hero3DWrapper;

