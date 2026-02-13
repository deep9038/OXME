"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { Button, ArrowRightIcon, FloatingDecorations } from "@/components/ui";

// Dynamic import — only loads on client, no SSR
const Hero3DGlasses = dynamic(
  () => import("./Hero3DGlasses").then((mod) => mod.Hero3DGlasses),
  { ssr: false, loading: () => null }
);

// Static glasses content
const glassesContent = {
  accentColor: "#C0C0C0",
  eyebrow: "Designer Eyewear",
  heading: ["Vision", "Refined"],
  description:
    "Designer frames that elevate your look. Handcrafted lenses and premium materials for unmatched clarity and style.",
  ctaText: "Explore Eyewear",
  ctaLink: "/collections/glasses",
};

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-black">
      {/* Dynamic radial glow — silver for glasses */}
      <div
        className="absolute inset-0 transition-[background] duration-1000 ease-out"
        style={{
          background: `radial-gradient(ellipse at 60% 50%, ${glassesContent.accentColor}0F 0%, transparent 70%)`,
        }}
      />

      {/* Background overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black" />

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: "100px 100px",
        }}
      />

      {/* Noise texture */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Silver glow behind glasses area (center-right) */}
      <div
        className="absolute inset-0 hidden md:block"
        style={{
          background: `radial-gradient(ellipse at 65% 50%, ${glassesContent.accentColor}14 0%, transparent 50%)`,
        }}
      />

      {/* 3D Glasses Canvas — right side of hero */}
      <div
        className="absolute inset-0 hidden md:block"
        style={{ zIndex: 5 }}
      >
        <Hero3DGlasses />
      </div>

      {/* Floating Decorations */}
      <div className="absolute inset-0" style={{ zIndex: 10 }}>
        <FloatingDecorations variant="hero" parallax />
      </div>

      {/* Text Overlay — left side, above everything */}
      <div
        className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        style={{ zIndex: 20 }}
      >
        <div className="py-20 md:py-0">
          <div className="max-w-xl text-center md:text-left">
            {/* Eyebrow */}
            <div className="mb-6 inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm">
              <span
                className="w-2 h-2 rounded-full animate-pulse"
                style={{ backgroundColor: glassesContent.accentColor }}
              />
              <span
                className="text-sm font-medium tracking-wide uppercase"
                style={{ color: glassesContent.accentColor }}
              >
                {glassesContent.eyebrow}
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="heading-hero text-text-primary mb-6">
              <span className="block">{glassesContent.heading[0]}</span>
              <span
                className="block"
                style={{
                  background: `linear-gradient(135deg, ${glassesContent.accentColor} 0%, ${glassesContent.accentColor}CC 100%)`,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                {glassesContent.heading[1]}
              </span>
            </h1>

            {/* Description */}
            <p className="text-xl md:text-2xl text-text-secondary max-w-lg mb-10">
              {glassesContent.description}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center md:items-start gap-4 mb-12">
              <Link href={glassesContent.ctaLink}>
                <Button size="lg" className="group min-w-[200px]">
                  {glassesContent.ctaText}
                  <ArrowRightIcon
                    size={18}
                    className="ml-2 transition-transform group-hover:translate-x-1"
                  />
                </Button>
              </Link>
              <Link href="/brand-story">
                <Button
                  variant="secondary"
                  size="lg"
                  className="min-w-[200px] backdrop-blur-sm"
                >
                  Our Story
                </Button>
              </Link>
            </div>

            {/* Trust Badges */}
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-6 text-text-muted">
              <div className="flex items-center gap-2">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                  />
                </svg>
                <span className="text-sm">2-Year Warranty</span>
              </div>
              <div className="flex items-center gap-2">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
                  />
                </svg>
                <span className="text-sm">Free Shipping $500+</span>
              </div>
              <div className="flex items-center gap-2">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                  />
                </svg>
                <span className="text-sm">30-Day Returns</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:block"
        style={{ zIndex: 20 }}
      >
        <div className="flex flex-col items-center gap-2 text-text-muted">
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-text-muted to-transparent motion-safe:animate-pulse" />
        </div>
      </div>
    </section>
  );
}
