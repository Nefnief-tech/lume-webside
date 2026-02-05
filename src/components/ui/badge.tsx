"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

export interface BadgeProps {
  variant?: "default" | "rose" | "pink" | "outline";
  size?: "sm" | "md";
  className?: string;
  children: React.ReactNode;
}

const Badge = React.forwardRef<HTMLDivElement, BadgeProps>(
  ({ className, variant = "default", size = "md", children }, ref) => {
    const variants = {
      default:
        "bg-surface-3 text-rose-200 border border-rose-700/30",
      rose:
        "bg-rose-600/20 text-rose-300 border border-rose-500/30",
      pink:
        "bg-pink-600/20 text-pink-300 border border-pink-500/30",
      outline:
        "bg-transparent text-rose-400 border border-rose-600/50",
    };

    const sizes = {
      sm: "px-2.5 py-0.5 text-xs",
      md: "px-3 py-1 text-sm",
    };

    return (
      <motion.div
        ref={ref}
        className={cn(
          "inline-flex items-center rounded-full font-medium",
          variants[variant],
          sizes[size],
          className
        )}
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.2 }}
      >
        {children}
      </motion.div>
    );
  }
);

Badge.displayName = "Badge";

export { Badge };
