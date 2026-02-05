"use client";

import * as React from "react";
import { motion } from "framer-motion";
import {
  Flame,
  Download,
  ArrowLeft,
  Apple,
  Monitor,
  Smartphone,
  Check,
  Package,
  Shield,
  Zap,
  Heart,
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function DownloadPage() {
  const platforms = [
    {
      name: "Android",
      icon: Smartphone,
      version: "1.2.0",
      size: "45 MB",
      badge: "Most Popular",
      color: "rose",
      features: [
        "APK file for easy installation",
        "Works on Android 8.0+",
        "Optimized for all screen sizes",
        "No Google Services required",
      ],
    },
    {
      name: "iOS",
      icon: Apple,
      version: "Coming Soon",
      size: "—",
      badge: "Beta",
      color: "pink",
      features: [
        "TestFlight access available",
        "iOS 15.0 or later required",
        "iPhone & iPad supported",
        "Join waitlist for early access",
      ],
      disabled: true,
    },
    {
      name: "Desktop",
      icon: Monitor,
      version: "1.2.0",
      size: "68 MB",
      badge: "New",
      color: "rose",
      features: [
        "Windows, macOS, and Linux",
        "Native performance",
        "Keyboard shortcuts",
        "Multi-window support",
      ],
    },
  ];

  const requirements = [
    { icon: Smartphone, text: "Android 8.0 (Oreo) or higher" },
    { icon: Package, text: "50 MB free storage space" },
    { icon: Zap, text: "2GB RAM recommended" },
    { icon: Shield, text: "No root access required" },
  ];

  return (
    <div className="min-h-screen bg-surface-0">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="sticky top-0 z-50 glass border-b border-rose-900/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <motion.div
              whileHover={{ rotate: 15 }}
              transition={{ duration: 0.2 }}
            >
              <Flame className="w-6 h-6 sm:w-7 sm:h-7 text-rose-500" />
            </motion.div>
            <span className="font-display font-semibold text-lg sm:text-xl">Lume</span>
          </Link>
          <Link href="/">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Button>
          </Link>
        </div>
      </motion.header>

      {/* Hero Section */}
      <section className="py-16 sm:py-24 relative overflow-hidden">
        <div className="absolute inset-0 grid-pattern" />
        <div className="absolute inset-0">
          <motion.div
            className="absolute top-1/4 left-1/4 w-64 h-64 sm:w-96 sm:h-96 bg-rose-600/20 rounded-full blur-3xl"
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          <motion.div
            className="absolute bottom-1/4 right-1/4 w-64 h-64 sm:w-96 sm:h-96 bg-pink-600/20 rounded-full blur-3xl"
            animate={{
              scale: [1.3, 1, 1.3],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Download className="w-16 h-16 sm:w-20 sm:h-20 text-rose-400 mx-auto mb-6" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-4 sm:mb-6"
          >
            Download <span className="text-gradient">Lume</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg sm:text-xl text-rose-200/80 max-w-2xl mx-auto mb-8 sm:mb-12"
          >
            Get started with the future of dating. Choose your platform and download
            the app today.
          </motion.p>
        </div>
      </section>

      {/* Download Cards */}
      <section className="py-8 sm:py-16 relative">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-3 gap-6">
            {platforms.map((platform, index) => {
              const Icon = platform.icon;
              return (
                <motion.div
                  key={platform.name}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card
                    variant={platform.disabled ? "solid" : "glass"}
                    hover={!platform.disabled}
                    className="p-6 h-full"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-14 h-14 rounded-xl bg-rose-600/20 flex items-center justify-center">
                        <Icon className="w-7 h-7 text-rose-400" />
                      </div>
                      {platform.badge && (
                        <Badge
                          variant={platform.color === "rose" ? "rose" : "pink"}
                          size="sm"
                        >
                          {platform.badge}
                        </Badge>
                      )}
                    </div>

                    <h3 className="text-xl font-semibold mb-1">{platform.name}</h3>
                    <p className="text-rose-400/60 text-sm mb-4">
                      v{platform.version} • {platform.size}
                    </p>

                    <ul className="space-y-2 mb-6">
                      {platform.features.map((feature, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-rose-200/80">
                          <Check className="w-4 h-4 text-rose-400 flex-shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    {platform.disabled ? (
                      <Button
                        variant="glass"
                        className="w-full"
                        disabled
                      >
                        Coming Soon
                      </Button>
                    ) : (
                      <Button
                        className="w-full glow-rose-subtle"
                        href={`/downloads/lume-${platform.name.toLowerCase()}-${platform.version}.apk`}
                      >
                        <Download className="w-4 h-4 mr-2" />
                        Download {platform.name === "Desktop" ? "App" : "APK"}
                      </Button>
                    )}
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Requirements */}
      <section className="py-8 sm:py-16 relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass rounded-2xl sm:rounded-3xl p-6 sm:p-10"
          >
            <h2 className="text-2xl sm:text-3xl font-display font-bold mb-6 sm:mb-8 text-center">
              System Requirements
            </h2>

            <div className="grid sm:grid-cols-2 gap-4">
              {requirements.map((req, index) => {
                const Icon = req.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="flex items-center gap-3 p-4 rounded-xl bg-rose-950/30 border border-rose-900/20"
                  >
                    <div className="w-10 h-10 rounded-lg bg-rose-600/20 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5 text-rose-400" />
                    </div>
                    <span className="text-rose-200/80 text-sm">{req.text}</span>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Installation Guide */}
      <section className="py-8 sm:py-16 relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-8 sm:mb-12"
          >
            <Badge variant="rose" className="mb-4">How to Install</Badge>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold mb-4">
              Get Started in <span className="text-gradient">Minutes</span>
            </h2>
          </motion.div>

          <div className="space-y-4">
            {[
              {
                step: "01",
                title: "Download the APK",
                description: "Click the download button above to get the Lume APK file.",
              },
              {
                step: "02",
                title: "Enable Unknown Sources",
                description: "Go to Settings > Security > Allow installation from unknown sources.",
              },
              {
                step: "03",
                title: "Install & Enjoy",
                description: "Open the downloaded file and follow the installation prompts.",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="glass p-4 sm:p-6 rounded-2xl flex items-start gap-4 sm:gap-6">
                  <div className="text-3xl sm:text-4xl font-display font-bold text-rose-500/30 flex-shrink-0">
                    {item.step}
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-semibold mb-2">{item.title}</h3>
                    <p className="text-rose-300/70 text-sm">{item.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 sm:py-20 relative">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass rounded-2xl sm:rounded-3xl p-6 sm:p-12 text-center relative overflow-hidden"
          >
            <div className="absolute inset-0">
              <motion.div
                className="absolute top-0 right-0 w-32 h-32 sm:w-64 sm:h-64 bg-rose-600/20 rounded-full blur-3xl"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 4, repeat: Infinity }}
              />
              <motion.div
                className="absolute bottom-0 left-0 w-32 h-32 sm:w-64 sm:h-64 bg-pink-600/20 rounded-full blur-3xl"
                animate={{ scale: [1.2, 1, 1.2] }}
                transition={{ duration: 5, repeat: Infinity }}
              />
            </div>

            <div className="relative z-10">
              <Heart className="w-10 h-10 sm:w-12 sm:h-12 text-rose-400 mx-auto mb-4 sm:mb-6" />
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold mb-3 sm:mb-4">
                Ready to Find <span className="text-gradient">Love?</span>
              </h2>
              <p className="text-rose-200/70 text-base sm:text-lg mb-6 sm:mb-8 max-w-xl mx-auto">
                Download Lume now and join thousands of users finding authentic
                connections every day.
              </p>
              <Button
                size="lg"
                className="text-base sm:text-lg px-6 sm:px-8 py-5 sm:py-6 glow-rose-subtle"
                href="/downloads/lume-android-1.2.0.apk"
              >
                <Download className="w-4 h-4 sm:w-5 h-5 mr-2" />
                Download for Android
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 sm:py-12 border-t border-rose-900/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Flame className="w-5 h-5 sm:w-6 sm:h-6 text-rose-500" />
              <span className="font-display font-semibold text-lg sm:text-xl">Lume</span>
            </div>
            <p className="text-rose-300/40 text-xs sm:text-sm text-center">
              © 2025 Lume. Built with ❤️ for the future of dating.
            </p>
            <Link href="/">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Home
              </Button>
            </Link>
          </div>
        </div>
      </footer>

      {/* Background Decorations */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
        <motion.div
          className="absolute top-1/4 left-1/4 w-64 h-64 sm:w-96 sm:h-96 bg-rose-600/10 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.2, 0.3, 0.2],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-64 h-64 sm:w-96 sm:h-96 bg-pink-600/10 rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.2, 0.3, 0.2],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>
    </div>
  );
}
