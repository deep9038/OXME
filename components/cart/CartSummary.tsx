"use client";

import Link from "next/link";
import { cn, formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui";
import { useCart } from "@/lib/hooks";

interface CartSummaryProps {
  showCheckoutButton?: boolean;
}

export function CartSummary({ showCheckoutButton = true }: CartSummaryProps) {
  const cart = useCart();

  const subtotal = cart.getSubtotal();
  const shipping = cart.getShipping();
  const tax = cart.getTax();
  const total = cart.getTotal();

  const freeShippingThreshold = 500;
  const remainingForFreeShipping = freeShippingThreshold - subtotal;

  return (
    <div className="bg-surface-card rounded-xl border border-white/[0.06] p-6">
      <h2 className="heading-md text-text-primary mb-6">Order Summary</h2>

      {/* Free Shipping Progress */}
      {subtotal < freeShippingThreshold && subtotal > 0 && (
        <div className="mb-6 p-4 rounded-lg bg-surface-elevated">
          <p className="text-sm text-text-secondary mb-2">
            Add{" "}
            <span className="text-rose-gold font-medium">
              {formatPrice(remainingForFreeShipping)}
            </span>{" "}
            more for free shipping!
          </p>
          <div className="h-2 bg-white/5 rounded-full overflow-hidden">
            <div
              className="h-full bg-rose-gold rounded-full transition-all duration-500"
              style={{
                width: `${Math.min(
                  (subtotal / freeShippingThreshold) * 100,
                  100
                )}%`,
              }}
            />
          </div>
        </div>
      )}

      {/* Summary Lines */}
      <div className="space-y-3 mb-6">
        <div className="flex justify-between text-sm">
          <span className="text-text-muted">Subtotal</span>
          <span className="text-text-primary">{formatPrice(subtotal)}</span>
        </div>

        <div className="flex justify-between text-sm">
          <span className="text-text-muted">Shipping</span>
          {shipping === 0 ? (
            <span className="text-emerald-400">Free</span>
          ) : (
            <span className="text-text-primary">{formatPrice(shipping)}</span>
          )}
        </div>

        <div className="flex justify-between text-sm">
          <span className="text-text-muted">Estimated Tax</span>
          <span className="text-text-primary">{formatPrice(tax)}</span>
        </div>

        <div className="border-t border-white/[0.06] pt-3">
          <div className="flex justify-between">
            <span className="font-medium text-text-primary">Total</span>
            <span className="text-xl font-bold text-rose-gold">
              {formatPrice(total)}
            </span>
          </div>
        </div>
      </div>

      {/* Checkout Button */}
      {showCheckoutButton && (
        <Link href="/checkout">
          <Button size="lg" className="w-full" disabled={cart.items.length === 0}>
            Proceed to Checkout
          </Button>
        </Link>
      )}

      {/* Trust Badges */}
      <div className="mt-6 pt-6 border-t border-white/[0.06]">
        <div className="flex items-center justify-center gap-4 text-text-muted text-xs">
          <div className="flex items-center gap-1.5">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
            <span>Secure Checkout</span>
          </div>
          <div className="flex items-center gap-1.5">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
            <span>SSL Encrypted</span>
          </div>
        </div>
      </div>
    </div>
  );
}
