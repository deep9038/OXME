"use client";

import { Suspense, useRef, useEffect, useMemo, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  useGLTF,
  Center,
  Environment,
  ContactShadows,
  Html,
} from "@react-three/drei";
import * as THREE from "three";

// ---------------------------------------------------------------------------
// Loading indicator inside Canvas
// ---------------------------------------------------------------------------

function Loader() {
  return (
    <Html center>
      <div className="flex flex-col items-center gap-3">
        <div className="w-10 h-10 border-2 border-silver/30 border-t-silver rounded-full animate-spin" />
        <span className="text-sm text-white/60">Loading 3D...</span>
      </div>
    </Html>
  );
}

// ---------------------------------------------------------------------------
// Fallback placeholder box (shown if model fails)
// ---------------------------------------------------------------------------

function PlaceholderBox() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.3;
    }
  });

  return (
    <mesh ref={meshRef} position={[4, 0, 0]}>
      <boxGeometry args={[1.5, 1.5, 1.5]} />
      <meshStandardMaterial color="#C0C0C0" metalness={0.8} roughness={0.2} />
    </mesh>
  );
}

// ---------------------------------------------------------------------------
// Glasses Model
// ---------------------------------------------------------------------------

function GlassesModel({ scale }: { scale: number }) {
  const [hasError, setHasError] = useState(false);
  const groupRef = useRef<THREE.Group>(null);

  // Try to load the model
  let scene: THREE.Group | null = null;
  try {
    const gltf = useGLTF("/models/glasses-aviator.glb");
    scene = gltf.scene;
  } catch (error) {
    console.error("Failed to load glasses model:", error);
    if (!hasError) setHasError(true);
  }

  // Clone scene and preserve textures
  const clonedScene = useMemo(() => {
    if (!scene) return null;
    const clone = scene.clone();
    clone.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        const cloneMat = (m: THREE.Material) => {
          const cloned = m.clone();
          const src = m as THREE.MeshStandardMaterial;
          const dst = cloned as THREE.MeshStandardMaterial;
          if (src.map) {
            dst.map = src.map;
            dst.map.colorSpace = THREE.SRGBColorSpace;
          }
          if (src.normalMap) dst.normalMap = src.normalMap;
          if (src.roughnessMap) dst.roughnessMap = src.roughnessMap;
          if (src.metalnessMap) dst.metalnessMap = src.metalnessMap;
          if (src.aoMap) dst.aoMap = src.aoMap;
          if (src.emissiveMap) dst.emissiveMap = src.emissiveMap;
          return cloned;
        };
        if (Array.isArray(mesh.material)) {
          mesh.material = mesh.material.map(cloneMat);
        } else {
          mesh.material = cloneMat(mesh.material);
        }
      }
    });
    return clone;
  }, [scene]);

  // Auto-rotate
  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.3;
    }
  });

  if (hasError || !clonedScene) {
    return <PlaceholderBox />;
  }

  return (
    <group ref={groupRef} position={[4, 0, 0]} scale={scale}>
      <Center>
        <primitive object={clonedScene} dispose={null} />
      </Center>
    </group>
  );
}

// ---------------------------------------------------------------------------
// Scene configuration
// ---------------------------------------------------------------------------

function SceneSetup() {
  const { gl } = useThree();

  useEffect(() => {
    gl.outputColorSpace = THREE.SRGBColorSpace;
    gl.toneMapping = THREE.ACESFilmicToneMapping;
    gl.toneMappingExposure = 1.0;
  }, [gl]);

  return null;
}

// ---------------------------------------------------------------------------
// Exported component
// ---------------------------------------------------------------------------

interface Hero3DGlassesProps {
  onLoaded?: () => void;
}

export function Hero3DGlasses({ onLoaded }: Hero3DGlassesProps) {
  const hasNotified = useRef(false);

  useEffect(() => {
    if (!hasNotified.current) {
      hasNotified.current = true;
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
      <Suspense fallback={<Loader />}>
        {/* Ambient fill */}
        <ambientLight intensity={0.4} />

        {/* Key light */}
        <spotLight
          position={[5, 8, 5]}
          angle={0.3}
          penumbra={1}
          intensity={1.5}
          castShadow
          shadow-mapSize={1024}
        />

        {/* Fill light */}
        <spotLight
          position={[-5, 5, -3]}
          angle={0.4}
          penumbra={1}
          intensity={0.6}
        />

        {/* Silver rim light for glasses */}
        <pointLight
          position={[-3, 2, -4]}
          intensity={0.8}
          color="#C0C0C0"
        />

        {/* Studio environment */}
        <Environment preset="studio" />

        {/* Glasses model */}
        <GlassesModel scale={0.5} />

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

// Preload glasses model
useGLTF.preload("/models/glasses-aviator.glb");
