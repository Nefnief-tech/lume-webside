"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import {
  Code2,
  LayoutDashboard,
  Palette,
  Layers,
  Settings,
  ChevronLeft,
  ChevronRight,
  FileText,
  Image,
  Sparkles,
  Globe,
  Heart,
  MessageCircle,
  User,
  Layout,
  FileInput,
  Star,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export interface SidebarItem {
  label: string;
  icon: typeof Code2;
  id: string;
  children?: SidebarItem[];
}

const sidebarItems: SidebarItem[] = [
  {
    label: "Dashboard",
    icon: LayoutDashboard,
    id: "dashboard",
  },
  {
    label: "Pages",
    icon: FileText,
    id: "pages",
    children: [
      { label: "Home", icon: Globe, id: "page-home" },
      { label: "Profile", icon: User, id: "page-profile" },
      { label: "Matches", icon: Heart, id: "page-matches" },
      { label: "Messages", icon: MessageCircle, id: "page-messages" },
    ],
  },
  {
    label: "Components",
    icon: Layers,
    id: "components",
    children: [
      { label: "Cards", icon: Layout, id: "comp-cards" },
      { label: "Buttons", icon: Sparkles, id: "comp-buttons" },
      { label: "Forms", icon: FileInput, id: "comp-forms" },
    ],
  },
  {
    label: "Assets",
    icon: Image,
    id: "assets",
    children: [
      { label: "Images", icon: Image, id: "asset-images" },
      { label: "Icons", icon: Star, id: "asset-icons" },
    ],
  },
  {
    label: "Theme",
    icon: Palette,
    id: "theme",
  },
  {
    label: "Settings",
    icon: Settings,
    id: "settings",
  },
];

interface SidebarProps {
  className?: string;
}

export function Sidebar({ className }: SidebarProps) {
  const [isCollapsed, setIsCollapsed] = React.useState(false);
  const [expandedItems, setExpandedItems] = React.useState<Set<string>>(
    new Set(["pages", "components"])
  );
  const [activeItem, setActiveItem] = React.useState("dashboard");

  const toggleExpanded = (id: string) => {
    setExpandedItems((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  return (
    <motion.aside
      className={cn(
        "fixed left-0 top-0 bottom-0 z-40 glass border-r border-rose-900/20",
        className
      )}
      animate={{ width: isCollapsed ? 70 : 260 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Header */}
      <div className="h-16 flex items-center justify-between px-4 border-b border-rose-900/20">
        <AnimatePresence mode="wait">
          {!isCollapsed && (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.2 }}
              className="flex items-center gap-2"
            >
              <div className="relative">
                <Code2 className="w-5 h-5 text-rose-500" />
                <div className="absolute inset-0 bg-rose-500 rounded-full blur-lg opacity-40" />
              </div>
              <span className="font-display font-semibold text-sm">
                WebIDE
              </span>
            </motion.div>
          )}
        </AnimatePresence>

        <Button
          variant="ghost"
          size="icon"
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="h-8 w-8 shrink-0"
        >
          <AnimatePresence mode="wait">
            {isCollapsed ? (
              <motion.div
                key="right"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <ChevronRight className="w-4 h-4" />
              </motion.div>
            ) : (
              <motion.div
                key="left"
                initial={{ rotate: 90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <ChevronLeft className="w-4 h-4" />
              </motion.div>
            )}
          </AnimatePresence>
        </Button>
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto overflow-x-hidden p-2 space-y-1">
        {sidebarItems.map((item) => {
          const Icon = item.icon;
          const isExpanded = expandedItems.has(item.id);
          const isActive = activeItem === item.id;
          const hasChildren = item.children && item.children.length > 0;

          return (
            <div key={item.id}>
              <motion.button
                onClick={() => {
                  setActiveItem(item.id);
                  if (hasChildren) {
                    toggleExpanded(item.id);
                  }
                }}
                className={cn(
                  "w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200",
                  isActive
                    ? "bg-gradient-to-r from-rose-600/20 to-pink-600/20 text-rose-300"
                    : "text-rose-400/60 hover:text-rose-300 hover:bg-rose-950/30"
                )}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <AnimatePresence mode="wait">
                  {!isCollapsed && (
                    <motion.span
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      transition={{ duration: 0.2 }}
                      className="flex-1 text-left text-sm font-medium truncate"
                    >
                      {item.label}
                    </motion.span>
                  )}
                </AnimatePresence>
                <AnimatePresence mode="wait">
                  {!isCollapsed && hasChildren && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.15 }}
                    >
                      <svg
                        className={cn(
                          "w-4 h-4 transition-transform duration-200",
                          isExpanded && "rotate-180"
                        )}
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.button>

              {/* Children */}
              <AnimatePresence>
                {!isCollapsed && isExpanded && hasChildren && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <div className="ml-8 mt-1 space-y-1">
                      {item.children!.map((child) => {
                        const ChildIcon = child.icon;
                        const isChildActive = activeItem === child.id;

                        return (
                          <button
                            key={child.id}
                            onClick={() => setActiveItem(child.id)}
                            className={cn(
                              "w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-all duration-200",
                              isChildActive
                                ? "text-rose-300"
                                : "text-rose-400/50 hover:text-rose-300 hover:bg-rose-950/20"
                            )}
                          >
                            <ChildIcon className="w-3.5 h-3.5" />
                            <span>{child.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      {/* Footer */}
      <div className="p-3 border-t border-rose-900/20">
        <AnimatePresence mode="wait">
          {!isCollapsed && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.2 }}
              className="glass-subtle rounded-xl p-3"
            >
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="w-4 h-4 text-rose-400" />
                <span className="text-xs font-medium text-rose-300">
                  Pro Features
                </span>
              </div>
              <p className="text-xs text-rose-400/70 mb-2">
                Unlock advanced editing tools
              </p>
              <Button
                variant="primary"
                size="sm"
                className="w-full text-xs"
              >
                Upgrade
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.aside>
  );
}
