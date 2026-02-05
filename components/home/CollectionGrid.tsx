"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { ArrowRightIcon, WatchIcon, GlassesIcon, FloatingDecorations } from "@/components/ui";
import { categories } from "@/lib/data";

// Belt icon component
function BeltIcon({ className, size = 24 }: { className?: string; size?: number }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect x="2" y="9" width="20" height="6" rx="1" />
      <rect x="8" y="7" width="8" height="10" rx="1" />
      <circle cx="12" cy="12" r="1.5" />
    </svg>
  );
}

const categoryIcons = {
  watches: WatchIcon,
  glasses: GlassesIcon,
  belts: BeltIcon,
};

interface CollectionCardProps {
  category: (typeof categories)[0];
}

function CollectionCard({ category }: CollectionCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState("");
  const [glarePosition, setGlarePosition] = useState({ x: 50, y: 50 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -8;
    const rotateY = ((x - centerX) / centerX) * 8;

    setTransform(
      `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`
    );
    setGlarePosition({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
    });
  };

  const handleMouseLeave = () => {
    setTransform("");
    setGlarePosition({ x: 50, y: 50 });
  };

  const Icon = categoryIcons[category.slug];

  return (
    <Link href={`/collections/${category.slug}`} className="block">
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={cn(
          "relative h-[400px] md:h-[500px] rounded-2xl overflow-hidden",
          "bg-surface-card border border-white/[0.06]",
          "transition-all duration-500 ease-out",
          "group cursor-pointer"
        )}
        style={{
          transform,
          transitionProperty: "transform, box-shadow",
        }}
      >
        {/* Background Image */}
        <Image
          src={`/images/categories/${category.slug}.png`}
          alt={category.name}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover opacity-60 group-hover:opacity-80 group-hover:scale-105 transition-all duration-500"
        />

        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />

        {/* Animated glare effect */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
          style={{
            background: `radial-gradient(circle at ${glarePosition.x}% ${glarePosition.y}%, rgba(255,255,255,0.15) 0%, transparent 50%)`,
          }}
        />

        {/* Category Icon - Large decorative */}
        <div className="absolute top-8 right-8 text-white/5 group-hover:text-white/10 transition-colors duration-500">
          <Icon size={120} />
        </div>

        {/* Content */}
        <div className="absolute inset-0 flex flex-col justify-end p-8">
          {/* Category Icon - Small */}
          <div
            className={cn(
              "w-12 h-12 rounded-xl flex items-center justify-center mb-4",
              "bg-white/5 border border-white/10",
              "group-hover:bg-rose-gold/10 group-hover:border-rose-gold/30",
              "transition-all duration-500"
            )}
          >
            <Icon
              size={24}
              className="text-text-secondary group-hover:text-rose-gold transition-colors duration-500"
            />
          </div>

          {/* Title */}
          <h3 className="heading-lg text-text-primary mb-2 group-hover:text-gold-gradient transition-all duration-500">
            {category.name}
          </h3>

          {/* Description */}
          <p className="text-text-secondary mb-6 max-w-xs">
            {category.description}
          </p>

          {/* CTA */}
          <div className="flex items-center gap-2 text-rose-gold font-medium">
            <span>Explore Collection</span>
            <ArrowRightIcon
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-2"
            />
          </div>
        </div>

        {/* Border glow on hover */}
        <div
          className={cn(
            "absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100",
            "transition-opacity duration-500 pointer-events-none",
            "border border-rose-gold/30"
          )}
        />
      </div>
    </Link>
  );
}

export function CollectionGrid() {
  return (
    <section className="relative py-20 md:py-32 bg-black">
      {/* Floating Decorations */}
      <FloatingDecorations variant="subtle" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-rose-gold text-sm font-medium uppercase tracking-widest mb-4">
            Collections
          </span>
          <h2 className="heading-xl text-text-primary mb-4">
            Discover Our Categories
          </h2>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            Each piece in our collection is a testament to exceptional
            craftsmanship and timeless design.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {categories.map((category) => (
            <CollectionCard key={category.slug} category={category} />
          ))}
        </div>
      </div>
    </section>
  );
}
