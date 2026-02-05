"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Button, MailIcon, ArrowRightIcon, FloatingDecorations } from "@/components/ui";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle"
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    // Simulate API call
    setTimeout(() => {
      setStatus("success");
      setTimeout(() => {
        setStatus("idle");
        setEmail("");
      }, 3000);
    }, 1000);
  };

  return (
    <section className="py-20 md:py-32 bg-surface-elevated relative overflow-hidden">
      {/* Floating Decorations */}
      <FloatingDecorations variant="minimal" />

      {/* Background pattern */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 opacity-[0.015]"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, rgba(212, 175, 55, 1) 1px, transparent 1px)`,
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Icon */}
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-rose-gold/10 border border-rose-gold/20 mb-8">
          <MailIcon size={28} className="text-rose-gold" />
        </div>

        {/* Heading */}
        <h2 className="heading-xl text-text-primary mb-4">
          Stay in the <span className="text-gold-gradient">Loop</span>
        </h2>

        {/* Description */}
        <p className="text-text-secondary text-lg max-w-2xl mx-auto mb-10">
          Be the first to know about new collections, exclusive offers, and
          styling tips from our design team.
        </p>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-xl mx-auto"
        >
          <div className="relative flex-1 w-full">
            <MailIcon
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted pointer-events-none"
            />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              required
              disabled={status === "loading" || status === "success"}
              className={cn(
                "w-full h-14 pl-12 pr-4 rounded-xl",
                "bg-surface-input border border-white/10",
                "text-text-primary placeholder:text-text-muted",
                "focus:outline-none focus:border-rose-gold/50",
                "focus:shadow-[0_0_0_3px_rgba(212,175,55,0.1)]",
                "transition-all duration-300",
                "disabled:opacity-50 disabled:cursor-not-allowed"
              )}
            />
          </div>

          <Button
            type="submit"
            size="lg"
            disabled={status === "loading" || status === "success"}
            isLoading={status === "loading"}
            className="w-full sm:w-auto min-w-[160px]"
          >
            {status === "success" ? (
              "Subscribed!"
            ) : (
              <>
                Subscribe
                <ArrowRightIcon size={18} className="ml-2" />
              </>
            )}
          </Button>
        </form>

        {/* Status Messages */}
        {status === "success" && (
          <p className="mt-4 text-emerald-400 animate-fade-in">
            Thank you for subscribing! Check your inbox for a confirmation.
          </p>
        )}

        {/* Privacy Note */}
        <p className="mt-6 text-sm text-text-muted">
          By subscribing, you agree to our{" "}
          <a href="/policies#privacy" className="underline hover:text-text-secondary">
            Privacy Policy
          </a>
          . Unsubscribe anytime.
        </p>

        {/* Trust indicators */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-text-muted">
          <div className="flex items-center gap-2 text-sm">
            <svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
              />
            </svg>
            <span>Secure & Private</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636"
              />
            </svg>
            <span>No Spam, Ever</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <svg
              className="w-4 h-4"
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
            <span>50K+ Subscribers</span>
          </div>
        </div>
      </div>
    </section>
  );
}
