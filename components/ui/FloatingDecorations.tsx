"use client";

import { useEffect, useRef, useCallback } from "react";

// Sparkle SVG component
function Sparkle({
  size = 12,
  color = "#D4AF37",
  className = "",
}: {
  size?: number;
  color?: string;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={color}
      className={className}
    >
      <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" />
    </svg>
  );
}

// Decoration element type
interface DecorationElement {
  type: "ring" | "dot" | "sparkle";
  size: number;
  position: { top?: string; right?: string; bottom?: string; left?: string };
  color: "rose-gold" | "silver";
  opacity: number;
  parallax?: number;
  delay?: number;
  glow?: boolean;
}

// Decoration element configurations by variant
const DECORATIONS: Record<"hero" | "subtle" | "minimal", DecorationElement[]> = {
  hero: [
    // Rings
    { type: "ring", size: 128, position: { top: "5%", right: "5%" }, color: "rose-gold", opacity: 30, parallax: -30, delay: 0 },
    { type: "ring", size: 192, position: { bottom: "10%", left: "5%" }, color: "silver", opacity: 20, parallax: 20, delay: 1 },
    { type: "ring", size: 96, position: { top: "40%", left: "-2%" }, color: "rose-gold", opacity: 15, parallax: -15, delay: 0.5 },
    // Dots
    { type: "dot", size: 12, position: { top: "20%", left: "10%" }, color: "rose-gold", opacity: 60, parallax: -20, glow: true },
    { type: "dot", size: 8, position: { top: "60%", right: "8%" }, color: "silver", opacity: 50, parallax: -25, glow: true },
    { type: "dot", size: 16, position: { bottom: "25%", left: "30%" }, color: "rose-gold", opacity: 40, parallax: 15, glow: true, delay: 0.3 },
    // Sparkles
    { type: "sparkle", size: 14, position: { top: "15%", right: "15%" }, color: "rose-gold", opacity: 50, parallax: -20 },
    { type: "sparkle", size: 10, position: { bottom: "35%", right: "25%" }, color: "silver", opacity: 40, parallax: 15, delay: 0.7 },
  ],
  subtle: [
    { type: "ring", size: 80, position: { top: "10%", right: "5%" }, color: "rose-gold", opacity: 15, parallax: 0 },
    { type: "dot", size: 8, position: { bottom: "20%", left: "8%" }, color: "rose-gold", opacity: 40, glow: true },
    { type: "sparkle", size: 10, position: { top: "30%", left: "15%" }, color: "silver", opacity: 30 },
    { type: "dot", size: 6, position: { top: "60%", right: "10%" }, color: "silver", opacity: 35, glow: true },
  ],
  minimal: [
    { type: "dot", size: 6, position: { top: "15%", right: "8%" }, color: "rose-gold", opacity: 35, glow: true },
    { type: "sparkle", size: 8, position: { bottom: "20%", left: "5%" }, color: "silver", opacity: 25 },
    { type: "ring", size: 64, position: { bottom: "30%", right: "3%" }, color: "rose-gold", opacity: 10 },
  ],
};

const COLORS: Record<string, string> = {
  "rose-gold": "#D4AF37",
  silver: "#C0C0C0",
};

// Proximity glow constants
const GLOW_RADIUS = 250; // Max distance for glow effect (px)

// Convert hex opacity (0-100) to 2-char hex string
function opacityToHex(opacity: number): string {
  return Math.round(Math.min(100, Math.max(0, opacity)) * 2.55)
    .toString(16)
    .padStart(2, "0");
}

interface FloatingDecorationsProps {
  variant?: "hero" | "subtle" | "minimal";
  color?: "gold" | "silver" | "mixed";
  parallax?: boolean;
  className?: string;
}

export function FloatingDecorations({
  variant = "subtle",
  parallax = false,
  className = "",
}: FloatingDecorationsProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const elementRefs = useRef<(HTMLDivElement | null)[]>([]);
  const mouseRef = useRef({ x: -9999, y: -9999 });
  const rafRef = useRef<number>(0);

  const decorations = DECORATIONS[variant];

  // Store ref callback to avoid re-creating on each render
  const setElementRef = useCallback(
    (index: number) => (el: HTMLDivElement | null) => {
      elementRefs.current[index] = el;
    },
    []
  );

  useEffect(() => {
    // Track raw mouse coordinates
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };

      // Also update parallax transforms directly if enabled
      if (parallax && containerRef.current) {
        const nx = (e.clientX / window.innerWidth - 0.5) * 2;
        const ny = (e.clientY / window.innerHeight - 0.5) * 2;

        elementRefs.current.forEach((el, i) => {
          if (!el) return;
          const dec = decorations[i];
          if (!dec?.parallax) return;
          const px = nx * dec.parallax;
          const py = ny * dec.parallax;
          el.style.transform = `translate(${px}px, ${py}px)`;
        });
      }
    };

    // Reset glow when mouse leaves the page
    const handleMouseLeave = () => {
      mouseRef.current = { x: -9999, y: -9999 };
    };

    // Animation loop for proximity glow
    const animate = () => {
      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;

      elementRefs.current.forEach((el, i) => {
        if (!el) return;

        const dec = decorations[i];
        if (!dec) return;

        const color = COLORS[dec.color];
        const rect = el.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;

        // Euclidean distance from cursor to element center
        const dx = mx - cx;
        const dy = my - cy;
        const distance = Math.sqrt(dx * dx + dy * dy);

        // Map distance to intensity with ease-out curve
        const raw = Math.max(0, 1 - distance / GLOW_RADIUS);
        const intensity = raw * raw; // Quadratic ease-out

        if (dec.type === "ring") {
          // Base border opacity + glow boost
          const baseOpacity = dec.opacity;
          const boostedOpacity = Math.min(100, baseOpacity + intensity * 50);
          const borderHex = opacityToHex(boostedOpacity);
          const glowHex = opacityToHex(intensity * 60);
          const glowHex2 = opacityToHex(intensity * 30);

          el.style.borderColor = `${color}${borderHex}`;
          el.style.boxShadow =
            intensity > 0.01
              ? `0 0 ${25 * intensity}px ${color}${glowHex}, 0 0 ${50 * intensity}px ${color}${glowHex2}`
              : "none";
        } else if (dec.type === "dot") {
          // Base bg opacity + glow boost
          const baseOpacity = dec.opacity;
          const boostedOpacity = Math.min(100, baseOpacity + intensity * 40);
          const bgHex = opacityToHex(boostedOpacity);
          const glowHex = opacityToHex(intensity * 70);
          const glowHex2 = opacityToHex(intensity * 35);

          // Keep the base glow if element has glow prop, add proximity glow on top
          const baseGlow = dec.glow ? `0 0 ${dec.size}px ${color}40` : "";
          const proximityGlow =
            intensity > 0.01
              ? `0 0 ${15 * intensity}px ${color}${glowHex}, 0 0 ${30 * intensity}px ${color}${glowHex2}`
              : "";

          el.style.backgroundColor = `${color}${bgHex}`;
          el.style.boxShadow = [baseGlow, proximityGlow]
            .filter(Boolean)
            .join(", ") || "none";
        } else if (dec.type === "sparkle") {
          // Boost opacity + add drop-shadow glow
          const baseOpacity = dec.opacity / 100;
          const boostedOpacity = Math.min(1, baseOpacity + intensity * 0.5);
          const glowSpread = 20 * intensity;
          const glowAlpha = intensity * 0.8;

          el.style.opacity = String(boostedOpacity);
          el.style.filter =
            intensity > 0.01
              ? `drop-shadow(0 0 ${glowSpread}px rgba(${color === "#D4AF37" ? "212,175,55" : "192,192,192"},${glowAlpha}))`
              : "none";
        }
      });

      rafRef.current = requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);
    rafRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      cancelAnimationFrame(rafRef.current);
    };
  }, [parallax, decorations]);

  return (
    <div
      ref={containerRef}
      className={`absolute inset-0 overflow-visible pointer-events-none hidden md:block ${className}`}
      style={{ zIndex: 1 }}
    >
      {decorations.map((dec, index) => {
        const color = COLORS[dec.color];
        const baseStyle: React.CSSProperties = {
          ...dec.position,
          transition: "transform 0.5s ease-out, box-shadow 0.3s ease-out, opacity 0.3s ease-out, filter 0.3s ease-out, border-color 0.3s ease-out, background-color 0.3s ease-out",
          animationDelay: dec.delay ? `${dec.delay}s` : undefined,
        };

        if (dec.type === "ring") {
          return (
            <div
              key={index}
              ref={setElementRef(index)}
              className="absolute rounded-full motion-safe:animate-float"
              style={{
                ...baseStyle,
                width: dec.size,
                height: dec.size,
                border: "1px solid",
                borderColor: `${color}${opacityToHex(dec.opacity)}`,
              }}
            />
          );
        }

        if (dec.type === "dot") {
          return (
            <div
              key={index}
              ref={setElementRef(index)}
              className="absolute rounded-full motion-safe:animate-pulse-glow"
              style={{
                ...baseStyle,
                width: dec.size,
                height: dec.size,
                backgroundColor: `${color}${opacityToHex(dec.opacity)}`,
                boxShadow: dec.glow
                  ? `0 0 ${dec.size}px ${color}40`
                  : undefined,
              }}
            />
          );
        }

        if (dec.type === "sparkle") {
          return (
            <div
              key={index}
              ref={setElementRef(index)}
              className="absolute motion-safe:animate-pulse"
              style={{
                ...baseStyle,
                opacity: dec.opacity / 100,
              }}
            >
              <Sparkle size={dec.size} color={color} />
            </div>
          );
        }

        return null;
      })}
    </div>
  );
}
