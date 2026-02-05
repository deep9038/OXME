"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { cn, formatPrice } from "@/lib/utils";
import { Badge, HeartIcon, HeartFilledIcon, ShoppingBagIcon } from "@/components/ui";
import { useWishlist, useCart } from "@/lib/hooks";
import type { Product } from "@/lib/data/types";

interface ProductCardProps {
  product: Product;
  priority?: boolean;
}

export function ProductCard({ product, priority = false }: ProductCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState("");
  const [isImageLoaded, setIsImageLoaded] = useState(false);

  const wishlist = useWishlist();
  const cart = useCart();
  const isInWishlist = wishlist.isInWishlist(product.id);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -5;
    const rotateY = ((x - centerX) / centerX) * 5;

    setTransform(
      `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`
    );
  };

  const handleMouseLeave = () => {
    setTransform("");
  };

  const handleWishlistClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    wishlist.toggleItem(product.id);
  };

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    cart.addItem(product, 1);
    cart.openCart();
  };

  return (
    <Link href={`/product/${product.slug}`} className="block group">
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={cn(
          "relative rounded-xl overflow-hidden",
          "bg-surface-card border border-white/[0.06]",
          "transition-all duration-300 ease-out"
        )}
        style={{
          transform,
          transitionProperty: "transform, box-shadow",
        }}
      >
        {/* Image Container */}
        <div className="relative aspect-square overflow-hidden bg-surface-elevated">
          {/* Placeholder */}
          {!isImageLoaded && (
            <div className="absolute inset-0 shimmer bg-surface-card" />
          )}

          {/* Product Image */}
          <Image
            src={product.images[0]?.src || "/images/placeholder.png"}
            alt={product.images[0]?.alt || product.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className={cn(
              "object-cover transition-all duration-500",
              "group-hover:scale-105",
              !isImageLoaded && "opacity-0"
            )}
            onLoad={() => setIsImageLoaded(true)}
            priority={priority}
          />

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-2 z-10">
            {product.isNew && <Badge variant="new">New</Badge>}
            {product.originalPrice && <Badge variant="sale">Sale</Badge>}
          </div>

          {/* Wishlist Button */}
          <button
            onClick={handleWishlistClick}
            className={cn(
              "absolute top-3 right-3 z-10",
              "w-9 h-9 rounded-full flex items-center justify-center",
              "bg-black/50 backdrop-blur-sm border border-white/10",
              "transition-all duration-300",
              "hover:bg-black/70 hover:border-rose-gold/30",
              isInWishlist && "text-rose-gold"
            )}
            aria-label={isInWishlist ? "Remove from wishlist" : "Add to wishlist"}
          >
            {isInWishlist ? (
              <HeartFilledIcon size={16} className="text-rose-gold" />
            ) : (
              <HeartIcon
                size={16}
                className="text-text-secondary group-hover:text-text-primary transition-colors"
              />
            )}
          </button>

          {/* Quick Add Button */}
          <button
            onClick={handleQuickAdd}
            className={cn(
              "absolute bottom-3 right-3 z-10",
              "w-10 h-10 rounded-full flex items-center justify-center",
              "bg-rose-gold text-black",
              "opacity-0 translate-y-2",
              "group-hover:opacity-100 group-hover:translate-y-0",
              "transition-all duration-300",
              "hover:shadow-[0_0_20px_rgba(212,175,55,0.5)]"
            )}
            aria-label="Quick add to cart"
          >
            <ShoppingBagIcon size={18} />
          </button>

          {/* Image loaded trigger */}
          <div
            className="hidden"
            ref={(el) => {
              if (el) setIsImageLoaded(true);
            }}
          />
        </div>

        {/* Product Info */}
        <div className="p-4">
          {/* Category */}
          <span className="text-xs text-text-muted uppercase tracking-wider">
            {product.category}
          </span>

          {/* Name */}
          <h3 className="mt-1 font-medium text-text-primary group-hover:text-rose-gold transition-colors duration-300 line-clamp-1">
            {product.name}
          </h3>

          {/* Price */}
          <div className="mt-2 flex items-center gap-2">
            <span className="price price-md text-text-primary">
              {formatPrice(product.price)}
            </span>
            {product.originalPrice && (
              <span className="text-sm text-text-muted line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>

          {/* Colors */}
          {product.colors.length > 1 && (
            <div className="mt-3 flex items-center gap-1.5">
              {product.colors.slice(0, 4).map((color) => (
                <div
                  key={color.name}
                  className="w-4 h-4 rounded-full border border-white/20"
                  style={{ backgroundColor: color.hex }}
                  title={color.name}
                />
              ))}
              {product.colors.length > 4 && (
                <span className="text-xs text-text-muted">
                  +{product.colors.length - 4}
                </span>
              )}
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}
