"use client";

import { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Card, TrendUpIcon, TrendDownIcon } from "@/components/ui";

interface StatsCardProps {
  title: string;
  value: string;
  icon: ReactNode;
  trend?: "up" | "down";
  change?: string;
  className?: string;
}

export function StatsCard({
  title,
  value,
  icon,
  trend,
  change,
  className,
}: StatsCardProps) {
  return (
    <Card className={cn("p-6", className)}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-text-muted mb-1">{title}</p>
          <p className="text-2xl font-bold text-text-primary">{value}</p>
          {change && (
            <div className="flex items-center gap-1 mt-2">
              {trend === "up" && (
                <TrendUpIcon size={14} className="text-green-500" />
              )}
              {trend === "down" && (
                <TrendDownIcon size={14} className="text-red-500" />
              )}
              <span
                className={cn(
                  "text-xs",
                  trend === "up" && "text-green-500",
                  trend === "down" && "text-red-500",
                  !trend && "text-text-muted"
                )}
              >
                {change}
              </span>
            </div>
          )}
        </div>
        <div className="w-12 h-12 rounded-lg bg-rose-gold/10 flex items-center justify-center text-rose-gold">
          {icon}
        </div>
      </div>
    </Card>
  );
}
