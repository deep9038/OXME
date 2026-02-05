"use client";

import { forwardRef, type ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "link";
  size?: "sm" | "md" | "lg" | "icon";
  isLoading?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      isLoading = false,
      disabled,
      children,
      ...props
    },
    ref
  ) => {
    const baseStyles = cn(
      // Base
      "relative inline-flex items-center justify-center font-medium",
      "transition-all duration-300 ease-out",
      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-gold focus-visible:ring-offset-2 focus-visible:ring-offset-black",
      "disabled:pointer-events-none disabled:opacity-50",
      // Active state
      "active:scale-[0.98]"
    );

    const variants = {
      primary: cn(
        "bg-gradient-to-r from-rose-gold via-glow-gold to-rose-gold bg-[length:200%_100%]",
        "text-black font-semibold",
        "shadow-[0_0_20px_rgba(212,175,55,0.3)]",
        "hover:bg-[position:100%_0] hover:shadow-[0_0_30px_rgba(212,175,55,0.5)]",
        "border border-rose-gold/20"
      ),
      secondary: cn(
        "bg-transparent",
        "text-text-primary",
        "border border-silver/30",
        "hover:border-rose-gold/50 hover:text-rose-gold",
        "hover:shadow-[0_0_20px_rgba(212,175,55,0.1)]"
      ),
      ghost: cn(
        "bg-transparent",
        "text-text-secondary",
        "hover:text-text-primary hover:bg-white/5"
      ),
      link: cn(
        "bg-transparent",
        "text-rose-gold",
        "underline-offset-4 hover:underline",
        "p-0 h-auto"
      ),
    };

    const sizes = {
      sm: "h-9 px-4 text-sm rounded-lg",
      md: "h-11 px-6 text-base rounded-lg",
      lg: "h-14 px-8 text-lg rounded-xl",
      icon: "h-11 w-11 rounded-lg",
    };

    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        {...props}
      >
        {isLoading ? (
          <>
            <svg
              className="absolute h-5 w-5 animate-spin"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
            <span className="invisible">{children}</span>
          </>
        ) : (
          children
        )}
      </button>
    );
  }
);

Button.displayName = "Button";

export { Button };
