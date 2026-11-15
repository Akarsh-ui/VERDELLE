"use client";

import React, { Suspense, useState, useRef, useMemo } from "react";
import Image from "next/image";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, ContactShadows, Environment, Html } from "@react-three/drei";
import * as THREE from "three";
import { Rotate3d, ZoomIn, Eye, Sparkles } from "lucide-react";

interface InteractivePlantViewerProps {
  modelType?: string | null;
  model3DUrl?: string | null;
  fallbackImageUrl: string;
  plantName: string;
}

// 1. Snake Plant 3D Model: Vertical sword leaves with yellow edges
function SnakePlantModel() {
  const leaves = useMemo(() => {
    return [
      { height: 2.8, width: 0.28, rot: 0, x: 0, z: 0, tilt: 0.05 },
      { height: 2.5, width: 0.25, rot: 0.8, x: 0.15, z: 0.1, tilt: 0.12 },
      { height: 2.4, width: 0.26, rot: -0.9, x: -0.15, z: 0.08, tilt: -0.1 },
      { height: 2.1, width: 0.24, rot: 2.2, x: 0.1, z: -0.12, tilt: 0.08 },
      { height: 2.0, width: 0.23, rot: -2.3, x: -0.12, z: -0.1, tilt: -0.14 },
      { height: 1.7, width: 0.22, rot: 1.4, x: 0.2, z: 0, tilt: 0.15 },
      { height: 1.6, width: 0.21, rot: -1.5, x: -0.2, z: 0.02, tilt: -0.16 },
    ];
  }, []);

  return (
    <group position={[0, -0.2, 0]}>
      {leaves.map((l, i) => (
        <group key={i} position={[l.x, 0, l.z]} rotation={[l.tilt, l.rot, 0]}>
          {/* Main green leaf body */}
          <mesh position={[0, l.height / 2, 0]} castShadow>
            <boxGeometry args={[l.width, l.height, 0.04]} />
            <meshStandardMaterial color="#22543D" roughness={0.4} />
          </mesh>
          {/* Yellow edge highlight */}
          <mesh position={[0, l.height / 2, 0]}>
            <boxGeometry args={[l.width + 0.02, l.height, 0.03]} />
            <meshStandardMaterial color="#ECC94B" roughness={0.3} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

// 2. Fiddle Leaf Fig 3D Model: Tall upright trunk with large broad leaves
function FiddleLeafModel() {
  const leaves = useMemo(() => {
    return [
      { y: 0.6, rotY: 0.4, rotX: 0.4, scale: 0.9 },
      { y: 1.1, rotY: -1.2, rotX: 0.45, scale: 1.1 },
      { y: 1.5, rotY: 1.8, rotX: 0.4, scale: 1.2 },
      { y: 1.9, rotY: -0.5, rotX: 0.35, scale: 1.3 },
      { y: 2.3, rotY: 2.5, rotX: 0.3, scale: 1.25 },
      { y: 2.6, rotY: 0.9, rotX: 0.2, scale: 1.1 },
    ];
  }, []);

  return (
    <group position={[0, -0.6, 0]}>
      {/* Central Woody Stem */}
      <mesh position={[0, 1.4, 0]} castShadow>
        <cylinderGeometry args={[0.07, 0.1, 2.8, 16]} />
        <meshStandardMaterial color="#5C4033" roughness={0.8} />
      </mesh>

      {/* Broad Fiddle-shaped Leaves */}
      {leaves.map((l, i) => (
        <group key={i} position={[0, l.y, 0]} rotation={[l.rotX, l.rotY, 0]}>
          <mesh position={[0, 0, 0.5]} rotation={[-Math.PI / 2, 0, 0]} scale={l.scale} castShadow>
            <coneGeometry args={[0.45, 1.1, 16]} />
            <meshStandardMaterial
              color="#285B43"
              roughness={0.35}
              metalness={0.05}
              side={THREE.DoubleSide}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}

// 3. Succulent Rosette 3D Model: Geometric spiral petals
function SucculentModel() {
  const petals = useMemo(() => {
    const list = [];
    const count = 28;
    for (let i = 0; i < count; i++) {
      const angle = i * 2.399; // Golden ratio spiral
      const radius = 0.1 + (i / count) * 0.75;
      const height = (i / count) * 0.35;
      const scale = 0.4 + (i / count) * 0.6;
      list.push({
        x: Math.cos(angle) * radius,
        y: height,
        z: Math.sin(angle) * radius,
        rotY: -angle,
        rotX: 0.35 + (i / count) * 0.3,
        scale,
      });
    }
    return list;
  }, []);

  return (
    <group position={[0, 0.4, 0]}>
      {petals.map((p, i) => (
        <mesh
          key={i}
          position={[p.x, p.y, p.z]}
          rotation={[p.rotX, p.rotY, 0]}
          scale={[p.scale * 0.25, p.scale * 0.15, p.scale * 0.45]}
          castShadow
        >
          <sphereGeometry args={[1, 16, 16]} />
          <meshStandardMaterial
            color={i > 18 ? "#A7B99A" : "#285B43"}
            roughness={0.4}
            metalness={0.05}
          />
        </mesh>
      ))}
    </group>
  );
}

// 4. Default Monstera / Tropical Canopy
function TropicalMonsteraModel() {
  const leaves = useMemo(() => {
    return [
      { pos: [0, 0.4, 0], rot: [0.3, 0.2, 0], scale: 1.1 },
      { pos: [-0.2, 0.3, 0.1], rot: [0.4, -1.0, 0.2], scale: 0.95 },
      { pos: [0.25, 0.35, -0.1], rot: [-0.3, 1.2, -0.3], scale: 1.05 },
      { pos: [-0.1, 0.5, -0.25], rot: [-0.4, -0.4, 0.1], scale: 1.15 },
      { pos: [0.15, 0.45, 0.2], rot: [0.5, 0.7, -0.2], scale: 0.9 },
    ];
  }, []);

  return (
    <group position={[0, 0, 0]}>
      {leaves.map((l, i) => (
        <group key={i} position={l.pos as [number, number, number]} rotation={l.rot as [number, number, number]} scale={l.scale}>
          <mesh position={[0, 0.7, 0]} rotation={[-Math.PI / 4, 0, 0]} castShadow>
            <cylinderGeometry args={[0.03, 0.04, 1.5, 8]} />
            <meshStandardMaterial color="#285B43" roughness={0.5} />
          </mesh>
          <mesh position={[0, 1.4, -0.4]} rotation={[-Math.PI / 3, 0, 0]} castShadow>
            <boxGeometry args={[0.8, 1.2, 0.03]} />
            <meshStandardMaterial color="#1D4C38" roughness={0.3} side={THREE.DoubleSide} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

// Common Glazed Ceramic Planter for Viewer
function ViewerPot() {
  return (
    <group position={[0, -0.85, 0]}>
      <mesh castShadow receiveShadow position={[0, 0.6, 0]}>
        <cylinderGeometry args={[0.9, 0.7, 1.2, 32]} />
        <meshStandardMaterial color="#F7F5ED" roughness={0.4} />
      </mesh>
      {/* Gold Ring */}
      <mesh position={[0, 1.18, 0]} castShadow>
        <torusGeometry args={[0.92, 0.03, 16, 32]} />
        <meshStandardMaterial color="#C4A46B" metalness={0.8} roughness={0.2} />
      </mesh>
      {/* Dark Soil */}
      <mesh position={[0, 1.12, 0]} receiveShadow>
        <cylinderGeometry args={[0.86, 0.86, 0.08, 32]} />
        <meshStandardMaterial color="#261E1A" roughness={0.9} />
      </mesh>
    </group>
  );
}

function BotanicalModelSelector({ modelType }: { modelType?: string | null }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.15; // Slow gentle idle spin
    }
  });

  return (
    <group ref={groupRef}>
      <ViewerPot />
      {modelType === "snake" ? (
        <SnakePlantModel />
      ) : modelType === "fiddle" ? (
        <FiddleLeafModel />
      ) : modelType === "succulent" ? (
        <SucculentModel />
      ) : (
        <TropicalMonsteraModel />
      )}
    </group>
  );
}

function Loader() {
  return (
    <Html center>
      <div className="flex flex-col items-center gap-2 bg-forest-900/80 backdrop-blur-md px-4 py-3 rounded-2xl text-ivory text-xs border border-gold-400/20 shadow-lg">
        <Sparkles className="w-5 h-5 text-gold-400 animate-spin" />
        <span>Rendering Botanical 3D Model...</span>
      </div>
    </Html>
  );
}

export function InteractivePlantViewer({
  modelType = "monstera",
  fallbackImageUrl,
  plantName,
}: InteractivePlantViewerProps) {
  const [viewMode, setViewMode] = useState<"3D" | "PHOTO">("3D");
  const [renderError, setRenderError] = useState(false);

  if (renderError || viewMode === "PHOTO") {
    return (
      <div className="relative w-full h-[450px] lg:h-[540px] rounded-2xl overflow-hidden bg-sage-50 border border-sage-200 flex items-center justify-center">
        <Image
          src={fallbackImageUrl}
          alt={plantName}
          fill
          className="object-cover"
          priority
        />
        <button
          type="button"
          onClick={() => {
            setRenderError(false);
            setViewMode("3D");
          }}
          className="absolute bottom-4 right-4 z-10 px-4 py-2 rounded-full bg-forest-900/90 text-ivory text-xs font-semibold hover:bg-forest-800 transition-all shadow-md flex items-center gap-2"
        >
          <Rotate3d className="w-4 h-4 text-gold-400" />
          <span>Switch to 3D View</span>
        </button>
      </div>
    );
  }

  return (
    <div className="relative w-full h-[450px] lg:h-[540px] rounded-2xl overflow-hidden bg-radial from-sage-50 to-ivory border border-sage-200 select-none shadow-sm">
      {/* Controls Overlay */}
      <div className="absolute top-4 left-4 z-10 flex items-center gap-2">
        <span className="px-3 py-1 rounded-full bg-forest-900/85 backdrop-blur-md text-ivory text-[11px] font-medium border border-gold-400/20 flex items-center gap-1.5 shadow-sm">
          <Rotate3d className="w-3.5 h-3.5 text-gold-400" />
          <span>360° Botanical Orbit</span>
        </span>
      </div>

      <div className="absolute bottom-4 right-4 z-10 flex items-center gap-2">
        <button
          type="button"
          onClick={() => setViewMode("PHOTO")}
          className="px-3.5 py-1.5 rounded-full bg-white/90 backdrop-blur-md text-charcoal-800 hover:text-forest-900 text-xs font-medium border border-sage-200 shadow-sm flex items-center gap-1.5 transition-colors"
          title="View High-Res Photo"
        >
          <Eye className="w-3.5 h-3.5" />
          <span>High-Res Photo</span>
        </button>
      </div>

      <div className="absolute bottom-4 left-4 z-10 hidden sm:flex items-center gap-2 text-[11px] text-muted-foreground bg-white/70 backdrop-blur-md px-3 py-1 rounded-full border border-sage-200">
        <ZoomIn className="w-3 h-3 text-forest-700" />
        <span>Scroll to Zoom • Drag to Rotate</span>
      </div>

      <Canvas
        shadows
        gl={{ antialias: true, alpha: true }}
        camera={{ position: [0, 0.8, 3.8], fov: 45 }}
        onError={() => setRenderError(true)}
      >
        <ambientLight intensity={0.75} />
        <directionalLight position={[4, 6, 4]} intensity={1.3} castShadow shadow-mapSize={1024} />
        <directionalLight position={[-3, 2, -2]} intensity={0.4} color="#A7B99A" />

        <Suspense fallback={<Loader />}>
          <BotanicalModelSelector modelType={modelType} />
        </Suspense>

        <ContactShadows
          position={[0, -1.45, 0]}
          opacity={0.4}
          scale={4.5}
          blur={2.2}
          far={3}
          color="#173B2E"
        />

        <OrbitControls
          enablePan={false}
          minDistance={2.2}
          maxDistance={5.5}
          minPolarAngle={Math.PI / 4}
          maxPolarAngle={Math.PI / 2}
        />

        <Environment preset="studio" />
      </Canvas>
    </div>
  );
}

export default InteractivePlantViewer;

