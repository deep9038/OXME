"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import { Button, ArrowRightIcon, FloatingDecorations } from "@/components/ui";

export function BrandTeaser() {
  return (
    <section className="py-20 md:py-32 bg-black relative overflow-hidden">
      {/* Floating Decorations */}
      <FloatingDecorations variant="subtle" />

      {/* Background Elements */}
      <div className="absolute inset-0">
        {/* Diagonal lines pattern */}
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `repeating-linear-gradient(
              45deg,
              transparent,
              transparent 100px,
              rgba(212, 175, 55, 0.5) 100px,
              rgba(212, 175, 55, 0.5) 101px
            )`,
          }}
        />

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-black" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Content */}
          <div className="order-2 lg:order-1">
            <span className="inline-block text-rose-gold text-sm font-medium uppercase tracking-widest mb-4">
              Our Philosophy
            </span>

            <h2 className="heading-xl text-text-primary mb-6">
              Crafted for Those Who
              <span className="block text-gold-gradient">Demand Excellence</span>
            </h2>

            <div className="space-y-4 text-text-secondary text-lg mb-8">
              <p>
                At OXME, we believe that true luxury lies in the details. Every
                watch, every pair of glasses, every belt is a testament to our
                unwavering commitment to quality.
              </p>
              <p>
                We source only the finest materials—Italian leather, Swiss
                movements, Japanese titanium—and partner with master craftsmen
                who share our obsession with perfection.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 mb-8">
              <div>
                <div className="text-3xl md:text-4xl font-bold text-gold-gradient">
                  15+
                </div>
                <div className="text-sm text-text-muted mt-1">
                  Years of Excellence
                </div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-bold text-gold-gradient">
                  50K+
                </div>
                <div className="text-sm text-text-muted mt-1">
                  Happy Customers
                </div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-bold text-gold-gradient">
                  100%
                </div>
                <div className="text-sm text-text-muted mt-1">
                  Authentic Materials
                </div>
              </div>
            </div>

            <Link href="/brand-story">
              <Button variant="secondary" size="lg" className="group">
                Discover Our Story
                <ArrowRightIcon
                  size={18}
                  className="ml-2 transition-transform group-hover:translate-x-1"
                />
              </Button>
            </Link>
          </div>

          {/* Right Visual */}
          <div className="order-1 lg:order-2 relative">
            <div className="relative aspect-[4/5] max-w-md mx-auto lg:max-w-none">
              {/* Main container */}
              <div
                className={cn(
                  "absolute inset-0 rounded-2xl overflow-hidden",
                  "bg-gradient-to-br from-surface-card to-black",
                  "border border-white/[0.06]"
                )}
              >
                {/* Decorative gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-rose-gold/10 via-transparent to-silver/10" />

                {/* Placeholder for brand imagery */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-24 h-24 mx-auto mb-6 rounded-full border-2 border-rose-gold/30 flex items-center justify-center">
                      <span className="text-4xl font-display font-bold text-gold-gradient">
                        O
                      </span>
                    </div>
                    <p className="text-text-muted text-sm uppercase tracking-widest">
                      Premium Quality
                    </p>
                  </div>
                </div>
              </div>

              {/* Floating accent card */}
              <div
                className={cn(
                  "absolute -bottom-6 -left-6 p-6 rounded-xl",
                  "bg-surface-elevated border border-rose-gold/20",
                  "shadow-xl shadow-black/50",
                  "motion-safe:animate-float"
                )}
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-rose-gold/10 flex items-center justify-center">
                    <svg
                      className="w-6 h-6 text-rose-gold"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                  <div>
                    <div className="font-medium text-text-primary">
                      Lifetime Warranty
                    </div>
                    <div className="text-sm text-text-muted">
                      On select products
                    </div>
                  </div>
                </div>
              </div>

              {/* Corner accent */}
              <div className="absolute -top-4 -right-4 w-32 h-32 border border-rose-gold/20 rounded-full" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
