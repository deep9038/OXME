"use client";

import { cn } from "@/lib/utils";
import { ProductCard } from "./ProductCard";
import { SkeletonProductCard } from "@/components/ui";
import type { Product } from "@/lib/data/types";

interface ProductGridProps {
  products: Product[];
  isLoading?: boolean;
  columns?: 2 | 3 | 4;
}

export function ProductGrid({
  products,
  isLoading = false,
  columns = 3,
}: ProductGridProps) {
  const gridCols = {
    2: "grid-cols-1 sm:grid-cols-2",
    3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
    4: "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4",
  };

  if (isLoading) {
    return (
      <div className={cn("grid gap-6", gridCols[columns])}>
        {Array.from({ length: 6 }).map((_, i) => (
          <SkeletonProductCard key={i} />
        ))}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="py-16 text-center">
        <div className="text-6xl mb-4">🔍</div>
        <h3 className="heading-md text-text-primary mb-2">No products found</h3>
        <p className="text-text-secondary">
          Try adjusting your filters or search terms.
        </p>
      </div>
    );
  }

  return (
    <div className={cn("grid gap-6", gridCols[columns])}>
      {products.map((product, index) => (
        <div
          key={product.id}
          className="motion-safe:animate-fade-in"
          style={{ animationDelay: `${index * 50}ms` }}
        >
          <ProductCard product={product} priority={index < 6} />
        </div>
      ))}
    </div>
  );
}
