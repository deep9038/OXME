"use client";

import { cn } from "@/lib/utils";

interface SkeletonProps {
  className?: string;
}

function Skeleton({ className }: SkeletonProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-lg bg-surface-card",
        // Shimmer animation
        "before:absolute before:inset-0",
        "before:-translate-x-full before:animate-[shimmer_2s_infinite]",
        "before:bg-gradient-to-r before:from-transparent before:via-white/5 before:to-transparent",
        className
      )}
    />
  );
}

// Pre-built skeleton components for common use cases

function SkeletonText({ className }: SkeletonProps) {
  return <Skeleton className={cn("h-4 w-full", className)} />;
}

function SkeletonTitle({ className }: SkeletonProps) {
  return <Skeleton className={cn("h-6 w-3/4", className)} />;
}

function SkeletonImage({ className }: SkeletonProps) {
  return <Skeleton className={cn("aspect-square w-full", className)} />;
}

function SkeletonAvatar({ className }: SkeletonProps) {
  return <Skeleton className={cn("h-10 w-10 rounded-full", className)} />;
}

function SkeletonButton({ className }: SkeletonProps) {
  return <Skeleton className={cn("h-11 w-32", className)} />;
}

function SkeletonCard({ className }: SkeletonProps) {
  return (
    <div className={cn("space-y-4", className)}>
      <SkeletonImage />
      <div className="space-y-2 p-4">
        <SkeletonTitle />
        <SkeletonText className="w-1/2" />
      </div>
    </div>
  );
}

function SkeletonProductCard({ className }: SkeletonProps) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl bg-surface-card border border-white/[0.06]",
        className
      )}
    >
      <SkeletonImage className="rounded-none" />
      <div className="space-y-3 p-4">
        <SkeletonText className="w-2/3" />
        <SkeletonText className="w-1/3" />
      </div>
    </div>
  );
}

export {
  Skeleton,
  SkeletonText,
  SkeletonTitle,
  SkeletonImage,
  SkeletonAvatar,
  SkeletonButton,
  SkeletonCard,
  SkeletonProductCard,
};
