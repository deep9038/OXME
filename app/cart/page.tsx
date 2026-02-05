"use client";

import Link from "next/link";
import { Navbar, Footer } from "@/components/layout";
import { Container, Button, ArrowRightIcon, ShoppingBagIcon } from "@/components/ui";
import { CartItem, CartSummary } from "@/components/cart";
import { useCart } from "@/lib/hooks";

export default function CartPage() {
  const cart = useCart();

  return (
    <>
      <Navbar cartItemCount={cart.getItemCount()} />
      <main className="pt-20 min-h-screen bg-black">
        <Container className="py-8">
          <h1 className="heading-xl text-text-primary mb-8">Shopping Cart</h1>

          {cart.items.length === 0 ? (
            // Empty Cart
            <div className="text-center py-20">
              <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-surface-card flex items-center justify-center">
                <ShoppingBagIcon size={40} className="text-text-muted" />
              </div>
              <h2 className="heading-lg text-text-primary mb-2">
                Your cart is empty
              </h2>
              <p className="text-text-secondary mb-8 max-w-md mx-auto">
                Looks like you haven&apos;t added any items to your cart yet. Start
                shopping and discover our premium collection.
              </p>
              <Link href="/collections/watches">
                <Button size="lg" className="gap-2">
                  Start Shopping
                  <ArrowRightIcon size={18} />
                </Button>
              </Link>
            </div>
          ) : (
            // Cart with items
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Cart Items */}
              <div className="lg:col-span-2">
                <div className="bg-surface-card rounded-xl border border-white/[0.06] p-6">
                  {/* Header */}
                  <div className="hidden md:flex items-center justify-between pb-4 border-b border-white/[0.06] text-sm text-text-muted">
                    <span>Product</span>
                    <div className="flex items-center gap-8">
                      <span className="w-24 text-center">Quantity</span>
                      <span className="w-24 text-right">Total</span>
                      <span className="w-10"></span>
                    </div>
                  </div>

                  {/* Items */}
                  {cart.items.map((item) => (
                    <CartItem key={item.id} item={item} />
                  ))}

                  {/* Clear Cart */}
                  <div className="pt-4 flex justify-end">
                    <button
                      onClick={() => cart.clearCart()}
                      className="text-sm text-text-muted hover:text-red-400 transition-colors"
                    >
                      Clear Cart
                    </button>
                  </div>
                </div>

                {/* Continue Shopping */}
                <Link
                  href="/collections/watches"
                  className="inline-flex items-center gap-2 mt-6 text-text-secondary hover:text-text-primary transition-colors"
                >
                  <ArrowRightIcon size={16} className="rotate-180" />
                  Continue Shopping
                </Link>
              </div>

              {/* Order Summary */}
              <div className="lg:col-span-1">
                <div className="lg:sticky lg:top-24">
                  <CartSummary />
                </div>
              </div>
            </div>
          )}
        </Container>
      </main>
      <Footer />
    </>
  );
}
