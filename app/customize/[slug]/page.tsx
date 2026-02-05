"use client";

import { use, useState } from "react";
import Link from "next/link";
import { notFound, useRouter } from "next/navigation";
import { cn, formatPrice } from "@/lib/utils";
import { Navbar, Footer } from "@/components/layout";
import {
  Container,
  Button,
  Input,
  ChevronLeftIcon,
  CheckIcon,
} from "@/components/ui";
import { getProductBySlug } from "@/lib/data";
import { useCart } from "@/lib/hooks";
import type { CartItemEngraving } from "@/lib/data/types";

const fonts = [
  { id: "script", name: "Script", family: "cursive", preview: "Elegant Script" },
  { id: "sans", name: "Sans Serif", family: "sans-serif", preview: "Modern Sans" },
  { id: "serif", name: "Serif", family: "serif", preview: "Classic Serif" },
] as const;

const positions = [
  { id: "back", name: "Back", description: "Engraved on the back" },
  { id: "inside", name: "Inside Band", description: "Hidden inside" },
  { id: "buckle", name: "Buckle", description: "On the buckle face" },
];

interface CustomizePageProps {
  params: Promise<{ slug: string }>;
}

export default function CustomizePage({ params }: CustomizePageProps) {
  const { slug } = use(params);
  const router = useRouter();
  const product = getProductBySlug(slug);
  const cart = useCart();

  const [text, setText] = useState("");
  const [font, setFont] = useState<"script" | "sans" | "serif">("script");
  const [position, setPosition] = useState("back");

  if (!product || !product.engravable) {
    notFound();
  }

  const maxChars = 15;
  const engravingPrice = 49; // Additional cost for engraving
  const totalPrice = product.price + engravingPrice;

  const handleAddToCart = () => {
    const engraving: CartItemEngraving = {
      text,
      font,
      position,
    };

    cart.addItem(product, 1, product.colors[0], engraving);
    router.push("/cart");
  };

  const isValid = text.length > 0 && text.length <= maxChars;

  return (
    <>
      <Navbar />
      <main className="pt-20 min-h-screen bg-black">
        <Container className="py-8">
          {/* Back Link */}
          <Link
            href={`/product/${product.slug}`}
            className="inline-flex items-center gap-2 text-text-secondary hover:text-text-primary transition-colors mb-8"
          >
            <ChevronLeftIcon size={18} />
            Back to {product.name}
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Preview */}
            <div className="space-y-6">
              <h1 className="heading-lg text-text-primary">
                Customize Your {product.name}
              </h1>

              {/* Product Preview with Engraving */}
              <div
                className={cn(
                  "relative aspect-square rounded-xl overflow-hidden",
                  "bg-gradient-to-br",
                  product.category === "watches" &&
                    "from-rose-gold/30 via-surface-card to-black",
                  product.category === "glasses" &&
                    "from-silver/30 via-surface-card to-black",
                  product.category === "belts" &&
                    "from-warm-gold/30 via-surface-card to-black"
                )}
              >
                {/* Product placeholder */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-8xl font-display font-bold text-white/10">
                    {product.name.charAt(0)}
                  </span>
                </div>

                {/* Engraving Preview Overlay */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div
                    className={cn(
                      "px-6 py-3 rounded-lg",
                      "bg-black/40 backdrop-blur-sm",
                      "border border-rose-gold/30",
                      text ? "opacity-100" : "opacity-50"
                    )}
                  >
                    <p
                      className={cn(
                        "text-2xl text-rose-gold",
                        font === "script" && "font-serif italic",
                        font === "sans" && "font-sans",
                        font === "serif" && "font-serif"
                      )}
                      style={{
                        fontFamily:
                          font === "script"
                            ? "cursive"
                            : font === "sans"
                            ? "sans-serif"
                            : "serif",
                      }}
                    >
                      {text || "Your Text Here"}
                    </p>
                  </div>
                </div>

                {/* Position indicator */}
                <div className="absolute bottom-4 left-4 px-3 py-1.5 rounded-full bg-black/60 backdrop-blur-sm text-xs text-text-secondary">
                  Preview: {positions.find((p) => p.id === position)?.name}
                </div>
              </div>
            </div>

            {/* Customization Options */}
            <div className="space-y-8">
              {/* Text Input */}
              <div>
                <label className="block text-sm font-medium text-text-secondary mb-3">
                  Engraving Text
                </label>
                <Input
                  type="text"
                  value={text}
                  onChange={(e) =>
                    setText(e.target.value.slice(0, maxChars))
                  }
                  placeholder="Enter your text..."
                  hint={`${text.length}/${maxChars} characters`}
                />
              </div>

              {/* Font Selection */}
              <div>
                <label className="block text-sm font-medium text-text-secondary mb-3">
                  Font Style
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {fonts.map((f) => (
                    <button
                      key={f.id}
                      onClick={() => setFont(f.id)}
                      className={cn(
                        "p-4 rounded-xl border transition-all duration-200",
                        font === f.id
                          ? "border-rose-gold bg-rose-gold/10"
                          : "border-white/10 hover:border-white/20 bg-surface-card"
                      )}
                    >
                      <span
                        className="block text-lg text-text-primary mb-1"
                        style={{ fontFamily: f.family }}
                      >
                        {f.preview}
                      </span>
                      <span className="block text-xs text-text-muted">
                        {f.name}
                      </span>
                      {font === f.id && (
                        <CheckIcon
                          size={16}
                          className="absolute top-2 right-2 text-rose-gold"
                        />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Position Selection */}
              <div>
                <label className="block text-sm font-medium text-text-secondary mb-3">
                  Engraving Position
                </label>
                <div className="space-y-2">
                  {positions.map((p) => (
                    <button
                      key={p.id}
                      onClick={() => setPosition(p.id)}
                      className={cn(
                        "w-full flex items-center justify-between p-4 rounded-xl border transition-all duration-200",
                        position === p.id
                          ? "border-rose-gold bg-rose-gold/10"
                          : "border-white/10 hover:border-white/20 bg-surface-card"
                      )}
                    >
                      <div className="text-left">
                        <span className="block font-medium text-text-primary">
                          {p.name}
                        </span>
                        <span className="block text-sm text-text-muted">
                          {p.description}
                        </span>
                      </div>
                      {position === p.id && (
                        <CheckIcon size={20} className="text-rose-gold" />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Summary */}
              <div className="border-t border-white/[0.06] pt-6">
                <div className="space-y-2 mb-6">
                  <div className="flex justify-between text-sm">
                    <span className="text-text-muted">{product.name}</span>
                    <span className="text-text-primary">
                      {formatPrice(product.price)}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-text-muted">Custom Engraving</span>
                    <span className="text-text-primary">
                      +{formatPrice(engravingPrice)}
                    </span>
                  </div>
                  <div className="flex justify-between text-lg font-bold pt-2 border-t border-white/[0.06]">
                    <span className="text-text-primary">Total</span>
                    <span className="text-rose-gold">{formatPrice(totalPrice)}</span>
                  </div>
                </div>

                <Button
                  size="lg"
                  className="w-full"
                  onClick={handleAddToCart}
                  disabled={!isValid}
                >
                  {isValid
                    ? "Add Customized Item to Cart"
                    : "Enter engraving text"}
                </Button>

                <p className="mt-4 text-xs text-text-muted text-center">
                  Custom engraved items are final sale and cannot be returned.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
