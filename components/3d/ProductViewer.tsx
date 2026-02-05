"use client";

import { Suspense, useRef, useState, Component, ReactNode } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  OrbitControls,
  Environment,
  ContactShadows,
  Html,
  useProgress,
  useGLTF,
  Center,
} from "@react-three/drei";
import * as THREE from "three";
import { cn } from "@/lib/utils";

// Error Boundary for 3D model loading
interface ErrorBoundaryProps {
  children: ReactNode;
  fallback: ReactNode;
  onError?: () => void;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error) {
    console.error("3D Model loading error:", error);
    this.props.onError?.();
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

// Loading component
function Loader() {
  const { progress } = useProgress();
  return (
    <Html center>
      <div className="flex flex-col items-center gap-4">
        <div className="w-16 h-16 border-2 border-rose-gold/20 border-t-rose-gold rounded-full animate-spin" />
        <span className="text-sm text-text-secondary">
          Loading 3D Model... {Math.round(progress)}%
        </span>
      </div>
    </Html>
  );
}

// Placeholder model (rotating box with product styling)
function PlaceholderModel({ category }: { category: string }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.3;
    }
  });

  const color =
    category === "watches"
      ? "#D4AF37"
      : category === "glasses"
      ? "#C0C0C0"
      : "#B8962E";

  return (
    <mesh ref={meshRef} position={[0, 0, 0]}>
      <boxGeometry args={[1.5, 0.3, 1.5]} />
      <meshStandardMaterial
        color={color}
        metalness={0.9}
        roughness={0.1}
        envMapIntensity={1}
      />
    </mesh>
  );
}

// GLTF Model component
function Model({ url }: { url: string }) {
  const { scene } = useGLTF(url);

  return (
    <Center>
      <primitive object={scene.clone()} dispose={null} />
    </Center>
  );
}

// Model wrapper with error handling and fallback
function ModelWithFallback({
  modelUrl,
  category,
}: {
  modelUrl?: string;
  category: string;
}) {
  const [hasError, setHasError] = useState(false);

  if (!modelUrl || hasError) {
    return <PlaceholderModel category={category} />;
  }

  return (
    <ErrorBoundary
      onError={() => setHasError(true)}
      fallback={<PlaceholderModel category={category} />}
    >
      <Model url={modelUrl} />
    </ErrorBoundary>
  );
}

interface ProductViewerProps {
  modelUrl?: string;
  category: string;
  className?: string;
}

export function ProductViewer({
  modelUrl,
  category,
  className,
}: ProductViewerProps) {
  return (
    <div
      className={cn(
        "relative w-full h-full min-h-[400px] rounded-xl overflow-hidden",
        "bg-gradient-to-b from-surface-card to-black",
        className
      )}
    >
      <Canvas
        camera={{ position: [0, 2, 5], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 2]}
      >
        <Suspense fallback={<Loader />}>
          {/* Lighting */}
          <ambientLight intensity={0.3} />
          <spotLight
            position={[10, 10, 10]}
            angle={0.15}
            penumbra={1}
            intensity={1}
            castShadow
          />
          <spotLight
            position={[-10, 10, -10]}
            angle={0.15}
            penumbra={1}
            intensity={0.5}
          />

          {/* Environment for reflections */}
          <Environment preset="studio" />

          {/* Model or Placeholder */}
          <ModelWithFallback modelUrl={modelUrl} category={category} />

          {/* Shadow */}
          <ContactShadows
            position={[0, -0.8, 0]}
            opacity={0.5}
            scale={10}
            blur={2.5}
            far={4}
          />

          {/* Controls - improved for mobile */}
          <OrbitControls
            enablePan={false}
            enableZoom={true}
            minDistance={2}
            maxDistance={10}
            minPolarAngle={Math.PI / 6}
            maxPolarAngle={Math.PI / 1.5}
            autoRotate
            autoRotateSpeed={0.5}
            touches={{
              ONE: THREE.TOUCH.ROTATE,
              TWO: THREE.TOUCH.DOLLY_PAN,
            }}
            rotateSpeed={0.5}
            zoomSpeed={0.8}
            enableDamping
            dampingFactor={0.05}
          />
        </Suspense>
      </Canvas>

      {/* Controls hint */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-4 py-2 rounded-full bg-black/60 backdrop-blur-sm text-xs text-text-secondary">
        Drag to rotate | Scroll to zoom
      </div>
    </div>
  );
}

// Preload models for faster loading
const modelUrls = [
  "/models/watch-rose-gold.glb",
  "/models/watch-obsidian.glb",
  "/models/watch-diver.glb",
  "/models/glasses-aviator.glb",
  "/models/glasses-wayfarer.glb",
  "/models/belt-executive.glb",
  "/models/belt-reversible.glb",
];

modelUrls.forEach((url) => {
  useGLTF.preload(url);
});
