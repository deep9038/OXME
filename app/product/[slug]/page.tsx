import { notFound } from "next/navigation";
import Link from "next/link";
import { Navbar, Footer } from "@/components/layout";
import { Container, ChevronRightIcon } from "@/components/ui";
import { ProductGallery, ProductInfo, ProductCard } from "@/components/product";
import { getProductBySlug, getRelatedProducts, getProductReviews } from "@/lib/data";
import { cn, formatDate } from "@/lib/utils";
import { StarFilledIcon, StarIcon } from "@/components/ui";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = getRelatedProducts(product.id);
  const reviews = getProductReviews(product.id);

  return (
    <>
      <Navbar />
      <main className="pt-20 min-h-screen bg-black">
        <Container className="py-8">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-text-muted mb-8">
            <Link href="/" className="hover:text-text-primary transition-colors">
              Home
            </Link>
            <ChevronRightIcon size={14} />
            <Link
              href={`/collections/${product.category}`}
              className="hover:text-text-primary transition-colors capitalize"
            >
              {product.category}
            </Link>
            <ChevronRightIcon size={14} />
            <span className="text-text-primary">{product.name}</span>
          </nav>

          {/* Product Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Gallery */}
            <ProductGallery
              images={product.images}
              productName={product.name}
              category={product.category}
            />

            {/* Info */}
            <ProductInfo product={product} />
          </div>

          {/* Reviews Section */}
          <section className="mt-20 border-t border-white/[0.06] pt-16">
            <h2 className="heading-lg text-text-primary mb-8">
              Customer Reviews
              <span className="text-text-muted font-normal ml-2">
                ({product.reviewCount})
              </span>
            </h2>

            {reviews.length > 0 ? (
              <div className="space-y-6">
                {reviews.map((review) => (
                  <div
                    key={review.id}
                    className={cn(
                      "p-6 rounded-xl",
                      "bg-surface-card border border-white/[0.06]"
                    )}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-medium text-text-primary">
                            {review.author}
                          </span>
                          {review.verified && (
                            <span className="text-xs text-emerald-400 bg-emerald-400/10 px-2 py-0.5 rounded">
                              Verified Purchase
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-1">
                          {[...Array(5)].map((_, i) =>
                            i < review.rating ? (
                              <StarFilledIcon
                                key={i}
                                size={14}
                                className="text-rose-gold"
                              />
                            ) : (
                              <StarIcon
                                key={i}
                                size={14}
                                className="text-text-muted"
                              />
                            )
                          )}
                        </div>
                      </div>
                      <span className="text-sm text-text-muted">
                        {formatDate(review.date)}
                      </span>
                    </div>
                    <h4 className="font-medium text-text-primary mb-2">
                      {review.title}
                    </h4>
                    <p className="text-text-secondary">{review.content}</p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12 bg-surface-card rounded-xl border border-white/[0.06]">
                <p className="text-text-muted">No reviews yet for this product.</p>
                <p className="text-text-secondary mt-2">
                  Be the first to share your experience!
                </p>
              </div>
            )}
          </section>

          {/* Related Products */}
          {relatedProducts.length > 0 && (
            <section className="mt-20 border-t border-white/[0.06] pt-16">
              <div className="flex items-center justify-between mb-8">
                <h2 className="heading-lg text-text-primary">
                  You May Also Like
                </h2>
                <Link
                  href={`/collections/${product.category}`}
                  className="text-rose-gold hover:text-glow-gold transition-colors"
                >
                  View All
                </Link>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {relatedProducts.map((relatedProduct) => (
                  <ProductCard key={relatedProduct.id} product={relatedProduct} />
                ))}
              </div>
            </section>
          )}
        </Container>
      </main>
      <Footer />
    </>
  );
}

export async function generateStaticParams() {
  const { products } = await import("@/lib/data");
  return products.map((product) => ({
    slug: product.slug,
  }));
}
