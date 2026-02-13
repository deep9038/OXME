export interface HeroCarouselItem {
  id: string;
  modelPath: string;
  category: "watches" | "glasses" | "belts";
  accentColor: string;
  scale: number;
  eyebrow: string;
  heading: [string, string];
  description: string;
  ctaText: string;
  ctaLink: string;
}

export const HERO_CAROUSEL_ITEMS: HeroCarouselItem[] = [
  {
    id: "hero-watch",
    modelPath: "/models/watch-rose-gold.glb",
    category: "watches",
    accentColor: "#D4AF37",
    scale: 1.2,
    eyebrow: "Signature Timepieces",
    heading: ["Redefine", "Excellence"],
    description:
      "Premium watches crafted for those who demand nothing less than perfection. Swiss-inspired precision meets contemporary design.",
    ctaText: "Explore Watches",
    ctaLink: "/collections/watches",
  },
  {
    id: "hero-glasses",
    modelPath: "/models/glasses-aviator.glb",
    category: "glasses",
    accentColor: "#C0C0C0",
    scale: 0.5,
    eyebrow: "Designer Eyewear",
    heading: ["Vision", "Refined"],
    description:
      "Designer frames that elevate your look. Handcrafted lenses and premium materials for unmatched clarity and style.",
    ctaText: "Explore Eyewear",
    ctaLink: "/collections/glasses",
  },
  {
    id: "hero-belt",
    modelPath: "/models/belt-executive.glb",
    category: "belts",
    accentColor: "#B8962E",
    scale: 7,
    eyebrow: "Artisan Leather",
    heading: ["Crafted", "Luxury"],
    description:
      "Full-grain Italian leather belts finished by hand. Every stitch, every edge — a testament to timeless craftsmanship.",
    ctaText: "Explore Belts",
    ctaLink: "/collections/belts",
  },
];
