"use client";

import Link from "next/link";
import { Navbar, Footer } from "@/components/layout";
import { Container, Button, ChevronLeftIcon, HeartIcon } from "@/components/ui";
import { ProductCard } from "@/components/product";
import { useWishlist, useWishlistProductIds } from "@/lib/hooks";
import { getProductById } from "@/lib/data";

export default function WishlistPage() {
  const wishlist = useWishlist();
  const productIds = useWishlistProductIds();

  const wishlistProducts = productIds
    .map((id) => getProductById(id))
    .filter(Boolean);

  return (
    <>
      <Navbar />
      <main className="pt-20 min-h-screen bg-black">
        <Container className="py-8">
          {/* Back Link */}
          <Link
            href="/account"
            className="inline-flex items-center gap-2 text-text-secondary hover:text-text-primary transition-colors mb-6"
          >
            <ChevronLeftIcon size={18} />
            Back to Account
          </Link>

          <div className="flex items-center justify-between mb-8">
            <h1 className="heading-xl text-text-primary">My Wishlist</h1>
            {wishlistProducts.length > 0 && (
              <button
                onClick={() => wishlist.clearWishlist()}
                className="text-sm text-text-muted hover:text-red-400 transition-colors"
              >
                Clear All
              </button>
            )}
          </div>

          {wishlistProducts.length === 0 ? (
            <div className="text-center py-16 bg-surface-card rounded-xl border border-white/[0.06]">
              <HeartIcon size={48} className="mx-auto text-text-muted mb-4" />
              <h2 className="heading-md text-text-primary mb-2">
                Your wishlist is empty
              </h2>
              <p className="text-text-secondary mb-6 max-w-md mx-auto">
                Start adding items you love by clicking the heart icon on any
                product.
              </p>
              <Link href="/collections/watches">
                <Button>Browse Products</Button>
              </Link>
            </div>
          ) : (
            <>
              <p className="text-text-muted mb-6">
                {wishlistProducts.length} item
                {wishlistProducts.length !== 1 ? "s" : ""} saved
              </p>

              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {wishlistProducts.map(
                  (product) =>
                    product && (
                      <ProductCard key={product.id} product={product} />
                    )
                )}
              </div>
            </>
          )}
        </Container>
      </main>
      <Footer />
    </>
  );
}
