"use client";

import React, { useRef, useMemo, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Float,
  ContactShadows,
  Environment,
  Sparkles,
  PresentationControls,
  PerspectiveCamera,
} from "@react-three/drei";
import * as THREE from "three";

// Procedural Botanical Monstera Leaf
function MonsteraLeaf({
  position = [0, 0, 0] as [number, number, number],
  rotation = [0, 0, 0] as [number, number, number],
  scale = 1,
  swayOffset = 0,
}) {
  const leafGroupRef = useRef<THREE.Group>(null);

  // Generate organic heart/split shaped leaf geometry using Shape & Extrude
  const { leafGeometry, stemGeometry } = useMemo(() => {
    const shape = new THREE.Shape();
    // Heart base
    shape.moveTo(0, 0);
    shape.bezierCurveTo(-0.6, 0.4, -1.2, 1.2, -1.1, 2.2);
    shape.bezierCurveTo(-1.0, 2.8, -0.6, 3.4, 0, 4.0);
    shape.bezierCurveTo(0.6, 3.4, 1.0, 2.8, 1.1, 2.2);
    shape.bezierCurveTo(1.2, 1.2, 0.6, 0.4, 0, 0);

    const extrudeSettings = {
      depth: 0.04,
      bevelEnabled: true,
      bevelSegments: 4,
      steps: 2,
      bevelSize: 0.02,
      bevelThickness: 0.02,
    };

    const geom = new THREE.ExtrudeGeometry(shape, extrudeSettings);
    // Center geometry around pivot
    geom.center();

    // Stem curve
    const stemCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0.08, 0.9, -0.15),
      new THREE.Vector3(0, 1.8, -0.3),
    ]);
    const sGeom = new THREE.TubeGeometry(stemCurve, 20, 0.04, 8, false);

    return { leafGeometry: geom, stemGeometry: sGeom };
  }, []);

  useFrame(({ clock }) => {
    if (!leafGroupRef.current) return;
    const t = clock.getElapsedTime() + swayOffset;
    // Gentle natural wind sway
    leafGroupRef.current.rotation.z = rotation[2] + Math.sin(t * 1.2) * 0.05;
    leafGroupRef.current.rotation.x = rotation[0] + Math.cos(t * 0.9) * 0.03;
  });

  return (
    <group ref={leafGroupRef} position={position} rotation={rotation} scale={scale}>
      {/* Curved Stem */}
      <mesh geometry={stemGeometry} castShadow>
        <meshStandardMaterial
          color="#285B43"
          roughness={0.4}
          metalness={0.1}
        />
      </mesh>

      {/* Main Leaf Blade */}
      <mesh
        geometry={leafGeometry}
        position={[0, 1.8, -0.3]}
        rotation={[-Math.PI / 4, 0, 0]}
        scale={[0.7, 0.7, 0.7]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial
          color="#1D4C38"
          roughness={0.3}
          metalness={0.08}
          bumpScale={0.05}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}

// Ceramic Planter Pot with Soil & Gold Rim
function CeramicPot() {
  return (
    <group position={[0, -1.2, 0]}>
      {/* Matte Glazed Pot Body */}
      <mesh castShadow receiveShadow position={[0, 0.6, 0]}>
        <cylinderGeometry args={[1.1, 0.85, 1.3, 32]} />
        <meshStandardMaterial
          color="#F2EFE8"
          roughness={0.5}
          metalness={0.05}
        />
      </mesh>

      {/* Luxury Gold Trim Ring */}
      <mesh position={[0, 1.23, 0]} castShadow>
        <torusGeometry args={[1.12, 0.04, 16, 32]} />
        <meshStandardMaterial
          color="#C4A46B"
          metalness={0.85}
          roughness={0.2}
        />
      </mesh>

      {/* Rich Soil Bed */}
      <mesh position={[0, 1.15, 0]} receiveShadow>
        <cylinderGeometry args={[1.05, 1.05, 0.08, 32]} />
        <meshStandardMaterial
          color="#2B1E17"
          roughness={0.9}
        />
      </mesh>

      {/* Modern Wooden Stand Legs */}
      <group position={[0, -0.3, 0]}>
        {[-0.65, 0.65].map((x) =>
          [-0.65, 0.65].map((z) => (
            <mesh key={`${x}-${z}`} position={[x, 0.45, z]} castShadow>
              <cylinderGeometry args={[0.06, 0.06, 0.9, 16]} />
              <meshStandardMaterial
                color="#5C4033"
                roughness={0.7}
              />
            </mesh>
          ))
        )}
      </group>
    </group>
  );
}

// Complete 3D Monstera Plant Group
function BotanicalPlantScene() {
  const plantGroupRef = useRef<THREE.Group>(null);

  // Mouse Parallax & Idle Floating
  useFrame(({ pointer, clock }) => {
    if (!plantGroupRef.current) return;
    const targetX = pointer.x * 0.35;
    const targetY = pointer.y * 0.2;
    plantGroupRef.current.rotation.y = THREE.MathUtils.lerp(
      plantGroupRef.current.rotation.y,
      targetX,
      0.05
    );
    plantGroupRef.current.rotation.x = THREE.MathUtils.lerp(
      plantGroupRef.current.rotation.x,
      -targetY * 0.5,
      0.05
    );
  });

  return (
    <group ref={plantGroupRef}>
      <CeramicPot />

      {/* Leaf Foliage Canopy */}
      <MonsteraLeaf position={[0, 0, 0]} rotation={[0.2, 0.3, -0.1]} scale={1.1} swayOffset={0} />
      <MonsteraLeaf position={[-0.3, 0.1, 0.1]} rotation={[0.4, -0.8, 0.3]} scale={0.95} swayOffset={1.2} />
      <MonsteraLeaf position={[0.35, 0.15, -0.1]} rotation={[-0.2, 1.1, -0.4]} scale={1.05} swayOffset={2.5} />
      <MonsteraLeaf position={[-0.1, 0.25, -0.3]} rotation={[-0.5, -0.3, 0.2]} scale={1.15} swayOffset={3.8} />
      <MonsteraLeaf position={[0.2, 0.3, 0.2]} rotation={[0.5, 0.6, -0.2]} scale={0.9} swayOffset={4.7} />
      <MonsteraLeaf position={[-0.35, 0.2, -0.15]} rotation={[-0.1, -1.4, 0.1]} scale={0.85} swayOffset={5.3} />
      <MonsteraLeaf position={[0, 0.45, 0]} rotation={[0.1, 0, 0]} scale={1.25} swayOffset={0.7} />

      {/* Floating Botanical Spores / Golden Pollen Particles */}
      <Sparkles
        count={35}
        scale={[4, 5, 4]}
        size={2.5}
        speed={0.4}
        color="#C4A46B"
        opacity={0.65}
      />
    </group>
  );
}

export function BotanicalHeroCanvas() {
  const [hasInteracted, setHasInteracted] = useState(false);

  return (
    <div
      className="relative w-full h-[520px] lg:h-[620px] rounded-3xl overflow-hidden cursor-grab active:cursor-grabbing select-none"
      onPointerDown={() => setHasInteracted(true)}
    >
      {/* Interactive Helper Pill */}
      <div className="absolute top-4 right-4 z-10 px-3 py-1 rounded-full bg-forest-900/70 backdrop-blur-md text-ivory text-[11px] font-medium tracking-wide flex items-center gap-1.5 shadow-sm border border-gold-400/20">
        <span className="w-2 h-2 rounded-full bg-gold-400 animate-pulse" />
        <span>{hasInteracted ? "Drag to Orbit Plant" : "Interactive 3D Plant"}</span>
      </div>

      <Canvas
        shadows
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        className="w-full h-full"
      >
        <PerspectiveCamera makeDefault position={[0, 0.6, 4.5]} fov={45} />

        {/* Studio Botanical Lighting */}
        <ambientLight intensity={0.7} />
        <directionalLight
          position={[4, 6, 4]}
          intensity={1.4}
          castShadow
          shadow-mapSize={1024}
          shadow-bias={-0.0001}
        />
        <directionalLight
          position={[-4, 3, -2]}
          intensity={0.4}
          color="#A7B99A"
        />
        <pointLight position={[0, -1, 2]} intensity={0.5} color="#F7F5ED" />

        {/* Gentle Smooth Presentation Controls for User Dragging */}
        <PresentationControls
          global={false}
          cursor={true}
          speed={1.5}
          zoom={0.9}
          rotation={[0, 0, 0]}
          polar={[-Math.PI / 6, Math.PI / 6]}
          azimuth={[-Math.PI / 4, Math.PI / 4]}
        >
          <Float speed={1.4} rotationIntensity={0.2} floatIntensity={0.3}>
            <BotanicalPlantScene />
          </Float>
        </PresentationControls>

        {/* Soft Organic Floor Shadow */}
        <ContactShadows
          position={[0, -1.8, 0]}
          opacity={0.45}
          scale={5}
          blur={2.4}
          far={3}
          color="#173B2E"
        />

        <Environment preset="forest" />
      </Canvas>
    </div>
  );
}

export default BotanicalHeroCanvas;

