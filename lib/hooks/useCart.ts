"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartItem, CartItemEngraving, ProductColor, Product } from "@/lib/data/types";
import { generateId } from "@/lib/utils";

interface CartState {
  items: CartItem[];
  isOpen: boolean;

  // Actions
  addItem: (
    product: Product,
    quantity?: number,
    selectedColor?: ProductColor,
    engraving?: CartItemEngraving
  ) => void;
  removeItem: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  toggleCart: () => void;
  openCart: () => void;
  closeCart: () => void;

  // Computed
  getItemCount: () => number;
  getSubtotal: () => number;
  getShipping: () => number;
  getTax: () => number;
  getTotal: () => number;
}

const SHIPPING_THRESHOLD = 500; // Free shipping over $500
const SHIPPING_COST = 25;
const TAX_RATE = 0.08; // 8% tax

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,

      addItem: (product, quantity = 1, selectedColor, engraving) => {
        set((state) => {
          // Check if item already exists (without engraving)
          const existingItemIndex = state.items.findIndex(
            (item) =>
              item.productId === product.id &&
              item.selectedColor?.hex === selectedColor?.hex &&
              !item.engraving &&
              !engraving
          );

          if (existingItemIndex > -1 && !engraving) {
            // Update quantity of existing item
            const newItems = [...state.items];
            newItems[existingItemIndex].quantity += quantity;
            return { items: newItems };
          }

          // Add new item (engraved items are always unique)
          const newItem: CartItem = {
            id: generateId(),
            productId: product.id,
            product,
            quantity,
            selectedColor: selectedColor || product.colors[0],
            engraving,
          };

          return { items: [...state.items, newItem] };
        });
      },

      removeItem: (itemId) => {
        set((state) => ({
          items: state.items.filter((item) => item.id !== itemId),
        }));
      },

      updateQuantity: (itemId, quantity) => {
        if (quantity < 1) {
          get().removeItem(itemId);
          return;
        }

        set((state) => ({
          items: state.items.map((item) =>
            item.id === itemId ? { ...item, quantity } : item
          ),
        }));
      },

      clearCart: () => {
        set({ items: [] });
      },

      toggleCart: () => {
        set((state) => ({ isOpen: !state.isOpen }));
      },

      openCart: () => {
        set({ isOpen: true });
      },

      closeCart: () => {
        set({ isOpen: false });
      },

      getItemCount: () => {
        return get().items.reduce((total, item) => total + item.quantity, 0);
      },

      getSubtotal: () => {
        return get().items.reduce(
          (total, item) => total + item.product.price * item.quantity,
          0
        );
      },

      getShipping: () => {
        const subtotal = get().getSubtotal();
        return subtotal >= SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
      },

      getTax: () => {
        const subtotal = get().getSubtotal();
        return Math.round(subtotal * TAX_RATE * 100) / 100;
      },

      getTotal: () => {
        const subtotal = get().getSubtotal();
        const shipping = get().getShipping();
        const tax = get().getTax();
        return subtotal + shipping + tax;
      },
    }),
    {
      name: "oxme-cart",
      partialize: (state) => ({ items: state.items }),
    }
  )
);

// Hook to get cart item count (for navbar badge)
export function useCartItemCount(): number {
  return useCart((state) =>
    state.items.reduce((total, item) => total + item.quantity, 0)
  );
}

// Hook to check if product is in cart
export function useIsInCart(productId: string): boolean {
  return useCart((state) =>
    state.items.some((item) => item.productId === productId)
  );
}
