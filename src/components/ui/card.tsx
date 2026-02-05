"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

export interface CardProps {
  variant?: "glass" | "solid" | "gradient";
  hover?: boolean;
  className?: string;
  children: React.ReactNode;
}

const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant = "glass", hover = true, children }, ref) => {
    const variants = {
      glass: "glass",
      solid: "bg-surface-2 border border-rose-900/30",
      gradient:
        "bg-gradient-to-br from-rose-950/50 to-pink-950/50 border border-rose-800/20",
    };

    return (
      <motion.div
        ref={ref}
        className={cn(
          "rounded-2xl overflow-hidden",
          variants[variant],
          hover && "hover:border-rose-600/30 transition-all duration-300",
          className
        )}
        whileHover={hover ? { y: -4, boxShadow: "0 20px 40px rgba(244, 63, 94, 0.15)" } : {}}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.div>
    );
  }
);

Card.displayName = "Card";

export { Card };
