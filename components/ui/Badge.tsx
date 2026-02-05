"use client";

import { type HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "gold" | "new" | "sale" | "outline";
}

function Badge({
  className,
  variant = "default",
  children,
  ...props
}: BadgeProps) {
  const variants = {
    default: "bg-surface-overlay text-text-secondary border-transparent",
    gold: "bg-rose-gold/10 text-rose-gold border-rose-gold/20",
    new: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    sale: "bg-red-500/10 text-red-400 border-red-500/20",
    outline: "bg-transparent text-text-secondary border-white/20",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5",
        "text-xs font-medium uppercase tracking-wide",
        "transition-colors duration-200",
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}

export { Badge };
