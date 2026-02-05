"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";
import type { Product } from "@/lib/data/types";

interface HeroSlideProps {
  product: Product;
  position: "prev" | "active" | "next";
  accentColor: string;
}

export function HeroSlide({ product, position, accentColor }: HeroSlideProps) {
  const transforms = {
    prev: "translateX(-60%) rotateY(25deg) scale(0.75)",
    active: "translateX(0) rotateY(0deg) scale(1)",
    next: "translateX(60%) rotateY(-25deg) scale(0.75)",
  };

  const opacities = {
    prev: 0.4,
    active: 1,
    next: 0.4,
  };

  return (
    <div
      className={cn(
        "absolute top-1/2 left-1/2 -translate-y-1/2 w-[280px] md:w-[400px] aspect-square",
        "transition-all duration-500 ease-out"
      )}
      style={{
        transform: `translateX(-50%) ${transforms[position]}`,
        opacity: opacities[position],
        zIndex: position === "active" ? 10 : 5,
      }}
    >
      <div
        className={cn(
          "relative w-full h-full rounded-2xl overflow-hidden",
          "bg-surface-card border border-white/10",
          position === "active" && "shadow-2xl"
        )}
        style={{
          boxShadow:
            position === "active"
              ? `0 25px 50px -12px ${accentColor}40`
              : undefined,
        }}
      >
        <Image
          src={product.images[0]?.src || "/images/placeholder.png"}
          alt={product.name}
          fill
          className="object-cover"
          priority={position === "active"}
        />
      </div>
    </div>
  );
}
