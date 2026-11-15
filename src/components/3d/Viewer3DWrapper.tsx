"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import React from "react";
import { Sparkles } from "lucide-react";

interface Viewer3DWrapperProps {
  modelType?: string | null;
  model3DUrl?: string | null;
  fallbackImageUrl: string;
  plantName: string;
}

const InteractivePlantViewer = dynamic(
  () => import("@/components/3d/InteractivePlantViewer").then((mod) => mod.InteractivePlantViewer),
  {
    ssr: false,
    loading: () => (
      <div className="relative w-full h-[450px] lg:h-[540px] rounded-2xl overflow-hidden bg-sage-50 flex items-center justify-center">
        <div className="flex flex-col items-center gap-2 text-forest-900">
          <Sparkles className="w-6 h-6 text-gold-500 animate-spin" />
          <span className="text-xs font-serif font-medium">Preparing Botanical 3D Model...</span>
        </div>
      </div>
    ),
  }
);

export function Viewer3DWrapper(props: Viewer3DWrapperProps) {
  return <InteractivePlantViewer {...props} />;
}

export default Viewer3DWrapper;

