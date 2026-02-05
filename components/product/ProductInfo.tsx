"use client";

import { useState } from "react";
import Link from "next/link";
import { cn, formatPrice } from "@/lib/utils";
import {
  Button,
  Badge,
  HeartIcon,
  HeartFilledIcon,
  MinusIcon,
  PlusIcon,
  StarFilledIcon,
  CubeIcon,
  ChevronDownIcon,
} from "@/components/ui";
import { useCart, useWishlist } from "@/lib/hooks";
import type { Product, ProductColor } from "@/lib/data/types";

interface ProductInfoProps {
  product: Product;
}

export function ProductInfo({ product }: ProductInfoProps) {
  const [selectedColor, setSelectedColor] = useState<ProductColor>(
    product.colors[0]
  );
  const [quantity, setQuantity] = useState(1);
  const [expandedSpec, setExpandedSpec] = useState(false);

  const cart = useCart();
  const wishlist = useWishlist();
  const isInWishlist = wishlist.isInWishlist(product.id);

  const handleAddToCart = () => {
    cart.addItem(product, quantity, selectedColor);
    cart.openCart();
  };

  const discount = product.originalPrice
    ? Math.round(
        ((product.originalPrice - product.price) / product.originalPrice) * 100
      )
    : 0;

  return (
    <div className="space-y-6">
      {/* Badges */}
      <div className="flex items-center gap-2">
        {product.isNew && <Badge variant="new">New Arrival</Badge>}
        {product.originalPrice && <Badge variant="sale">{discount}% Off</Badge>}
        {!product.inStock && <Badge variant="outline">Out of Stock</Badge>}
      </div>

      {/* Category */}
      <Link
        href={`/collections/${product.category}`}
        className="text-sm text-rose-gold hover:text-glow-gold uppercase tracking-wider transition-colors"
      >
        {product.category}
      </Link>

      {/* Name */}
      <h1 className="heading-xl text-text-primary">{product.name}</h1>

      {/* Rating */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1">
          {[...Array(5)].map((_, i) => (
            <StarFilledIcon
              key={i}
              size={16}
              className={cn(
                i < Math.floor(product.rating)
                  ? "text-rose-gold"
                  : "text-text-muted"
              )}
            />
          ))}
        </div>
        <span className="text-sm text-text-secondary">
          {product.rating} ({product.reviewCount} reviews)
        </span>
      </div>

      {/* Price */}
      <div className="flex items-baseline gap-3">
        <span className="text-3xl font-bold text-text-primary">
          {formatPrice(product.price)}
        </span>
        {product.originalPrice && (
          <span className="text-xl text-text-muted line-through">
            {formatPrice(product.originalPrice)}
          </span>
        )}
      </div>

      {/* Short Description */}
      <p className="text-text-secondary text-lg">{product.shortDescription}</p>

      {/* Divider */}
      <div className="border-t border-white/[0.06]" />

      {/* Color Selection */}
      {product.colors.length > 1 && (
        <div>
          <label className="block text-sm font-medium text-text-secondary mb-3">
            Color: <span className="text-text-primary">{selectedColor.name}</span>
          </label>
          <div className="flex items-center gap-3">
            {product.colors.map((color) => (
              <button
                key={color.hex}
                onClick={() => setSelectedColor(color)}
                className={cn(
                  "w-10 h-10 rounded-full transition-all duration-200",
                  "border-2",
                  selectedColor.hex === color.hex
                    ? "border-rose-gold scale-110"
                    : "border-white/20 hover:border-white/40"
                )}
                style={{ backgroundColor: color.hex }}
                title={color.name}
              />
            ))}
          </div>
        </div>
      )}

      {/* Quantity */}
      <div>
        <label className="block text-sm font-medium text-text-secondary mb-3">
          Quantity
        </label>
        <div className="inline-flex items-center border border-white/10 rounded-lg">
          <button
            onClick={() => setQuantity(Math.max(1, quantity - 1))}
            className="p-3 text-text-secondary hover:text-text-primary transition-colors"
            disabled={quantity <= 1}
          >
            <MinusIcon size={18} />
          </button>
          <span className="w-12 text-center text-text-primary font-medium">
            {quantity}
          </span>
          <button
            onClick={() => setQuantity(quantity + 1)}
            className="p-3 text-text-secondary hover:text-text-primary transition-colors"
          >
            <PlusIcon size={18} />
          </button>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-4">
        <Button
          size="lg"
          className="flex-1"
          onClick={handleAddToCart}
          disabled={!product.inStock}
        >
          {product.inStock ? "Add to Cart" : "Out of Stock"}
        </Button>
        <Button
          variant="secondary"
          size="lg"
          className="w-14"
          onClick={() => wishlist.toggleItem(product.id)}
        >
          {isInWishlist ? (
            <HeartFilledIcon size={20} className="text-rose-gold" />
          ) : (
            <HeartIcon size={20} />
          )}
        </Button>
      </div>

      {/* 3D & Customize Links */}
      <div className="flex gap-4">
        {product.model3d && (
          <Link
            href={`/360-viewer/${product.slug}`}
            className={cn(
              "flex-1 flex items-center justify-center gap-2 py-3 px-4",
              "rounded-lg border border-white/10",
              "text-text-secondary hover:text-rose-gold hover:border-rose-gold/30",
              "transition-all duration-300"
            )}
          >
            <CubeIcon size={18} />
            <span>View in 3D</span>
          </Link>
        )}
        {product.engravable && (
          <Link
            href={`/customize/${product.slug}`}
            className={cn(
              "flex-1 flex items-center justify-center gap-2 py-3 px-4",
              "rounded-lg border border-white/10",
              "text-text-secondary hover:text-rose-gold hover:border-rose-gold/30",
              "transition-all duration-300"
            )}
          >
            <span>Customize & Engrave</span>
          </Link>
        )}
      </div>

      {/* Divider */}
      <div className="border-t border-white/[0.06]" />

      {/* Description */}
      <div>
        <h3 className="heading-sm text-text-primary mb-3">Description</h3>
        <p className="text-text-secondary leading-relaxed">
          {product.description}
        </p>
      </div>

      {/* Materials */}
      <div>
        <h3 className="heading-sm text-text-primary mb-3">Materials</h3>
        <div className="flex flex-wrap gap-2">
          {product.materials.map((material) => (
            <span
              key={material}
              className="px-3 py-1.5 rounded-full bg-surface-card border border-white/[0.06] text-sm text-text-secondary"
            >
              {material}
            </span>
          ))}
        </div>
      </div>

      {/* Specifications */}
      <div>
        <button
          onClick={() => setExpandedSpec(!expandedSpec)}
          className="flex items-center justify-between w-full py-3"
        >
          <h3 className="heading-sm text-text-primary">Specifications</h3>
          <ChevronDownIcon
            size={18}
            className={cn(
              "text-text-muted transition-transform duration-200",
              expandedSpec && "rotate-180"
            )}
          />
        </button>
        {expandedSpec && (
          <div className="space-y-3 pb-4">
            {Object.entries(product.specs).map(([key, value]) => (
              <div key={key} className="flex justify-between text-sm">
                <span className="text-text-muted">{key}</span>
                <span className="text-text-primary">{value}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
