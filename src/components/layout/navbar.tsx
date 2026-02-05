"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import {
  Flame,
  Heart,
  MessageCircle,
  User,
  Settings,
  Bell,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export interface NavItem {
  label: string;
  icon: typeof Heart;
  href: string;
  badge?: number;
}

const navItems: NavItem[] = [
  { label: "Discover", icon: Flame, href: "#discover", badge: 12 },
  { label: "Matches", icon: Heart, href: "#matches", badge: 3 },
  { label: "Messages", icon: MessageCircle, href: "#messages", badge: 7 },
  { label: "Profile", icon: User, href: "#profile" },
];

export function Navbar({ className }: { className?: string }) {
  const [activeItem, setActiveItem] = React.useState("Discover");

  return (
    <motion.nav
      className={cn(
        "fixed top-4 left-4 right-4 z-50",
        className
      )}
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="glass rounded-2xl px-2 py-2 flex items-center justify-between max-w-7xl mx-auto">
        {/* Logo */}
        <motion.div
          className="flex items-center gap-2 px-3"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.2 }}
        >
          <div className="relative">
            <Flame className="w-7 h-7 text-rose-500" />
            <motion.div
              className="absolute inset-0 bg-rose-500 rounded-full blur-xl opacity-50"
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.5, 0.7, 0.5],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          </div>
          <span className="font-display font-semibold text-xl tracking-tight">
            Flame
          </span>
        </motion.div>

        {/* Navigation Items */}
        <div className="hidden md:flex items-center gap-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeItem === item.label;

            return (
              <motion.button
                key={item.label}
                onClick={() => setActiveItem(item.label)}
                className={cn(
                  "relative px-4 py-2 rounded-xl flex items-center gap-2 transition-all duration-200",
                  isActive
                    ? "bg-gradient-to-r from-rose-600/20 to-pink-600/20 text-rose-300"
                    : "text-rose-400/60 hover:text-rose-300 hover:bg-rose-950/30"
                )}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Icon className="w-4 h-4" />
                <span className="text-sm font-medium">{item.label}</span>
                {item.badge && (
                  <span
                    className={cn(
                      "absolute -top-1 -right-1 w-5 h-5 rounded-full text-xs font-semibold flex items-center justify-center",
                      isActive
                        ? "bg-rose-500 text-white"
                        : "bg-surface-3 text-rose-400"
                    )}
                  >
                    {item.badge}
                  </span>
                )}
              </motion.button>
            );
          })}
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="relative">
            <Bell className="w-4 h-4" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full" />
          </Button>
          <Button variant="ghost" size="icon">
            <Settings className="w-4 h-4" />
          </Button>
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-rose-600 to-pink-600 flex items-center justify-center cursor-pointer hover:scale-105 transition-transform">
            <User className="w-4 h-4 text-white" />
          </div>
        </div>
      </div>
    </motion.nav>
  );
}
