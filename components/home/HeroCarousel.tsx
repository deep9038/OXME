"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { cn } from "@/lib/utils";
import { HeroSlide } from "./HeroSlide";
import { getProductBySlug } from "@/lib/data";
import type { Product } from "@/lib/data/types";

const FEATURED_SLUGS = [
  "chronograph-rose-gold", // Watch
  "aviator-classic", // Glasses
  "executive-leather", // Belt
];

const ACCENT_COLORS: Record<string, string> = {
  watches: "#D4AF37",
  glasses: "#C0C0C0",
  belts: "#B8962E",
};

interface HeroCarouselProps {
  onColorChange?: (color: string) => void;
}

export function HeroCarousel({ onColorChange }: HeroCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  // Get featured products
  const products = FEATURED_SLUGS.map((slug) => getProductBySlug(slug)).filter(
    Boolean
  ) as Product[];

  const activeProduct = products[activeIndex];
  const accentColor = activeProduct
    ? ACCENT_COLORS[activeProduct.category]
    : "#D4AF37";

  // Notify parent of color changes
  useEffect(() => {
    onColorChange?.(accentColor);
  }, [accentColor, onColorChange]);

  const getPosition = (index: number): "prev" | "active" | "next" => {
    if (index === activeIndex) return "active";
    const prevIndex = (activeIndex - 1 + products.length) % products.length;
    const nextIndex = (activeIndex + 1) % products.length;
    if (index === prevIndex) return "prev";
    if (index === nextIndex) return "next";
    return "prev"; // Hide others
  };

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % products.length);
  }, [products.length]);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + products.length) % products.length);
  }, [products.length]);

  // Touch/Mouse handlers
  const handleTouchStart = (e: React.TouchEvent | React.MouseEvent) => {
    touchStartX.current = "touches" in e ? e.touches[0].clientX : e.clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent | React.MouseEvent) => {
    touchEndX.current =
      "changedTouches" in e ? e.changedTouches[0].clientX : e.clientX;
    const diff = touchStartX.current - touchEndX.current;
    if (Math.abs(diff) > 50) {
      if (diff > 0) handleNext();
      else handlePrev();
    }
  };

  if (products.length === 0) return null;

  return (
    <div className="flex flex-col items-center">
      {/* Carousel */}
      <div
        ref={containerRef}
        className="relative w-full h-[350px] md:h-[500px] cursor-grab active:cursor-grabbing"
        style={{ perspective: "1000px" }}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onMouseDown={handleTouchStart}
        onMouseUp={handleTouchEnd}
      >
        {products.map((product, index) => (
          <HeroSlide
            key={product.id}
            product={product}
            position={getPosition(index)}
            accentColor={accentColor}
          />
        ))}
      </div>

      {/* Dot indicators */}
      <div className="flex gap-2 mt-8">
        {products.map((_, index) => (
          <button
            key={index}
            onClick={() => setActiveIndex(index)}
            className={cn(
              "h-2 rounded-full transition-all duration-300",
              index === activeIndex ? "w-8" : "w-2 bg-white/30 hover:bg-white/50"
            )}
            style={{
              backgroundColor: index === activeIndex ? accentColor : undefined,
            }}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Swipe hint */}
      <p className="mt-6 text-sm text-text-muted">Swipe to explore</p>
    </div>
  );
}
