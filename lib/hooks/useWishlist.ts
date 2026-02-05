"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Product } from "@/lib/data/types";

interface WishlistItem {
  productId: string;
  addedAt: string;
}

interface WishlistState {
  items: WishlistItem[];

  // Actions
  addItem: (productId: string) => void;
  removeItem: (productId: string) => void;
  toggleItem: (productId: string) => void;
  clearWishlist: () => void;

  // Computed
  isInWishlist: (productId: string) => boolean;
  getItemCount: () => number;
}

export const useWishlist = create<WishlistState>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (productId) => {
        set((state) => {
          // Don't add duplicates
          if (state.items.some((item) => item.productId === productId)) {
            return state;
          }

          return {
            items: [
              ...state.items,
              {
                productId,
                addedAt: new Date().toISOString(),
              },
            ],
          };
        });
      },

      removeItem: (productId) => {
        set((state) => ({
          items: state.items.filter((item) => item.productId !== productId),
        }));
      },

      toggleItem: (productId) => {
        const isInWishlist = get().isInWishlist(productId);
        if (isInWishlist) {
          get().removeItem(productId);
        } else {
          get().addItem(productId);
        }
      },

      clearWishlist: () => {
        set({ items: [] });
      },

      isInWishlist: (productId) => {
        return get().items.some((item) => item.productId === productId);
      },

      getItemCount: () => {
        return get().items.length;
      },
    }),
    {
      name: "oxme-wishlist",
    }
  )
);

// Hook to check if specific product is in wishlist
export function useIsInWishlist(productId: string): boolean {
  return useWishlist((state) =>
    state.items.some((item) => item.productId === productId)
  );
}

// Hook to get wishlist count (for navbar badge)
export function useWishlistCount(): number {
  return useWishlist((state) => state.items.length);
}

// Hook to get wishlist product IDs
export function useWishlistProductIds(): string[] {
  return useWishlist((state) => state.items.map((item) => item.productId));
}
