"use client";

import Link from "next/link";
import { cn, formatPrice } from "@/lib/utils";
import { MinusIcon, PlusIcon, TrashIcon } from "@/components/ui";
import { useCart } from "@/lib/hooks";
import type { CartItem as CartItemType } from "@/lib/data/types";

interface CartItemProps {
  item: CartItemType;
}

export function CartItem({ item }: CartItemProps) {
  const cart = useCart();

  return (
    <div className="flex gap-4 py-6 border-b border-white/[0.06]">
      {/* Product Image Placeholder */}
      <Link
        href={`/product/${item.product.slug}`}
        className={cn(
          "w-24 h-24 rounded-lg flex-shrink-0 overflow-hidden",
          "bg-gradient-to-br",
          item.product.category === "watches" &&
            "from-rose-gold/20 via-surface-card to-black",
          item.product.category === "glasses" &&
            "from-silver/20 via-surface-card to-black",
          item.product.category === "belts" &&
            "from-warm-gold/20 via-surface-card to-black"
        )}
      >
        <div className="w-full h-full flex items-center justify-center">
          <span className="text-2xl font-display font-bold text-white/20">
            {item.product.name.charAt(0)}
          </span>
        </div>
      </Link>

      {/* Product Info */}
      <div className="flex-1 min-w-0">
        <Link
          href={`/product/${item.product.slug}`}
          className="font-medium text-text-primary hover:text-rose-gold transition-colors line-clamp-1"
        >
          {item.product.name}
        </Link>

        <p className="text-sm text-text-muted capitalize mt-0.5">
          {item.product.category}
        </p>

        {/* Color */}
        {item.selectedColor && (
          <div className="flex items-center gap-2 mt-2">
            <span
              className="w-4 h-4 rounded-full border border-white/20"
              style={{ backgroundColor: item.selectedColor.hex }}
            />
            <span className="text-xs text-text-muted">
              {item.selectedColor.name}
            </span>
          </div>
        )}

        {/* Engraving */}
        {item.engraving && (
          <div className="mt-2 px-2 py-1 rounded bg-rose-gold/10 border border-rose-gold/20 inline-block">
            <p className="text-xs text-rose-gold">
              Engraving: &quot;{item.engraving.text}&quot;
            </p>
          </div>
        )}

        {/* Quantity Controls - Mobile */}
        <div className="flex items-center justify-between mt-4 md:hidden">
          <div className="flex items-center border border-white/10 rounded-lg">
            <button
              onClick={() => cart.updateQuantity(item.id, item.quantity - 1)}
              className="p-2 text-text-secondary hover:text-text-primary transition-colors"
            >
              <MinusIcon size={16} />
            </button>
            <span className="w-8 text-center text-sm text-text-primary">
              {item.quantity}
            </span>
            <button
              onClick={() => cart.updateQuantity(item.id, item.quantity + 1)}
              className="p-2 text-text-secondary hover:text-text-primary transition-colors"
            >
              <PlusIcon size={16} />
            </button>
          </div>
          <span className="font-medium text-text-primary">
            {formatPrice(item.product.price * item.quantity)}
          </span>
        </div>
      </div>

      {/* Quantity & Price - Desktop */}
      <div className="hidden md:flex items-center gap-8">
        <div className="flex items-center border border-white/10 rounded-lg">
          <button
            onClick={() => cart.updateQuantity(item.id, item.quantity - 1)}
            className="p-2 text-text-secondary hover:text-text-primary transition-colors"
          >
            <MinusIcon size={16} />
          </button>
          <span className="w-10 text-center text-text-primary">
            {item.quantity}
          </span>
          <button
            onClick={() => cart.updateQuantity(item.id, item.quantity + 1)}
            className="p-2 text-text-secondary hover:text-text-primary transition-colors"
          >
            <PlusIcon size={16} />
          </button>
        </div>

        <span className="w-24 text-right font-medium text-text-primary">
          {formatPrice(item.product.price * item.quantity)}
        </span>

        <button
          onClick={() => cart.removeItem(item.id)}
          className="p-2 text-text-muted hover:text-red-400 transition-colors"
          aria-label="Remove item"
        >
          <TrashIcon size={18} />
        </button>
      </div>
    </div>
  );
}
