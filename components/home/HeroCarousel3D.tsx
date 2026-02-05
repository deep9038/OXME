"use client";

import { Suspense, useRef, useEffect, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  useGLTF,
  Center,
  Environment,
  ContactShadows,
} from "@react-three/drei";
import * as THREE from "three";
import { HERO_CAROUSEL_ITEMS } from "@/lib/data/hero-carousel";

// ---------------------------------------------------------------------------
// CrossfadeModel — one per product. Lerps material opacity toward target.
// ---------------------------------------------------------------------------

function CrossfadeModel({
  modelPath,
  isActive,
  position,
}: {
  modelPath: string;
  isActive: boolean;
  position: [number, number, number];
}) {
  const { scene } = useGLTF(modelPath);
  const groupRef = useRef<THREE.Group>(null);
  const opacityRef = useRef(isActive ? 1 : 0);

  // Clone scene once so each instance is independent
  const clonedScene = useMemo(() => scene.clone(), [scene]);

  // Mark every material as transparent on first mount
  useEffect(() => {
    clonedScene.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        const materials = Array.isArray(mesh.material)
          ? mesh.material
          : [mesh.material];
        materials.forEach((mat) => {
          mat.transparent = true;
        });
      }
    });
  }, [clonedScene]);

  // Animate opacity + auto-rotate
  useFrame((_, delta) => {
    const target = isActive ? 1 : 0;
    opacityRef.current += (target - opacityRef.current) * Math.min(delta * 3, 1);

    // Snap to avoid floating point drift
    if (Math.abs(opacityRef.current - target) < 0.005) {
      opacityRef.current = target;
    }

    const opacity = opacityRef.current;

    // Hide group entirely when fully transparent
    if (groupRef.current) {
      groupRef.current.visible = opacity > 0.01;

      // Auto-rotate only when visible
      if (opacity > 0.01) {
        groupRef.current.rotation.y += delta * 0.3;
      }
    }

    // Traverse materials and update opacity
    clonedScene.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        const materials = Array.isArray(mesh.material)
          ? mesh.material
          : [mesh.material];
        materials.forEach((mat) => {
          mat.opacity = opacity;
          // Prevent z-fighting: only write depth when fully opaque
          mat.depthWrite = opacity > 0.99;
        });
      }
    });
  });

  return (
    <group ref={groupRef} position={position}>
      <Center>
        <primitive object={clonedScene} dispose={null} />
      </Center>
    </group>
  );
}

// ---------------------------------------------------------------------------
// Scene configuration (tone mapping)
// ---------------------------------------------------------------------------

function SceneSetup() {
  const { gl } = useThree();

  useEffect(() => {
    gl.toneMapping = THREE.ACESFilmicToneMapping;
    gl.toneMappingExposure = 1.2;
  }, [gl]);

  return null;
}

// ---------------------------------------------------------------------------
// Dynamic rim light — color shifts to match the active product accent
// ---------------------------------------------------------------------------

function DynamicRimLight({ color }: { color: string }) {
  const lightRef = useRef<THREE.PointLight>(null);
  const targetColor = useMemo(() => new THREE.Color(color), [color]);

  useFrame((_, delta) => {
    if (lightRef.current) {
      lightRef.current.color.lerp(targetColor, Math.min(delta * 2, 1));
    }
  });

  return (
    <pointLight
      ref={lightRef}
      position={[-3, 2, -4]}
      intensity={0.8}
      color={color}
    />
  );
}

// ---------------------------------------------------------------------------
// Exported component
// ---------------------------------------------------------------------------

interface HeroCarousel3DProps {
  activeIndex: number;
  onLoaded?: () => void;
}

export function HeroCarousel3D({ activeIndex, onLoaded }: HeroCarousel3DProps) {
  const hasNotified = useRef(false);
  const activeItem = HERO_CAROUSEL_ITEMS[activeIndex];

  // Fire onLoaded once the Canvas mounts (models start loading via preload)
  useEffect(() => {
    if (!hasNotified.current) {
      hasNotified.current = true;
      // Small delay to let the first model render
      const id = setTimeout(() => onLoaded?.(), 500);
      return () => clearTimeout(id);
    }
  }, [onLoaded]);

  return (
    <Canvas
      camera={{ position: [6, 2, 15], fov: 40 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      }}
      dpr={[1, 1.5]}
      style={{ background: "transparent" }}
    >
      <SceneSetup />
      <Suspense fallback={null}>
        {/* Ambient fill */}
        <ambientLight intensity={0.4} />

        {/* Key light — warm from top-right */}
        <spotLight
          position={[5, 8, 5]}
          angle={0.3}
          penumbra={1}
          intensity={1.5}
          castShadow
          shadow-mapSize={1024}
        />

        {/* Fill light — cool from left */}
        <spotLight
          position={[-5, 5, -3]}
          angle={0.4}
          penumbra={1}
          intensity={0.6}
        />

        {/* Dynamic rim light (color matches active product) */}
        <DynamicRimLight color={activeItem?.accentColor ?? "#D4AF37"} />

        {/* Studio environment for metallic reflections */}
        <Environment preset="studio" />

        {/* All three models — crossfade based on activeIndex */}
        {HERO_CAROUSEL_ITEMS.map((item, index) => (
          <CrossfadeModel
            key={item.id}
            modelPath={item.modelPath}
            isActive={index === activeIndex}
            position={[4, 0, 0]}
          />
        ))}

        {/* Ground shadow */}
        <ContactShadows
          position={[4, -1, 0]}
          opacity={0.4}
          scale={8}
          blur={2.5}
          far={4}
        />
      </Suspense>
    </Canvas>
  );
}

// ---------------------------------------------------------------------------
// Preload all hero models at module scope (starts download immediately)
// ---------------------------------------------------------------------------

HERO_CAROUSEL_ITEMS.forEach((item) => {
  useGLTF.preload(item.modelPath);
});
