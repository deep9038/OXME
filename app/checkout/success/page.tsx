import Link from "next/link";
import { Container, Button, CheckIcon, ArrowRightIcon } from "@/components/ui";
import { Navbar, Footer } from "@/components/layout";

export default function CheckoutSuccessPage() {
  // Generate mock order number
  const orderNumber = `OXME-${Date.now().toString(36).toUpperCase()}`;

  return (
    <>
      <Navbar />
      <main className="pt-20 min-h-screen bg-black flex items-center">
        <Container size="sm" className="py-16 text-center">
          {/* Success Icon */}
          <div className="w-24 h-24 mx-auto mb-8 rounded-full bg-emerald-500/10 border-2 border-emerald-500 flex items-center justify-center motion-safe:animate-fade-in">
            <CheckIcon size={48} className="text-emerald-500" />
          </div>

          {/* Heading */}
          <h1 className="heading-xl text-text-primary mb-4 motion-safe:animate-fade-in" style={{ animationDelay: "100ms" }}>
            Order Confirmed!
          </h1>

          <p className="text-text-secondary text-lg mb-2 motion-safe:animate-fade-in" style={{ animationDelay: "200ms" }}>
            Thank you for your purchase.
          </p>

          <p className="text-text-muted mb-8 motion-safe:animate-fade-in" style={{ animationDelay: "300ms" }}>
            Order #{orderNumber}
          </p>

          {/* Order Details Card */}
          <div className="bg-surface-card rounded-xl border border-white/[0.06] p-6 mb-8 text-left motion-safe:animate-fade-in" style={{ animationDelay: "400ms" }}>
            <h2 className="heading-sm text-text-primary mb-4">What&apos;s Next?</h2>
            <ul className="space-y-4">
              <li className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-rose-gold/10 flex items-center justify-center flex-shrink-0">
                  <span className="text-sm font-medium text-rose-gold">1</span>
                </div>
                <div>
                  <p className="font-medium text-text-primary">
                    Confirmation Email
                  </p>
                  <p className="text-sm text-text-muted">
                    You&apos;ll receive an email with your order details shortly.
                  </p>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-rose-gold/10 flex items-center justify-center flex-shrink-0">
                  <span className="text-sm font-medium text-rose-gold">2</span>
                </div>
                <div>
                  <p className="font-medium text-text-primary">Processing</p>
                  <p className="text-sm text-text-muted">
                    Our team will carefully prepare and package your items.
                  </p>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-rose-gold/10 flex items-center justify-center flex-shrink-0">
                  <span className="text-sm font-medium text-rose-gold">3</span>
                </div>
                <div>
                  <p className="font-medium text-text-primary">Shipping</p>
                  <p className="text-sm text-text-muted">
                    You&apos;ll receive tracking information once shipped.
                  </p>
                </div>
              </li>
            </ul>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center motion-safe:animate-fade-in" style={{ animationDelay: "500ms" }}>
            <Link href="/account/orders">
              <Button variant="secondary" size="lg">
                View Order Status
              </Button>
            </Link>
            <Link href="/collections/watches">
              <Button size="lg" className="gap-2">
                Continue Shopping
                <ArrowRightIcon size={18} />
              </Button>
            </Link>
          </div>

          {/* Support Note */}
          <p className="mt-12 text-sm text-text-muted motion-safe:animate-fade-in" style={{ animationDelay: "600ms" }}>
            Have questions?{" "}
            <Link href="/support" className="text-rose-gold hover:text-glow-gold">
              Contact our support team
            </Link>
          </p>
        </Container>
      </main>
      <Footer />
    </>
  );
}
