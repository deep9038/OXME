"use client";

import { use } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button, ChevronLeftIcon, RotateIcon } from "@/components/ui";
import { getProductBySlug } from "@/lib/data";

// Dynamic import for 3D viewer (client-side only)
const ProductViewer = dynamic(
  () => import("@/components/3d/ProductViewer").then((mod) => mod.ProductViewer),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-full flex items-center justify-center bg-surface-card">
        <div className="flex flex-col items-center gap-4">
          <div className="w-16 h-16 border-2 border-rose-gold/20 border-t-rose-gold rounded-full animate-spin" />
          <span className="text-sm text-text-secondary">Loading 3D Viewer...</span>
        </div>
      </div>
    ),
  }
);

interface ViewerPageProps {
  params: Promise<{ slug: string }>;
}

export default function ViewerPage({ params }: ViewerPageProps) {
  const { slug } = use(params);
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return (
    <div className="fixed inset-0 bg-black flex flex-col">
      {/* Header */}
      <header className="flex items-center justify-between p-4 border-b border-white/[0.06] bg-surface-elevated">
        <div className="flex items-center gap-4">
          <Link href={`/product/${product.slug}`}>
            <Button variant="ghost" size="sm" className="gap-2">
              <ChevronLeftIcon size={18} />
              Back to Product
            </Button>
          </Link>
          <div className="hidden sm:block h-6 w-px bg-white/10" />
          <div className="hidden sm:block">
            <h1 className="font-medium text-text-primary">{product.name}</h1>
            <p className="text-sm text-text-muted capitalize">{product.category}</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-rose-gold/10 border border-rose-gold/20">
            <RotateIcon size={16} className="text-rose-gold" />
            <span className="text-sm text-rose-gold">360° View</span>
          </div>
        </div>
      </header>

      {/* 3D Viewer */}
      <main className="flex-1 relative">
        <ProductViewer
          modelUrl={product.model3d}
          category={product.category}
          className="w-full h-full"
        />

        {/* Product Info Overlay */}
        <div
          className={cn(
            "absolute bottom-6 left-6 right-6 md:right-auto md:max-w-md",
            "p-6 rounded-xl",
            "bg-black/80 backdrop-blur-xl border border-white/[0.06]"
          )}
        >
          <h2 className="heading-md text-text-primary mb-2">{product.name}</h2>
          <p className="text-text-secondary text-sm mb-4 line-clamp-2">
            {product.shortDescription}
          </p>

          <div className="flex flex-wrap gap-2 mb-4">
            {product.materials.slice(0, 3).map((material) => (
              <span
                key={material}
                className="px-2 py-1 text-xs rounded bg-white/5 text-text-muted"
              >
                {material}
              </span>
            ))}
          </div>

          <div className="flex gap-3">
            <Link href={`/product/${product.slug}`} className="flex-1">
              <Button className="w-full">View Details</Button>
            </Link>
            {product.engravable && (
              <Link href={`/customize/${product.slug}`}>
                <Button variant="secondary">Customize</Button>
              </Link>
            )}
          </div>
        </div>

        {/* Instructions */}
        <div className="absolute top-6 right-6 hidden md:block">
          <div className="p-4 rounded-xl bg-black/60 backdrop-blur-sm border border-white/[0.06] text-sm">
            <h3 className="font-medium text-text-primary mb-2">Controls</h3>
            <ul className="space-y-1 text-text-muted">
              <li>• Click and drag to rotate</li>
              <li>• Scroll to zoom in/out</li>
              <li>• Double-click to reset view</li>
            </ul>
          </div>
        </div>
      </main>
    </div>
  );
}
