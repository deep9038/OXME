"use client";

import { useRef } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Button, ArrowRightIcon, ChevronLeftIcon, ChevronRightIcon, FloatingDecorations } from "@/components/ui";
import { ProductCard } from "@/components/product/ProductCard";
import { getFeaturedProducts } from "@/lib/data";

export function FeaturedProducts() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const featuredProducts = getFeaturedProducts();

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    const scrollAmount = 340; // Card width + gap
    scrollRef.current.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  return (
    <section className="relative py-20 md:py-32 bg-deep-black">
      {/* Floating Decorations */}
      <FloatingDecorations variant="minimal" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div>
            <span className="inline-block text-rose-gold text-sm font-medium uppercase tracking-widest mb-4">
              Featured
            </span>
            <h2 className="heading-xl text-text-primary">
              Curated Selections
            </h2>
            <p className="mt-4 text-text-secondary max-w-xl">
              Our most coveted pieces, handpicked for their exceptional design
              and craftsmanship.
            </p>
          </div>

          <div className="flex items-center gap-4">
            {/* Navigation Buttons */}
            <div className="hidden md:flex items-center gap-2">
              <button
                onClick={() => scroll("left")}
                className={cn(
                  "w-10 h-10 rounded-full flex items-center justify-center",
                  "border border-white/10 bg-white/5",
                  "text-text-secondary hover:text-text-primary",
                  "hover:border-rose-gold/30 hover:bg-rose-gold/5",
                  "transition-all duration-300"
                )}
                aria-label="Scroll left"
              >
                <ChevronLeftIcon size={20} />
              </button>
              <button
                onClick={() => scroll("right")}
                className={cn(
                  "w-10 h-10 rounded-full flex items-center justify-center",
                  "border border-white/10 bg-white/5",
                  "text-text-secondary hover:text-text-primary",
                  "hover:border-rose-gold/30 hover:bg-rose-gold/5",
                  "transition-all duration-300"
                )}
                aria-label="Scroll right"
              >
                <ChevronRightIcon size={20} />
              </button>
            </div>

            <Link href="/collections">
              <Button variant="secondary">
                View All
                <ArrowRightIcon size={16} className="ml-2" />
              </Button>
            </Link>
          </div>
        </div>

        {/* Products Carousel */}
        <div
          ref={scrollRef}
          className={cn(
            "flex gap-6 overflow-x-auto pb-4",
            "scrollbar-hide snap-x snap-mandatory",
            "-mx-4 px-4 md:mx-0 md:px-0"
          )}
          style={{
            scrollbarWidth: "none",
            msOverflowStyle: "none",
          }}
        >
          {featuredProducts.map((product, index) => (
            <div
              key={product.id}
              className="flex-none w-[280px] md:w-[320px] snap-start"
              style={{
                animationDelay: `${index * 100}ms`,
              }}
            >
              <ProductCard product={product} priority={index < 4} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
