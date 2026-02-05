"use client";

import { use, useState, useMemo } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Navbar, Footer } from "@/components/layout";
import { Container, ChevronRightIcon } from "@/components/ui";
import { ProductGrid, FilterPanel } from "@/components/product";
import {
  getProductsByCategory,
  getCategoryInfo,
} from "@/lib/data";
import type { ProductFilters, SortOption, ProductCategory } from "@/lib/data/types";
import { cn } from "@/lib/utils";

interface CollectionPageProps {
  params: Promise<{ category: string }>;
}

export default function CollectionPage({ params }: CollectionPageProps) {
  const { category } = use(params);
  const [filters, setFilters] = useState<ProductFilters>({});
  const [sortOption, setSortOption] = useState<SortOption>("featured");

  // Validate category
  const validCategories = ["watches", "glasses", "belts"];
  if (!validCategories.includes(category)) {
    notFound();
  }

  const categoryInfo = getCategoryInfo(category as ProductCategory);
  const allProducts = getProductsByCategory(category);

  // Get unique materials from products
  const availableMaterials = useMemo(() => {
    const materials = new Set<string>();
    allProducts.forEach((p) => p.materials.forEach((m) => materials.add(m)));
    return Array.from(materials).sort();
  }, [allProducts]);

  // Get unique colors from products
  const availableColors = useMemo(() => {
    const colors = new Set<string>();
    allProducts.forEach((p) => p.colors.forEach((c) => colors.add(c.name)));
    return Array.from(colors).sort();
  }, [allProducts]);

  // Filter products
  const filteredProducts = useMemo(() => {
    let result = [...allProducts];

    // Price filter
    if (filters.priceMin !== undefined || filters.priceMax !== undefined) {
      result = result.filter((p) => {
        const min = filters.priceMin ?? 0;
        const max = filters.priceMax ?? Infinity;
        return p.price >= min && p.price <= max;
      });
    }

    // Materials filter
    if (filters.materials && filters.materials.length > 0) {
      result = result.filter((p) =>
        p.materials.some((m) => filters.materials!.includes(m))
      );
    }

    // Availability filters
    if (filters.inStock) {
      result = result.filter((p) => p.inStock);
    }
    if (filters.isNew) {
      result = result.filter((p) => p.isNew);
    }
    if (filters.onSale) {
      result = result.filter((p) => p.originalPrice !== undefined);
    }

    // Sort
    switch (sortOption) {
      case "price-asc":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        result.sort((a, b) => b.price - a.price);
        break;
      case "newest":
        result.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
        break;
      case "rating":
        result.sort((a, b) => b.rating - a.rating);
        break;
      case "featured":
      default:
        result.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
        break;
    }

    return result;
  }, [allProducts, filters, sortOption]);

  return (
    <>
      <Navbar />
      <main className="pt-20 min-h-screen bg-black">
        {/* Hero Banner */}
        <div className="relative h-64 md:h-80 overflow-hidden">
          {/* Background */}
          <div
            className={cn(
              "absolute inset-0",
              category === "watches" &&
                "bg-gradient-to-br from-rose-gold/20 via-surface-elevated to-black",
              category === "glasses" &&
                "bg-gradient-to-br from-silver/20 via-surface-elevated to-black",
              category === "belts" &&
                "bg-gradient-to-br from-warm-gold/20 via-surface-elevated to-black"
            )}
          />

          {/* Content */}
          <Container className="relative h-full flex flex-col justify-end pb-8">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-sm text-text-muted mb-4">
              <Link href="/" className="hover:text-text-primary transition-colors">
                Home
              </Link>
              <ChevronRightIcon size={14} />
              <Link
                href="/collections"
                className="hover:text-text-primary transition-colors"
              >
                Collections
              </Link>
              <ChevronRightIcon size={14} />
              <span className="text-text-primary capitalize">{category}</span>
            </nav>

            {/* Title */}
            <h1 className="heading-xl text-text-primary capitalize">{category}</h1>
            {categoryInfo && (
              <p className="mt-2 text-text-secondary max-w-xl">
                {categoryInfo.description}
              </p>
            )}
          </Container>
        </div>

        {/* Products Section */}
        <Container className="py-12">
          <div className="flex gap-12">
            {/* Filter Panel */}
            <FilterPanel
              filters={filters}
              onFiltersChange={setFilters}
              sortOption={sortOption}
              onSortChange={setSortOption}
              productCount={filteredProducts.length}
              availableMaterials={availableMaterials}
              availableColors={availableColors}
            />

            {/* Product Grid */}
            <div className="flex-1">
              <ProductGrid products={filteredProducts} columns={3} />
            </div>
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
