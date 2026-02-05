import type { Product, CategoryInfo, Review } from "./types";

// Category Information
export const categories: CategoryInfo[] = [
  {
    slug: "watches",
    name: "Watches",
    description: "Precision timepieces crafted for the modern connoisseur",
    image: "/images/categories/watches.png",
    productCount: 12,
  },
  {
    slug: "glasses",
    name: "Glasses",
    description: "Designer eyewear that defines your vision",
    image: "/images/categories/glasses.png",
    productCount: 12,
  },
  {
    slug: "belts",
    name: "Belts",
    description: "Premium leather belts that complete every look",
    image: "/images/categories/belts.png",
    productCount: 10,
  },
];

// Mock Products Database
export const products: Product[] = [
  // ============================================
  // WATCHES (12 products)
  // ============================================
  {
    id: "watch-001",
    slug: "chronograph-rose-gold",
    name: "Chronograph Rose Gold",
    category: "watches",
    price: 2499,
    description:
      "A masterpiece of horological engineering, the Chronograph Rose Gold combines Swiss precision with contemporary elegance. Featuring a 42mm rose gold-plated case, sapphire crystal, and genuine leather strap.",
    shortDescription: "Swiss precision meets contemporary elegance",
    images: [
      { src: "/images/products/watch-1.png", alt: "Chronograph Rose Gold front" },
      { src: "/images/products/watch-1-side.png", alt: "Chronograph Rose Gold side" },
      { src: "/images/products/watch-1-back.png", alt: "Chronograph Rose Gold back" },
    ],
    model3d: "/models/watch-rose-gold.glb",
    materials: ["Rose Gold Plating", "Sapphire Crystal", "Italian Leather"],
    colors: [
      { name: "Rose Gold", hex: "#D4AF37" },
      { name: "Silver", hex: "#C0C0C0" },
    ],
    specs: {
      "Case Size": "42mm",
      Movement: "Swiss Quartz",
      "Water Resistance": "50m",
      "Strap Width": "22mm",
      Crystal: "Sapphire",
    },
    engravable: true,
    featured: true,
    isNew: false,
    inStock: true,
    rating: 4.9,
    reviewCount: 128,
  },
  {
    id: "watch-002",
    slug: "minimal-obsidian",
    name: "Minimal Obsidian",
    category: "watches",
    price: 1899,
    description:
      "Understated luxury defined. The Minimal Obsidian features a matte black dial, ultra-thin 8mm profile, and mesh stainless steel band. A watch that speaks volumes through silence.",
    shortDescription: "Understated luxury defined",
    images: [
      { src: "/images/products/watch-2.png", alt: "Minimal Obsidian front" },
      { src: "/images/products/watch-2-side.png", alt: "Minimal Obsidian side" },
    ],
    model3d: "/models/watch-obsidian.glb",
    materials: ["Matte Black Steel", "Mineral Crystal", "Mesh Band"],
    colors: [{ name: "Obsidian Black", hex: "#0B0B0B" }],
    specs: {
      "Case Size": "40mm",
      Movement: "Japanese Quartz",
      "Water Resistance": "30m",
      "Case Thickness": "8mm",
    },
    engravable: true,
    featured: true,
    isNew: true,
    inStock: true,
    rating: 4.8,
    reviewCount: 89,
  },
  {
    id: "watch-003",
    slug: "aviator-silver",
    name: "Aviator Silver",
    category: "watches",
    price: 2199,
    description:
      "Inspired by vintage aviation instruments, the Aviator Silver features a bold 44mm case, luminous hands, and a chronograph subdial. Built for those who reach for the sky.",
    shortDescription: "Inspired by vintage aviation instruments",
    images: [
      { src: "/images/products/watch-3.png", alt: "Aviator Silver front" },
    ],
    materials: ["Stainless Steel", "Sapphire Crystal", "Leather"],
    colors: [
      { name: "Silver", hex: "#C0C0C0" },
      { name: "Gunmetal", hex: "#2C3539" },
    ],
    specs: {
      "Case Size": "44mm",
      Movement: "Swiss Quartz",
      "Water Resistance": "100m",
      "Strap Width": "24mm",
    },
    engravable: true,
    featured: false,
    isNew: false,
    inStock: true,
    rating: 4.7,
    reviewCount: 156,
  },
  {
    id: "watch-004",
    slug: "diver-midnight",
    name: "Diver Midnight",
    category: "watches",
    price: 2899,
    description:
      "Engineered for the depths, the Diver Midnight features 300m water resistance, unidirectional rotating bezel, and luminous markers. Your companion from boardroom to ocean floor.",
    shortDescription: "From boardroom to ocean floor",
    images: [
      { src: "/images/products/watch-4.png", alt: "Diver Midnight front" },
    ],
    model3d: "/models/watch-diver.glb",
    materials: ["Titanium", "Sapphire Crystal", "Rubber Strap"],
    colors: [{ name: "Midnight Blue", hex: "#191970" }],
    specs: {
      "Case Size": "43mm",
      Movement: "Automatic",
      "Water Resistance": "300m",
      Bezel: "Unidirectional",
    },
    engravable: false,
    featured: true,
    isNew: false,
    inStock: true,
    rating: 4.9,
    reviewCount: 203,
  },
  {
    id: "watch-005",
    slug: "skeleton-gold",
    name: "Skeleton Gold",
    category: "watches",
    price: 3499,
    originalPrice: 3999,
    description:
      "Witness the art of time. The Skeleton Gold reveals its intricate automatic movement through a transparent dial, framed in 18k gold-plated case.",
    shortDescription: "Witness the art of time",
    images: [
      { src: "/images/products/watch-5.png", alt: "Skeleton Gold front" },
    ],
    materials: ["18K Gold Plating", "Sapphire Crystal", "Alligator Leather"],
    colors: [{ name: "Gold", hex: "#FFD700" }],
    specs: {
      "Case Size": "41mm",
      Movement: "Automatic",
      "Power Reserve": "40 hours",
      "Water Resistance": "30m",
    },
    engravable: true,
    featured: false,
    isNew: false,
    inStock: true,
    rating: 4.8,
    reviewCount: 67,
  },
  {
    id: "watch-006",
    slug: "classic-white",
    name: "Classic White",
    category: "watches",
    price: 1599,
    description:
      "Timeless elegance reimagined. The Classic White features a pristine white dial, Roman numerals, and genuine crocodile leather strap.",
    shortDescription: "Timeless elegance reimagined",
    images: [
      { src: "/images/products/watch-6.png", alt: "Classic White front" },
    ],
    materials: ["Stainless Steel", "Sapphire Crystal", "Crocodile Leather"],
    colors: [
      { name: "White/Silver", hex: "#FFFFFF" },
      { name: "White/Gold", hex: "#D4AF37" },
    ],
    specs: {
      "Case Size": "38mm",
      Movement: "Swiss Quartz",
      "Water Resistance": "30m",
      Dial: "White Enamel",
    },
    engravable: true,
    featured: false,
    isNew: true,
    inStock: true,
    rating: 4.6,
    reviewCount: 94,
  },
  {
    id: "watch-007",
    slug: "smart-hybrid",
    name: "Smart Hybrid",
    category: "watches",
    price: 1999,
    description:
      "The best of both worlds. Smart Hybrid combines classic analog aesthetics with smart features including fitness tracking, notifications, and 6-month battery life.",
    shortDescription: "Classic aesthetics, smart features",
    images: [
      { src: "/images/products/watch-7.png", alt: "Smart Hybrid front" },
    ],
    materials: ["Stainless Steel", "Gorilla Glass", "Silicone"],
    colors: [
      { name: "Steel", hex: "#71797E" },
      { name: "Rose Gold", hex: "#D4AF37" },
    ],
    specs: {
      "Case Size": "42mm",
      Battery: "6 months",
      Connectivity: "Bluetooth 5.0",
      Sensors: "Heart Rate, Steps",
    },
    engravable: false,
    featured: false,
    isNew: true,
    inStock: true,
    rating: 4.5,
    reviewCount: 178,
  },
  {
    id: "watch-008",
    slug: "moonphase-silver",
    name: "Moonphase Silver",
    category: "watches",
    price: 2799,
    description:
      "Follow the lunar cycle with the Moonphase Silver. Features accurate moon phase complication, date display, and polished steel case.",
    shortDescription: "Follow the lunar cycle",
    images: [
      { src: "/images/products/watch-8.png", alt: "Moonphase Silver front" },
    ],
    materials: ["Polished Steel", "Sapphire Crystal", "Italian Leather"],
    colors: [{ name: "Silver/Blue", hex: "#C0C0C0" }],
    specs: {
      "Case Size": "41mm",
      Movement: "Swiss Automatic",
      Complications: "Moon Phase, Date",
      "Water Resistance": "50m",
    },
    engravable: true,
    featured: false,
    isNew: false,
    inStock: true,
    rating: 4.9,
    reviewCount: 52,
  },
  {
    id: "watch-009",
    slug: "sport-carbon",
    name: "Sport Carbon",
    category: "watches",
    price: 1799,
    description:
      "Built for performance. The Sport Carbon features lightweight carbon fiber case, shock resistance, and multi-sport tracking modes.",
    shortDescription: "Built for performance",
    images: [
      { src: "/images/products/watch-9.png", alt: "Sport Carbon front" },
    ],
    materials: ["Carbon Fiber", "Mineral Crystal", "Nylon Strap"],
    colors: [
      { name: "Black/Red", hex: "#0B0B0B" },
      { name: "Black/Orange", hex: "#0B0B0B" },
    ],
    specs: {
      "Case Size": "45mm",
      Weight: "48g",
      "Shock Resistance": "ISO 1413",
      "Water Resistance": "100m",
    },
    engravable: false,
    featured: false,
    isNew: false,
    inStock: true,
    rating: 4.6,
    reviewCount: 221,
  },
  {
    id: "watch-010",
    slug: "vintage-bronze",
    name: "Vintage Bronze",
    category: "watches",
    price: 2299,
    description:
      "Embrace the patina. The Vintage Bronze develops a unique character over time with its solid bronze case and aged leather strap.",
    shortDescription: "Embrace the patina",
    images: [
      { src: "/images/products/watch-10.png", alt: "Vintage Bronze front" },
    ],
    materials: ["Solid Bronze", "Sapphire Crystal", "Aged Leather"],
    colors: [{ name: "Bronze", hex: "#CD7F32" }],
    specs: {
      "Case Size": "42mm",
      Movement: "Swiss Automatic",
      "Water Resistance": "50m",
      Case: "Develops unique patina",
    },
    engravable: true,
    featured: false,
    isNew: false,
    inStock: true,
    rating: 4.7,
    reviewCount: 88,
  },
  {
    id: "watch-011",
    slug: "ultra-thin-platinum",
    name: "Ultra-Thin Platinum",
    category: "watches",
    price: 4999,
    description:
      "The pinnacle of refinement. At just 5.5mm thin, the Ultra-Thin Platinum slips effortlessly under any cuff. Platinum-plated case, diamond markers.",
    shortDescription: "The pinnacle of refinement",
    images: [
      { src: "/images/products/watch-11.png", alt: "Ultra-Thin Platinum front" },
    ],
    materials: ["Platinum Plating", "Sapphire Crystal", "Alligator Leather"],
    colors: [{ name: "Platinum", hex: "#E5E4E2" }],
    specs: {
      "Case Size": "39mm",
      "Case Thickness": "5.5mm",
      Movement: "Ultra-thin caliber",
      Markers: "Diamond indices",
    },
    engravable: true,
    featured: true,
    isNew: false,
    inStock: true,
    rating: 5.0,
    reviewCount: 34,
  },
  {
    id: "watch-012",
    slug: "gmt-traveler",
    name: "GMT Traveler",
    category: "watches",
    price: 2699,
    description:
      "For the world traveler. The GMT Traveler tracks two time zones simultaneously with its rotating 24-hour bezel and additional GMT hand.",
    shortDescription: "For the world traveler",
    images: [
      { src: "/images/products/watch-12.png", alt: "GMT Traveler front" },
    ],
    materials: ["Stainless Steel", "Sapphire Crystal", "Steel Bracelet"],
    colors: [{ name: "Blue/Red", hex: "#191970" }],
    specs: {
      "Case Size": "40mm",
      Movement: "Automatic GMT",
      Bezel: "24-hour ceramic",
      "Water Resistance": "100m",
    },
    engravable: false,
    featured: false,
    isNew: false,
    inStock: true,
    rating: 4.8,
    reviewCount: 143,
  },

  // ============================================
  // GLASSES (12 products)
  // ============================================
  {
    id: "glasses-001",
    slug: "aviator-classic",
    name: "Aviator Classic",
    category: "glasses",
    price: 449,
    description:
      "The icon reimagined. Our Aviator Classic features titanium frames, polarized lenses, and adjustable nose pads for the perfect fit.",
    shortDescription: "The icon reimagined",
    images: [
      { src: "/images/products/glasses-1.png", alt: "Aviator Classic front" },
      { src: "/images/products/glasses-1-side.png", alt: "Aviator Classic side" },
    ],
    model3d: "/models/glasses-aviator.glb",
    materials: ["Titanium Frame", "Polarized Glass Lenses"],
    colors: [
      { name: "Gold/Green", hex: "#D4AF37" },
      { name: "Silver/Gray", hex: "#C0C0C0" },
      { name: "Rose Gold/Brown", hex: "#B76E79" },
    ],
    specs: {
      "Frame Width": "140mm",
      "Lens Width": "58mm",
      "Bridge Width": "14mm",
      "Temple Length": "135mm",
      "UV Protection": "100% UVA/UVB",
    },
    engravable: false,
    featured: true,
    isNew: false,
    inStock: true,
    rating: 4.8,
    reviewCount: 312,
  },
  {
    id: "glasses-002",
    slug: "wayfarer-noir",
    name: "Wayfarer Noir",
    category: "glasses",
    price: 389,
    description:
      "Bold. Timeless. The Wayfarer Noir features handcrafted acetate frames in deep black, with scratch-resistant lenses.",
    shortDescription: "Bold and timeless",
    images: [
      { src: "/images/products/glasses-2.png", alt: "Wayfarer Noir front" },
    ],
    model3d: "/models/glasses-wayfarer.glb",
    materials: ["Acetate Frame", "CR-39 Lenses"],
    colors: [
      { name: "Matte Black", hex: "#0B0B0B" },
      { name: "Tortoise", hex: "#8B4513" },
    ],
    specs: {
      "Frame Width": "145mm",
      "Lens Width": "52mm",
      "Bridge Width": "18mm",
      "Temple Length": "145mm",
    },
    engravable: false,
    featured: true,
    isNew: false,
    inStock: true,
    rating: 4.7,
    reviewCount: 267,
  },
  {
    id: "glasses-003",
    slug: "round-intellectual",
    name: "Round Intellectual",
    category: "glasses",
    price: 429,
    description:
      "Scholarly sophistication. The Round Intellectual features thin metal frames, adjustable temples, and available with prescription lenses.",
    shortDescription: "Scholarly sophistication",
    images: [
      { src: "/images/products/glasses-3.png", alt: "Round Intellectual front" },
    ],
    materials: ["Metal Frame", "Glass Lenses"],
    colors: [
      { name: "Gold", hex: "#D4AF37" },
      { name: "Silver", hex: "#C0C0C0" },
      { name: "Black", hex: "#0B0B0B" },
    ],
    specs: {
      "Frame Width": "135mm",
      "Lens Width": "48mm",
      "Bridge Width": "21mm",
      "Temple Length": "140mm",
    },
    engravable: false,
    featured: false,
    isNew: false,
    inStock: true,
    rating: 4.6,
    reviewCount: 189,
  },
  {
    id: "glasses-004",
    slug: "cat-eye-luxe",
    name: "Cat Eye Luxe",
    category: "glasses",
    price: 519,
    description:
      "Feminine power meets vintage glamour. The Cat Eye Luxe features bold upswept corners, gradient lenses, and gold accent details.",
    shortDescription: "Feminine power meets vintage glamour",
    images: [
      { src: "/images/products/glasses-4.png", alt: "Cat Eye Luxe front" },
    ],
    materials: ["Acetate Frame", "Gradient Lenses"],
    colors: [
      { name: "Black/Gold", hex: "#0B0B0B" },
      { name: "Burgundy/Gold", hex: "#800020" },
    ],
    specs: {
      "Frame Width": "142mm",
      "Lens Width": "55mm",
      "Bridge Width": "16mm",
      "Temple Length": "140mm",
    },
    engravable: false,
    featured: false,
    isNew: true,
    inStock: true,
    rating: 4.9,
    reviewCount: 98,
  },
  {
    id: "glasses-005",
    slug: "sport-shield",
    name: "Sport Shield",
    category: "glasses",
    price: 349,
    description:
      "Performance vision. The Sport Shield features wraparound design, impact-resistant lenses, and non-slip temples for active lifestyles.",
    shortDescription: "Performance vision",
    images: [
      { src: "/images/products/glasses-5.png", alt: "Sport Shield front" },
    ],
    materials: ["TR-90 Frame", "Polycarbonate Lenses"],
    colors: [
      { name: "Matte Black", hex: "#0B0B0B" },
      { name: "White/Blue", hex: "#FFFFFF" },
    ],
    specs: {
      "Frame Width": "148mm",
      "Lens Width": "68mm",
      "Bridge Width": "15mm",
      "Temple Length": "125mm",
    },
    engravable: false,
    featured: false,
    isNew: false,
    inStock: true,
    rating: 4.5,
    reviewCount: 234,
  },
  {
    id: "glasses-006",
    slug: "clubmaster-heritage",
    name: "Clubmaster Heritage",
    category: "glasses",
    price: 479,
    description:
      "Retro refined. The Clubmaster Heritage combines acetate browline with metal lower rim, creating the perfect blend of vintage and modern.",
    shortDescription: "Retro refined",
    images: [
      { src: "/images/products/glasses-6.png", alt: "Clubmaster Heritage front" },
    ],
    materials: ["Acetate/Metal Frame", "Glass Lenses"],
    colors: [
      { name: "Tortoise/Gold", hex: "#8B4513" },
      { name: "Black/Silver", hex: "#0B0B0B" },
    ],
    specs: {
      "Frame Width": "142mm",
      "Lens Width": "51mm",
      "Bridge Width": "21mm",
      "Temple Length": "145mm",
    },
    engravable: false,
    featured: false,
    isNew: false,
    inStock: true,
    rating: 4.7,
    reviewCount: 156,
  },
  {
    id: "glasses-007",
    slug: "oversized-diva",
    name: "Oversized Diva",
    category: "glasses",
    price: 399,
    originalPrice: 499,
    description:
      "Make a statement. The Oversized Diva features dramatic proportions, gradient lenses, and lightweight acetate for all-day comfort.",
    shortDescription: "Make a statement",
    images: [
      { src: "/images/products/glasses-7.png", alt: "Oversized Diva front" },
    ],
    materials: ["Acetate Frame", "Gradient Lenses"],
    colors: [
      { name: "Black", hex: "#0B0B0B" },
      { name: "Havana", hex: "#A0522D" },
    ],
    specs: {
      "Frame Width": "150mm",
      "Lens Width": "62mm",
      "Bridge Width": "18mm",
      "Temple Length": "140mm",
    },
    engravable: false,
    featured: false,
    isNew: false,
    inStock: true,
    rating: 4.4,
    reviewCount: 87,
  },
  {
    id: "glasses-008",
    slug: "minimalist-titanium",
    name: "Minimalist Titanium",
    category: "glasses",
    price: 549,
    description:
      "Less is more. The Minimalist Titanium weighs just 12 grams, with rimless design and nearly invisible temples.",
    shortDescription: "Less is more",
    images: [
      { src: "/images/products/glasses-8.png", alt: "Minimalist Titanium front" },
    ],
    materials: ["Beta Titanium", "High-Index Lenses"],
    colors: [
      { name: "Silver", hex: "#C0C0C0" },
      { name: "Gunmetal", hex: "#2C3539" },
    ],
    specs: {
      "Frame Width": "138mm",
      "Lens Width": "54mm",
      "Bridge Width": "17mm",
      Weight: "12g",
    },
    engravable: false,
    featured: true,
    isNew: true,
    inStock: true,
    rating: 4.8,
    reviewCount: 134,
  },
  {
    id: "glasses-009",
    slug: "square-executive",
    name: "Square Executive",
    category: "glasses",
    price: 469,
    description:
      "Command the room. The Square Executive features bold angular frames, spring hinges, and anti-reflective coating.",
    shortDescription: "Command the room",
    images: [
      { src: "/images/products/glasses-9.png", alt: "Square Executive front" },
    ],
    materials: ["Acetate Frame", "Anti-Reflective Lenses"],
    colors: [
      { name: "Matte Black", hex: "#0B0B0B" },
      { name: "Navy", hex: "#000080" },
    ],
    specs: {
      "Frame Width": "145mm",
      "Lens Width": "56mm",
      "Bridge Width": "18mm",
      "Temple Length": "145mm",
    },
    engravable: false,
    featured: false,
    isNew: false,
    inStock: true,
    rating: 4.6,
    reviewCount: 203,
  },
  {
    id: "glasses-010",
    slug: "geometric-edge",
    name: "Geometric Edge",
    category: "glasses",
    price: 419,
    description:
      "Break the mold. The Geometric Edge features unconventional hexagonal lenses with thin metal frames for the fashion-forward.",
    shortDescription: "Break the mold",
    images: [
      { src: "/images/products/glasses-10.png", alt: "Geometric Edge front" },
    ],
    materials: ["Metal Frame", "Flat Lenses"],
    colors: [
      { name: "Gold", hex: "#D4AF37" },
      { name: "Rose Gold", hex: "#B76E79" },
    ],
    specs: {
      "Frame Width": "140mm",
      "Lens Width": "53mm",
      "Bridge Width": "20mm",
      "Temple Length": "145mm",
    },
    engravable: false,
    featured: false,
    isNew: true,
    inStock: true,
    rating: 4.5,
    reviewCount: 76,
  },
  {
    id: "glasses-011",
    slug: "polarized-driver",
    name: "Polarized Driver",
    category: "glasses",
    price: 399,
    description:
      "See the road clearly. The Polarized Driver features high-definition polarized lenses, anti-glare coating, and ergonomic fit.",
    shortDescription: "See the road clearly",
    images: [
      { src: "/images/products/glasses-11.png", alt: "Polarized Driver front" },
    ],
    materials: ["Aluminum Frame", "HD Polarized Lenses"],
    colors: [
      { name: "Gunmetal/Gray", hex: "#2C3539" },
      { name: "Black/Green", hex: "#0B0B0B" },
    ],
    specs: {
      "Frame Width": "144mm",
      "Lens Width": "60mm",
      "Bridge Width": "16mm",
      Polarization: "99.9%",
    },
    engravable: false,
    featured: false,
    isNew: false,
    inStock: true,
    rating: 4.7,
    reviewCount: 298,
  },
  {
    id: "glasses-012",
    slug: "vintage-oval",
    name: "Vintage Oval",
    category: "glasses",
    price: 459,
    description:
      "Classic never fades. The Vintage Oval features delicate metal frames, oval lenses, and comfort-fit adjustable nose pads.",
    shortDescription: "Classic never fades",
    images: [
      { src: "/images/products/glasses-12.png", alt: "Vintage Oval front" },
    ],
    materials: ["Metal Frame", "Glass Lenses"],
    colors: [
      { name: "Gold", hex: "#D4AF37" },
      { name: "Silver", hex: "#C0C0C0" },
    ],
    specs: {
      "Frame Width": "136mm",
      "Lens Width": "50mm",
      "Bridge Width": "19mm",
      "Temple Length": "140mm",
    },
    engravable: false,
    featured: false,
    isNew: false,
    inStock: true,
    rating: 4.6,
    reviewCount: 167,
  },

  // ============================================
  // BELTS (10 products)
  // ============================================
  {
    id: "belt-001",
    slug: "executive-leather",
    name: "Executive Leather",
    category: "belts",
    price: 299,
    description:
      "The cornerstone of every wardrobe. The Executive Leather features full-grain Italian leather, rose gold buckle, and hand-stitched edges.",
    shortDescription: "The cornerstone of every wardrobe",
    images: [
      { src: "/images/products/belt-1.png", alt: "Executive Leather front" },
      { src: "/images/products/belt-1-buckle.png", alt: "Executive Leather buckle" },
    ],
    model3d: "/models/belt-executive.glb",
    materials: ["Full-Grain Italian Leather", "Rose Gold Buckle"],
    colors: [
      { name: "Black", hex: "#0B0B0B" },
      { name: "Dark Brown", hex: "#3D2314" },
    ],
    specs: {
      Width: "35mm",
      Thickness: "4mm",
      "Buckle Type": "Pin Buckle",
      "Available Sizes": "30-44",
    },
    engravable: true,
    featured: true,
    isNew: false,
    inStock: true,
    rating: 4.9,
    reviewCount: 245,
  },
  {
    id: "belt-002",
    slug: "reversible-dual",
    name: "Reversible Dual",
    category: "belts",
    price: 349,
    description:
      "Two looks, one belt. The Reversible Dual features premium leather on both sides - black and brown - with a rotating buckle.",
    shortDescription: "Two looks, one belt",
    images: [
      { src: "/images/products/belt-2.png", alt: "Reversible Dual front" },
    ],
    model3d: "/models/belt-reversible.glb",
    materials: ["Premium Leather", "Rotating Buckle"],
    colors: [{ name: "Black/Brown", hex: "#0B0B0B" }],
    specs: {
      Width: "32mm",
      Thickness: "4mm",
      "Buckle Type": "Rotating Pin",
      "Available Sizes": "30-42",
    },
    engravable: true,
    featured: true,
    isNew: false,
    inStock: true,
    rating: 4.8,
    reviewCount: 189,
  },
  {
    id: "belt-003",
    slug: "woven-cognac",
    name: "Woven Cognac",
    category: "belts",
    price: 279,
    description:
      "Artisanal craftsmanship. The Woven Cognac features hand-braided leather strands in rich cognac with a brushed silver buckle.",
    shortDescription: "Artisanal craftsmanship",
    images: [
      { src: "/images/products/belt-3.png", alt: "Woven Cognac front" },
    ],
    materials: ["Braided Leather", "Brushed Silver Buckle"],
    colors: [
      { name: "Cognac", hex: "#9A463D" },
      { name: "Navy", hex: "#000080" },
    ],
    specs: {
      Width: "35mm",
      "Buckle Type": "Pin Buckle",
      "Stretch Fit": "Yes",
      "Available Sizes": "S, M, L, XL",
    },
    engravable: false,
    featured: false,
    isNew: false,
    inStock: true,
    rating: 4.6,
    reviewCount: 134,
  },
  {
    id: "belt-004",
    slug: "minimalist-black",
    name: "Minimalist Black",
    category: "belts",
    price: 249,
    description:
      "Pure simplicity. The Minimalist Black features smooth calfskin leather with a sleek hidden clasp buckle for a seamless look.",
    shortDescription: "Pure simplicity",
    images: [
      { src: "/images/products/belt-4.png", alt: "Minimalist Black front" },
    ],
    materials: ["Calfskin Leather", "Hidden Clasp"],
    colors: [{ name: "Black", hex: "#0B0B0B" }],
    specs: {
      Width: "30mm",
      Thickness: "3mm",
      "Buckle Type": "Hidden Clasp",
      "Available Sizes": "28-40",
    },
    engravable: false,
    featured: false,
    isNew: true,
    inStock: true,
    rating: 4.7,
    reviewCount: 98,
  },
  {
    id: "belt-005",
    slug: "suede-desert",
    name: "Suede Desert",
    category: "belts",
    price: 229,
    description:
      "Casual refinement. The Suede Desert features soft Italian suede in warm desert tones with a antique brass buckle.",
    shortDescription: "Casual refinement",
    images: [
      { src: "/images/products/belt-5.png", alt: "Suede Desert front" },
    ],
    materials: ["Italian Suede", "Antique Brass Buckle"],
    colors: [
      { name: "Sand", hex: "#C2B280" },
      { name: "Olive", hex: "#556B2F" },
    ],
    specs: {
      Width: "35mm",
      "Buckle Type": "Pin Buckle",
      Lining: "Leather",
      "Available Sizes": "30-44",
    },
    engravable: false,
    featured: false,
    isNew: false,
    inStock: true,
    rating: 4.5,
    reviewCount: 67,
  },
  {
    id: "belt-006",
    slug: "crocodile-embossed",
    name: "Crocodile Embossed",
    category: "belts",
    price: 399,
    originalPrice: 499,
    description:
      "Exotic luxury. The Crocodile Embossed features genuine leather with crocodile texture, paired with a gold-toned buckle.",
    shortDescription: "Exotic luxury",
    images: [
      { src: "/images/products/belt-6.png", alt: "Crocodile Embossed front" },
    ],
    materials: ["Embossed Leather", "Gold-Tone Buckle"],
    colors: [
      { name: "Black", hex: "#0B0B0B" },
      { name: "Burgundy", hex: "#722F37" },
    ],
    specs: {
      Width: "35mm",
      Thickness: "5mm",
      "Buckle Type": "Pin Buckle",
      "Available Sizes": "30-42",
    },
    engravable: true,
    featured: false,
    isNew: false,
    inStock: true,
    rating: 4.8,
    reviewCount: 56,
  },
  {
    id: "belt-007",
    slug: "canvas-weekend",
    name: "Canvas Weekend",
    category: "belts",
    price: 179,
    description:
      "Effortless style. The Canvas Weekend combines durable cotton canvas with leather trim and a brushed nickel D-ring closure.",
    shortDescription: "Effortless style",
    images: [
      { src: "/images/products/belt-7.png", alt: "Canvas Weekend front" },
    ],
    materials: ["Cotton Canvas", "Leather Trim", "Nickel D-Ring"],
    colors: [
      { name: "Navy/Brown", hex: "#000080" },
      { name: "Olive/Tan", hex: "#556B2F" },
      { name: "Khaki/Brown", hex: "#C3B091" },
    ],
    specs: {
      Width: "38mm",
      "Buckle Type": "D-Ring",
      Adjustable: "Yes",
      "Available Sizes": "One Size",
    },
    engravable: false,
    featured: false,
    isNew: false,
    inStock: true,
    rating: 4.4,
    reviewCount: 212,
  },
  {
    id: "belt-008",
    slug: "monogram-signature",
    name: "Monogram Signature",
    category: "belts",
    price: 329,
    description:
      "Make it yours. The Monogram Signature features a prominent logo buckle in polished metal with smooth leather strap.",
    shortDescription: "Make it yours",
    images: [
      { src: "/images/products/belt-8.png", alt: "Monogram Signature front" },
    ],
    materials: ["Smooth Leather", "Polished Metal Buckle"],
    colors: [
      { name: "Black/Gold", hex: "#0B0B0B" },
      { name: "Brown/Silver", hex: "#3D2314" },
    ],
    specs: {
      Width: "40mm",
      "Buckle Type": "Logo Plate",
      "Available Sizes": "30-44",
      Adjustable: "No",
    },
    engravable: false,
    featured: false,
    isNew: true,
    inStock: true,
    rating: 4.6,
    reviewCount: 145,
  },
  {
    id: "belt-009",
    slug: "double-buckle",
    name: "Double Buckle",
    category: "belts",
    price: 289,
    description:
      "Double the detail. The Double Buckle features twin prong closure with military inspiration, crafted in rugged leather.",
    shortDescription: "Double the detail",
    images: [
      { src: "/images/products/belt-9.png", alt: "Double Buckle front" },
    ],
    materials: ["Rugged Leather", "Twin Prong Buckle"],
    colors: [
      { name: "Distressed Brown", hex: "#704214" },
      { name: "Black", hex: "#0B0B0B" },
    ],
    specs: {
      Width: "40mm",
      Thickness: "5mm",
      "Buckle Type": "Double Prong",
      "Available Sizes": "30-44",
    },
    engravable: false,
    featured: false,
    isNew: false,
    inStock: true,
    rating: 4.5,
    reviewCount: 89,
  },
  {
    id: "belt-010",
    slug: "formal-patent",
    name: "Formal Patent",
    category: "belts",
    price: 259,
    description:
      "Black tie ready. The Formal Patent features glossy patent leather with a discreet silver buckle, perfect for evening wear.",
    shortDescription: "Black tie ready",
    images: [
      { src: "/images/products/belt-10.png", alt: "Formal Patent front" },
    ],
    materials: ["Patent Leather", "Silver Buckle"],
    colors: [{ name: "Black", hex: "#0B0B0B" }],
    specs: {
      Width: "30mm",
      Thickness: "3mm",
      "Buckle Type": "Hidden Pin",
      "Available Sizes": "28-42",
    },
    engravable: false,
    featured: false,
    isNew: false,
    inStock: true,
    rating: 4.7,
    reviewCount: 78,
  },
];

// Mock Reviews
export const reviews: Review[] = [
  {
    id: "review-001",
    productId: "watch-001",
    author: "James M.",
    rating: 5,
    title: "Absolutely stunning timepiece",
    content:
      "The Chronograph Rose Gold exceeded all my expectations. The craftsmanship is impeccable, and the rose gold finish catches the light beautifully. Worth every penny.",
    date: "2024-01-15",
    verified: true,
  },
  {
    id: "review-002",
    productId: "watch-001",
    author: "Sarah K.",
    rating: 5,
    title: "Perfect gift",
    content:
      "Bought this for my husband's anniversary and he hasn't taken it off since. The engraving option made it extra special.",
    date: "2024-01-10",
    verified: true,
  },
  {
    id: "review-003",
    productId: "watch-002",
    author: "Michael T.",
    rating: 4,
    title: "Sleek and modern",
    content:
      "Love the minimalist design. Only giving 4 stars because the mesh band took some getting used to, but now it's my daily driver.",
    date: "2024-01-08",
    verified: true,
  },
  {
    id: "review-004",
    productId: "glasses-001",
    author: "Emily R.",
    rating: 5,
    title: "Best aviators I've owned",
    content:
      "The quality difference from my previous glasses is night and day. The titanium frames are incredibly light, and the polarized lenses are crystal clear.",
    date: "2024-01-12",
    verified: true,
  },
  {
    id: "review-005",
    productId: "belt-001",
    author: "David L.",
    rating: 5,
    title: "Exceptional quality",
    content:
      "The leather quality is outstanding. You can tell this belt will last for years. The rose gold buckle adds a nice touch of elegance.",
    date: "2024-01-05",
    verified: true,
  },
];

// Utility functions
export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(category: string): Product[] {
  return products.filter((p) => p.category === category);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}

export function getNewProducts(): Product[] {
  return products.filter((p) => p.isNew);
}

export function getSaleProducts(): Product[] {
  return products.filter((p) => p.originalPrice !== undefined);
}

export function searchProducts(query: string): Product[] {
  const lowerQuery = query.toLowerCase();
  return products.filter(
    (p) =>
      p.name.toLowerCase().includes(lowerQuery) ||
      p.description.toLowerCase().includes(lowerQuery) ||
      p.category.toLowerCase().includes(lowerQuery) ||
      p.materials.some((m) => m.toLowerCase().includes(lowerQuery))
  );
}

export function getRelatedProducts(productId: string, limit = 4): Product[] {
  const product = getProductById(productId);
  if (!product) return [];

  return products
    .filter((p) => p.id !== productId && p.category === product.category)
    .slice(0, limit);
}

export function getProductReviews(productId: string): Review[] {
  return reviews.filter((r) => r.productId === productId);
}

export function getCategoryInfo(slug: string): CategoryInfo | undefined {
  return categories.find((c) => c.slug === slug);
}
