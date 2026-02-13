"use client";

import { forwardRef, type InputHTMLAttributes, useState, useId } from "react";
import { cn } from "@/lib/utils";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      type = "text",
      label,
      error,
      hint,
      leftIcon,
      rightIcon,
      disabled,
      ...props
    },
    ref
  ) => {
    const [isFocused, setIsFocused] = useState(false);
    const autoId = useId();
    const inputId = props.id || autoId;

    return (
      <div className="w-full">
        {label && (
          <label
            htmlFor={inputId}
            className={cn(
              "mb-2 block text-sm font-medium transition-colors duration-200",
              isFocused ? "text-rose-gold" : "text-text-secondary",
              error && "text-red-400"
            )}
          >
            {label}
          </label>
        )}

        <div className="relative">
          {leftIcon && (
            <div className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-text-muted">
              {leftIcon}
            </div>
          )}

          <input
            ref={ref}
            id={inputId}
            type={type}
            disabled={disabled}
            onFocus={(e) => {
              setIsFocused(true);
              props.onFocus?.(e);
            }}
            onBlur={(e) => {
              setIsFocused(false);
              props.onBlur?.(e);
            }}
            className={cn(
              // Base styles
              "w-full rounded-lg bg-surface-input px-4 py-3",
              "text-text-primary placeholder:text-text-muted",
              "transition-all duration-300 ease-out",
              // Border
              "border border-white/10",
              "hover:border-white/20",
              "focus:border-rose-gold/50 focus:outline-none",
              "focus:shadow-[0_0_0_3px_rgba(212,175,55,0.1)]",
              // Disabled
              "disabled:cursor-not-allowed disabled:opacity-50",
              // Error state
              error && "border-red-400/50 focus:border-red-400",
              // Icon padding
              leftIcon && "pl-12",
              rightIcon && "pr-12",
              className
            )}
            {...props}
          />

          {rightIcon && (
            <div className="absolute right-4 top-1/2 -translate-y-1/2 text-text-muted">
              {rightIcon}
            </div>
          )}

          {/* Focus glow effect */}
          <div
            className={cn(
              "pointer-events-none absolute inset-0 rounded-lg opacity-0 transition-opacity duration-300",
              "bg-gradient-to-r from-rose-gold/5 to-transparent",
              isFocused && !error && "opacity-100"
            )}
          />
        </div>

        {(error || hint) && (
          <p
            className={cn(
              "mt-2 text-sm",
              error ? "text-red-400" : "text-text-muted"
            )}
          >
            {error || hint}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";

export { Input };
