"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Button, ChevronDownIcon, CloseIcon, FilterIcon } from "@/components/ui";
import type { ProductFilters, SortOption } from "@/lib/data/types";

interface FilterPanelProps {
  filters: ProductFilters;
  onFiltersChange: (filters: ProductFilters) => void;
  sortOption: SortOption;
  onSortChange: (sort: SortOption) => void;
  productCount: number;
  availableMaterials: string[];
  availableColors: string[];
}

const priceRanges = [
  { label: "Under $500", min: 0, max: 500 },
  { label: "$500 - $1000", min: 500, max: 1000 },
  { label: "$1000 - $2000", min: 1000, max: 2000 },
  { label: "$2000 - $3000", min: 2000, max: 3000 },
  { label: "Over $3000", min: 3000, max: Infinity },
];

const sortOptions: { value: SortOption; label: string }[] = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Highest Rated" },
];

export function FilterPanel({
  filters,
  onFiltersChange,
  sortOption,
  onSortChange,
  productCount,
  availableMaterials,
  availableColors,
}: FilterPanelProps) {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [expandedSections, setExpandedSections] = useState<string[]>([
    "price",
    "availability",
  ]);

  const toggleSection = (section: string) => {
    setExpandedSections((prev) =>
      prev.includes(section)
        ? prev.filter((s) => s !== section)
        : [...prev, section]
    );
  };

  const handlePriceChange = (min: number, max: number) => {
    if (filters.priceMin === min && filters.priceMax === max) {
      // Clear price filter
      onFiltersChange({ ...filters, priceMin: undefined, priceMax: undefined });
    } else {
      onFiltersChange({ ...filters, priceMin: min, priceMax: max });
    }
  };

  const handleMaterialToggle = (material: string) => {
    const currentMaterials = filters.materials || [];
    const newMaterials = currentMaterials.includes(material)
      ? currentMaterials.filter((m) => m !== material)
      : [...currentMaterials, material];
    onFiltersChange({
      ...filters,
      materials: newMaterials.length > 0 ? newMaterials : undefined,
    });
  };

  const clearAllFilters = () => {
    onFiltersChange({});
  };

  const hasActiveFilters =
    filters.priceMin !== undefined ||
    filters.priceMax !== undefined ||
    (filters.materials && filters.materials.length > 0) ||
    filters.inStock ||
    filters.isNew ||
    filters.onSale;

  const FilterContent = () => (
    <div className="space-y-6">
      {/* Clear Filters */}
      {hasActiveFilters && (
        <button
          onClick={clearAllFilters}
          className="text-sm text-rose-gold hover:text-glow-gold transition-colors"
        >
          Clear all filters
        </button>
      )}

      {/* Price Range */}
      <div className="border-b border-white/[0.06] pb-6">
        <button
          onClick={() => toggleSection("price")}
          className="flex items-center justify-between w-full text-left"
        >
          <span className="heading-sm text-text-primary">Price Range</span>
          <ChevronDownIcon
            size={18}
            className={cn(
              "text-text-muted transition-transform duration-200",
              expandedSections.includes("price") && "rotate-180"
            )}
          />
        </button>
        {expandedSections.includes("price") && (
          <div className="mt-4 space-y-2">
            {priceRanges.map((range) => (
              <label
                key={range.label}
                className="flex items-center gap-3 cursor-pointer group"
              >
                <input
                  type="checkbox"
                  checked={
                    filters.priceMin === range.min &&
                    filters.priceMax === range.max
                  }
                  onChange={() => handlePriceChange(range.min, range.max)}
                  className="sr-only"
                />
                <div
                  className={cn(
                    "w-4 h-4 rounded border transition-all duration-200",
                    filters.priceMin === range.min &&
                      filters.priceMax === range.max
                      ? "bg-rose-gold border-rose-gold"
                      : "border-white/20 group-hover:border-white/40"
                  )}
                >
                  {filters.priceMin === range.min &&
                    filters.priceMax === range.max && (
                      <svg
                        className="w-4 h-4 text-black"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    )}
                </div>
                <span className="text-sm text-text-secondary group-hover:text-text-primary transition-colors">
                  {range.label}
                </span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Availability */}
      <div className="border-b border-white/[0.06] pb-6">
        <button
          onClick={() => toggleSection("availability")}
          className="flex items-center justify-between w-full text-left"
        >
          <span className="heading-sm text-text-primary">Availability</span>
          <ChevronDownIcon
            size={18}
            className={cn(
              "text-text-muted transition-transform duration-200",
              expandedSections.includes("availability") && "rotate-180"
            )}
          />
        </button>
        {expandedSections.includes("availability") && (
          <div className="mt-4 space-y-2">
            <label className="flex items-center gap-3 cursor-pointer group">
              <input
                type="checkbox"
                checked={filters.inStock || false}
                onChange={(e) =>
                  onFiltersChange({
                    ...filters,
                    inStock: e.target.checked || undefined,
                  })
                }
                className="sr-only"
              />
              <div
                className={cn(
                  "w-4 h-4 rounded border transition-all duration-200",
                  filters.inStock
                    ? "bg-rose-gold border-rose-gold"
                    : "border-white/20 group-hover:border-white/40"
                )}
              >
                {filters.inStock && (
                  <svg
                    className="w-4 h-4 text-black"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                )}
              </div>
              <span className="text-sm text-text-secondary group-hover:text-text-primary transition-colors">
                In Stock Only
              </span>
            </label>

            <label className="flex items-center gap-3 cursor-pointer group">
              <input
                type="checkbox"
                checked={filters.isNew || false}
                onChange={(e) =>
                  onFiltersChange({
                    ...filters,
                    isNew: e.target.checked || undefined,
                  })
                }
                className="sr-only"
              />
              <div
                className={cn(
                  "w-4 h-4 rounded border transition-all duration-200",
                  filters.isNew
                    ? "bg-rose-gold border-rose-gold"
                    : "border-white/20 group-hover:border-white/40"
                )}
              >
                {filters.isNew && (
                  <svg
                    className="w-4 h-4 text-black"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                )}
              </div>
              <span className="text-sm text-text-secondary group-hover:text-text-primary transition-colors">
                New Arrivals
              </span>
            </label>

            <label className="flex items-center gap-3 cursor-pointer group">
              <input
                type="checkbox"
                checked={filters.onSale || false}
                onChange={(e) =>
                  onFiltersChange({
                    ...filters,
                    onSale: e.target.checked || undefined,
                  })
                }
                className="sr-only"
              />
              <div
                className={cn(
                  "w-4 h-4 rounded border transition-all duration-200",
                  filters.onSale
                    ? "bg-rose-gold border-rose-gold"
                    : "border-white/20 group-hover:border-white/40"
                )}
              >
                {filters.onSale && (
                  <svg
                    className="w-4 h-4 text-black"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                )}
              </div>
              <span className="text-sm text-text-secondary group-hover:text-text-primary transition-colors">
                On Sale
              </span>
            </label>
          </div>
        )}
      </div>

      {/* Materials */}
      {availableMaterials.length > 0 && (
        <div className="border-b border-white/[0.06] pb-6">
          <button
            onClick={() => toggleSection("materials")}
            className="flex items-center justify-between w-full text-left"
          >
            <span className="heading-sm text-text-primary">Materials</span>
            <ChevronDownIcon
              size={18}
              className={cn(
                "text-text-muted transition-transform duration-200",
                expandedSections.includes("materials") && "rotate-180"
              )}
            />
          </button>
          {expandedSections.includes("materials") && (
            <div className="mt-4 space-y-2 max-h-48 overflow-y-auto">
              {availableMaterials.slice(0, 10).map((material) => (
                <label
                  key={material}
                  className="flex items-center gap-3 cursor-pointer group"
                >
                  <input
                    type="checkbox"
                    checked={filters.materials?.includes(material) || false}
                    onChange={() => handleMaterialToggle(material)}
                    className="sr-only"
                  />
                  <div
                    className={cn(
                      "w-4 h-4 rounded border transition-all duration-200",
                      filters.materials?.includes(material)
                        ? "bg-rose-gold border-rose-gold"
                        : "border-white/20 group-hover:border-white/40"
                    )}
                  >
                    {filters.materials?.includes(material) && (
                      <svg
                        className="w-4 h-4 text-black"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    )}
                  </div>
                  <span className="text-sm text-text-secondary group-hover:text-text-primary transition-colors">
                    {material}
                  </span>
                </label>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );

  return (
    <>
      {/* Mobile Filter Button */}
      <div className="lg:hidden flex items-center justify-between mb-6">
        <Button
          variant="secondary"
          size="sm"
          onClick={() => setIsMobileOpen(true)}
          className="gap-2"
        >
          <FilterIcon size={16} />
          Filters
          {hasActiveFilters && (
            <span className="ml-1 w-5 h-5 rounded-full bg-rose-gold text-black text-xs flex items-center justify-center">
              !
            </span>
          )}
        </Button>

        {/* Sort Dropdown - Mobile */}
        <div className="relative">
          <select
            value={sortOption}
            onChange={(e) => onSortChange(e.target.value as SortOption)}
            className={cn(
              "appearance-none bg-surface-input border border-white/10 rounded-lg",
              "px-4 py-2 pr-10 text-sm text-text-primary",
              "focus:outline-none focus:border-rose-gold/50"
            )}
          >
            {sortOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <ChevronDownIcon
            size={16}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted pointer-events-none"
          />
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      <div
        className={cn(
          "fixed inset-0 z-50 lg:hidden transition-all duration-300",
          isMobileOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        )}
      >
        <div
          className="absolute inset-0 bg-black/80"
          onClick={() => setIsMobileOpen(false)}
        />
        <div
          className={cn(
            "absolute top-0 right-0 bottom-0 w-full max-w-sm",
            "bg-surface-elevated border-l border-white/[0.06]",
            "transition-transform duration-300",
            isMobileOpen ? "translate-x-0" : "translate-x-full"
          )}
        >
          <div className="flex items-center justify-between p-4 border-b border-white/[0.06]">
            <span className="heading-md text-text-primary">Filters</span>
            <button
              onClick={() => setIsMobileOpen(false)}
              className="p-2 text-text-secondary hover:text-text-primary"
            >
              <CloseIcon size={24} />
            </button>
          </div>
          <div className="p-4 overflow-y-auto max-h-[calc(100vh-80px)]">
            <FilterContent />
          </div>
        </div>
      </div>

      {/* Desktop Sidebar */}
      <div className="hidden lg:block w-64 flex-shrink-0">
        <div className="sticky top-24">
          <div className="flex items-center justify-between mb-6">
            <span className="heading-md text-text-primary">Filters</span>
            <span className="text-sm text-text-muted">
              {productCount} products
            </span>
          </div>

          {/* Sort Dropdown - Desktop */}
          <div className="mb-6">
            <label className="block text-sm text-text-secondary mb-2">
              Sort by
            </label>
            <div className="relative">
              <select
                value={sortOption}
                onChange={(e) => onSortChange(e.target.value as SortOption)}
                className={cn(
                  "w-full appearance-none bg-surface-input border border-white/10 rounded-lg",
                  "px-4 py-3 pr-10 text-text-primary",
                  "focus:outline-none focus:border-rose-gold/50"
                )}
              >
                {sortOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              <ChevronDownIcon
                size={16}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted pointer-events-none"
              />
            </div>
          </div>

          <FilterContent />
        </div>
      </div>
    </>
  );
}
