"use client";

import * as React from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  Flame,
  Sparkles,
  ArrowRight,
  Play,
  Shield,
  MessageCircle,
  Smartphone,
  Box,
  Heart,
  ChevronRight,
  Download,
  CheckCircle2,
  Github,
  Twitter,
  Globe,
  Camera,
  Users,
  Zap,
  Star,
  X,
  Check,
  Crown,
  Lock,
  UserCheck,
  AlertTriangle,
  Eye,
  MapPin,
  Clock,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function Home() {
  const { scrollY } = useScroll();
  const heroOpacity = useTransform(scrollY, [0, 300], [1, 0]);
  const heroScale = useTransform(scrollY, [0, 300], [1, 0.95]);

  const features = [
    {
      icon: Camera,
      title: "3D Profile Creation",
      description: "Transform your photos into stunning photorealistic 3D avatars. View profiles from every angle.",
      color: "rose",
    },
    {
      icon: Sparkles,
      title: "Smart Matching",
      description: "AI-driven compatibility scoring based on preferences, interests, and behavior patterns.",
      color: "pink",
    },
    {
      icon: Heart,
      title: "Real Connections",
      description: "Swipe-Only-Once technology ensures profiles never reappear. Every profile is unique.",
      color: "rose",
    },
    {
      icon: MessageCircle,
      title: "Real-Time Chat",
      description: "Instant messaging with media support, read receipts, and push notifications.",
      color: "pink",
    },
    {
      icon: Shield,
      title: "Privacy First",
      description: "Your data belongs to you. Location distortion and consent-based tracking.",
      color: "rose",
    },
    {
      icon: Smartphone,
      title: "Cross-Platform",
      description: "Native performance on iOS, Android, Web, and Desktop. Beautiful everywhere.",
      color: "pink",
    },
  ];

  return (
    <div className="min-h-screen bg-surface-0">
      {/* Hero Section */}
      <motion.section
        style={{ opacity: heroOpacity, scale: heroScale }}
        className="relative min-h-screen flex items-center justify-center overflow-hidden px-4 sm:px-6"
      >
        {/* Animated Background */}
        <div className="absolute inset-0 grid-pattern" />
        <div className="absolute inset-0">
          <motion.div
            className="absolute top-1/4 left-1/4 w-64 h-64 sm:w-96 sm:h-96 bg-rose-600/30 rounded-full blur-3xl"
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
            className="absolute bottom-1/4 right-1/4 w-64 h-64 sm:w-96 sm:h-96 bg-pink-600/30 rounded-full blur-3xl"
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

        {/* Floating 3D Elements - Hidden on mobile */}
        <div className="absolute inset-0 pointer-events-none hidden md:block">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-16 h-16 sm:w-20 sm:h-20 glass rounded-2xl flex items-center justify-center"
              style={{
                left: `${10 + i * 15}%`,
                top: `${20 + (i % 3) * 30}%`,
              }}
              animate={{
                y: [0, -20, 0],
                rotate: [0, 5, -5, 0],
              }}
              transition={{
                duration: 4 + i,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.5,
              }}
            >
              <Box className="w-6 h-6 sm:w-8 sm:h-8 text-rose-400" />
            </motion.div>
          ))}
        </div>

        <div className="relative z-10 max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Badge variant="rose" size="md" className="mb-4 sm:mb-6 text-xs sm:text-sm">
              <Sparkles className="w-3 h-3 mr-1" />
              Experience Love in Three Dimensions
            </Badge>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-display font-bold mb-4 sm:mb-6"
          >
            <span className="text-gradient">Lume</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg sm:text-xl md:text-2xl text-rose-200/80 max-w-3xl mx-auto mb-6 sm:mb-8 px-4"
          >
            A revolutionary dating app featuring photorealistic 3D profiles
            and smart matching for authentic connections.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 px-4"
          >
            <Button
              size="lg"
              className="text-base sm:text-lg px-6 sm:px-8 py-5 sm:py-6 glow-rose-subtle w-full sm:w-auto"
              href="/download"
            >
              <Download className="w-4 h-4 sm:w-5 h-5 mr-2" />
              Get Started Free
            </Button>
            <Button variant="glass" size="lg" className="text-base sm:text-lg px-6 sm:px-8 py-5 sm:py-6 w-full sm:w-auto">
              <Play className="w-4 h-4 sm:w-5 h-5 mr-2" />
              Watch Demo
            </Button>
          </motion.div>

          {/* Platform Badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="flex items-center justify-center gap-3 sm:gap-6 mt-8 sm:mt-12 flex-wrap px-4"
          >
            {["iOS", "Android", "Web", "Desktop"].map((platform) => (
              <Badge key={platform} variant="outline" className="px-3 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm">
                {platform}
              </Badge>
            ))}
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="grid grid-cols-3 gap-4 sm:gap-6 max-w-2xl mx-auto mt-12 sm:mt-16 px-4"
          >
            {[
              { label: "Downloads", value: "50K+" },
              { label: "Active Users", value: "25K+" },
              { label: "Matches Made", value: "100K+" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-2xl sm:text-3xl md:text-4xl font-display font-bold text-gradient">
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm text-rose-400/60">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ChevronRight className="w-5 h-5 sm:w-6 h-6 text-rose-400 rotate-90" />
        </motion.div>
      </motion.section>

      {/* Features Section */}
      <section className="py-16 sm:py-24 lg:py-32 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12 sm:mb-16"
          >
            <Badge variant="rose" className="mb-4">Features</Badge>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-4">
              Everything You Need for <span className="text-gradient">Authentic</span> Connections
            </h2>
            <p className="text-rose-200/70 text-base sm:text-lg max-w-2xl mx-auto">
              Experience the future of online dating with our revolutionary 3D profiles
              and smart matching algorithm.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card variant="glass" hover className="p-4 sm:p-6 h-full">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-rose-600/20 flex items-center justify-center mb-3 sm:mb-4">
                      <Icon className="w-6 h-6 sm:w-7 sm:h-7 text-rose-400" />
                    </div>
                    <h3 className="text-base sm:text-xl font-semibold mb-2">{feature.title}</h3>
                    <p className="text-sm sm:text-base text-rose-300/70">{feature.description}</p>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3D Demo Section */}
      <section className="py-16 sm:py-24 lg:py-32 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Badge variant="rose" className="mb-4">3D Profiles</Badge>
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-4 sm:mb-6">
                Step Into the <span className="text-gradient">Third Dimension</span>
              </h2>
              <p className="text-rose-200/70 text-base sm:text-lg mb-6 sm:mb-8">
                Transform your photos into stunning photorealistic 3D avatars.
                View profiles from every angle and make more meaningful connections.
              </p>
              <ul className="space-y-3 sm:space-y-4 mb-6 sm:mb-8">
                {[
                  "Upload photos from different angles",
                  "Advanced photogrammetry processing",
                  "Interactive, rotatable 3D model",
                  "View profiles like never before",
                ].map((item, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.1 }}
                    className="flex items-start sm:items-center gap-2 sm:gap-3"
                  >
                    <div className="w-5 h-5 sm:w-6 h-6 rounded-full bg-rose-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <CheckCircle2 className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
                    </div>
                    <span className="text-sm sm:text-base text-rose-200/80">{item}</span>
                  </motion.li>
                ))}
              </ul>
              <Button size="lg" className="w-full sm:w-auto group">
                <Play className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" />
                Watch Demo Video
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative order-first lg:order-last"
            >
              <div className="aspect-video sm:aspect-[16/9] lg:aspect-video rounded-2xl sm:rounded-3xl glass overflow-hidden mx-auto max-w-lg relative group cursor-pointer">
                {/* Video Thumbnail Background */}
                <div className="absolute inset-0 bg-gradient-to-br from-rose-950/90 via-pink-950/80 to-rose-950/90">
                  {/* Animated background pattern */}
                  <div className="absolute inset-0 grid-pattern opacity-50" />
                  <motion.div
                    className="absolute top-1/4 left-1/4 w-48 h-48 bg-rose-600/20 rounded-full blur-3xl"
                    animate={{
                      scale: [1, 1.3, 1],
                      opacity: [0.3, 0.5, 0.3],
                    }}
                    transition={{
                      duration: 6,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                  <motion.div
                    className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-pink-600/20 rounded-full blur-3xl"
                    animate={{
                      scale: [1.3, 1, 1.3],
                      opacity: [0.3, 0.5, 0.3],
                    }}
                    transition={{
                      duration: 8,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                </div>

                {/* Floating 3D Profile Preview */}
                <motion.div
                  className="absolute inset-0 flex items-center justify-center"
                  animate={{ rotateY: [0, 15, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                >
                  <div className="relative">
                    <motion.div
                      className="w-32 h-32 sm:w-40 sm:h-40 rounded-2xl bg-gradient-to-br from-rose-900/50 to-pink-900/50 border border-rose-500/30 flex items-center justify-center"
                      animate={{ rotate: [0, 5, -5, 0] }}
                      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    >
                      <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-br from-rose-600/40 to-pink-600/40 flex items-center justify-center">
                        <Users className="w-10 h-10 sm:w-12 sm:h-12 text-rose-300/80" />
                      </div>
                    </motion.div>
                    {/* Profile cards floating around */}
                    <motion.div
                      className="absolute -top-4 -right-4 w-16 h-20 rounded-xl bg-rose-900/60 border border-rose-500/20"
                      animate={{ y: [0, -8, 0] }}
                      transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
                    />
                    <motion.div
                      className="absolute -bottom-4 -left-4 w-16 h-20 rounded-xl bg-pink-900/60 border border-pink-500/20"
                      animate={{ y: [0, 8, 0] }}
                      transition={{ duration: 3.5, repeat: Infinity, delay: 1 }}
                    />
                  </div>
                </motion.div>

                {/* Play Button */}
                <motion.div
                  className="absolute inset-0 flex items-center justify-center"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <div className="relative">
                    <motion.div
                      className="absolute inset-0 rounded-full bg-rose-500/30 blur-xl"
                      animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                    <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-br from-rose-500 to-pink-500 flex items-center justify-center shadow-2xl shadow-rose-500/30 group-hover:shadow-rose-500/50 transition-shadow">
                      <Play className="w-6 h-6 sm:w-8 sm:h-8 text-white ml-1" fill="white" />
                    </div>
                  </div>
                </motion.div>

                {/* Video info overlay at bottom */}
                <motion.div
                  className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 bg-gradient-to-t from-surface-0 via-surface-0/90 to-transparent"
                  animate={{ opacity: [0.8, 1, 0.8] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  <p className="text-sm font-medium text-rose-300">Watch Demo</p>
                  <p className="text-xs text-rose-400/60">See Lume in action • 2:30</p>
                </motion.div>

                {/* Floating badges */}
                <motion.div
                  className="absolute top-4 right-4 sm:top-6 sm:right-6 glass px-2 sm:px-3 py-1 rounded-full text-xs"
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  <span className="font-medium">✨ New</span>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 sm:py-24 lg:py-32 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12 sm:mb-16"
          >
            <Badge variant="rose" className="mb-4">How It Works</Badge>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-4">
              Get Started in <span className="text-gradient">3 Simple Steps</span>
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
            {[
              {
                number: "01",
                title: "Create Your 3D Profile",
                description: "Upload your photos and let our AI create your stunning 3D avatar",
                icon: Camera,
              },
              {
                number: "02",
                title: "Discover Matches",
                description: "Swipe through profiles and find people you genuinely connect with",
                icon: Heart,
              },
              {
                number: "03",
                title: "Start Connecting",
                description: "Chat in real-time and build meaningful relationships",
                icon: MessageCircle,
              },
            ].map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <div className="glass p-4 sm:p-6 lg:p-8 rounded-2xl sm:rounded-3xl text-center h-full">
                    <div className="w-12 h-12 sm:w-14 sm:h-16 lg:w-16 lg:h-16 mx-auto mb-3 sm:mb-6 rounded-xl bg-gradient-to-br from-rose-600/20 to-pink-600/20 flex items-center justify-center">
                      <Icon className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 text-rose-400" />
                    </div>
                    <div className="text-2xl sm:text-3xl lg:text-4xl font-display font-bold text-rose-500/30 mb-2 sm:mb-3">
                      {step.number}
                    </div>
                    <h3 className="text-base sm:text-lg lg:text-xl font-semibold mb-1 sm:mb-2">{step.title}</h3>
                    <p className="text-xs sm:text-sm text-rose-300/60 line-clamp-2">{step.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 sm:py-24 lg:py-32 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12 sm:mb-16"
          >
            <Badge variant="rose" className="mb-4">Testimonials</Badge>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-4">
              <span className="text-gradient">Success Stories</span>
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {[
              {
                name: "Sarah & Michael",
                text: "The 3D profiles made it feel like I already knew Michael before we even met. We've been together for 6 months now!",
                rating: 5,
              },
              {
                name: "Emma & James",
                text: "Finally, a dating app that shows the real person. The smart matching is incredible - we had so much in common!",
                rating: 5,
              },
              {
                name: "Olivia & David",
                text: "I love that profiles don't reappear. Every swipe feels meaningful, and I found David within the first week!",
                rating: 5,
              },
            ].map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card variant="glass" hover className="p-4 sm:p-6">
                  <div className="flex gap-0.5 mb-3 sm:mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 sm:w-5 h-5 text-rose-400 fill-rose-400" />
                    ))}
                  </div>
                  <p className="text-sm sm:text-base text-rose-200/80 mb-3 sm:mb-4 line-clamp-3">"{testimonial.text}"</p>
                  <p className="text-sm font-semibold text-rose-300">— {testimonial.name}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-16 sm:py-24 lg:py-32 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12 sm:mb-16"
          >
            <Badge variant="rose" className="mb-4">Pricing</Badge>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-4">
              Choose Your <span className="text-gradient">Experience</span>
            </h2>
            <p className="text-rose-200/70 text-base sm:text-lg max-w-2xl mx-auto">
              Start free and upgrade when you're ready for more features.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {[
              {
                name: "Free",
                price: "$0",
                period: "forever",
                description: "Perfect for getting started",
                features: [
                  "3D profile creation",
                  "10 swipes per day",
                  "Basic matching",
                  "1 active chat",
                  "Standard support",
                ],
                cta: "Get Started",
                popular: false,
              },
              {
                name: "Premium",
                price: "$9.99",
                period: "/month",
                description: "Most popular choice",
                features: [
                  "Everything in Free",
                  "Unlimited swipes",
                  "Advanced matching",
                  "Unlimited chats",
                  "See who liked you",
                  "Read receipts",
                  "Priority support",
                ],
                cta: "Start Free Trial",
                popular: true,
              },
              {
                name: "Premium+",
                price: "$19.99",
                period: "/month",
                description: "Ultimate experience",
                features: [
                  "Everything in Premium",
                  "Profile boost monthly",
                  "Exclusive badges",
                  "Incognito mode",
                  "Early access to features",
                  "Dedicated support",
                ],
                cta: "Go Premium+",
                popular: false,
              },
            ].map((plan, index) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative"
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-10">
                    <Badge variant="rose" className="px-3 py-1 text-sm">
                      Most Popular
                    </Badge>
                  </div>
                )}
                <Card
                  variant={plan.popular ? "gradient" : "glass"}
                  hover={!plan.popular}
                  className="p-6 h-full"
                >
                  <div className="text-center mb-6">
                    <div className="flex items-center justify-center gap-2 mb-2">
                      {plan.popular && <Crown className="w-5 h-5 text-rose-400" />}
                      <h3 className="text-xl font-semibold">{plan.name}</h3>
                    </div>
                    <p className="text-rose-300/60 text-sm mb-4">{plan.description}</p>
                    <div className="flex items-baseline justify-center gap-1">
                      <span className="text-4xl sm:text-5xl font-display font-bold text-gradient">
                        {plan.price}
                      </span>
                      <span className="text-rose-400/60">{plan.period}</span>
                    </div>
                  </div>

                  <ul className="space-y-3 mb-6">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm">
                        <Check className="w-4 h-4 text-rose-400 flex-shrink-0" />
                        <span className="text-rose-200/80">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Button
                    variant={plan.popular ? "primary" : "glass"}
                    className="w-full"
                    size="lg"
                    href={plan.name === "Free" ? "/download" : "/download"}
                  >
                    {plan.cta}
                  </Button>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Safety Tips Section */}
      <section className="py-16 sm:py-24 lg:py-32 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12 sm:mb-16"
          >
            <Badge variant="rose" className="mb-4">Safety First</Badge>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-4">
              Your Safety is Our <span className="text-gradient">Priority</span>
            </h2>
            <p className="text-rose-200/70 text-base sm:text-lg max-w-2xl mx-auto">
              We've built Lume with your privacy and safety at the core.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {[
              {
                icon: Shield,
                title: "Profile Verification",
                description: "Optional photo verification to ensure you're talking to real people.",
                color: "rose",
              },
              {
                icon: Lock,
                title: "End-to-End Encryption",
                description: "Your messages are encrypted and only you and your match can read them.",
                color: "pink",
              },
              {
                icon: MapPin,
                title: "Location Privacy",
                description: "Your exact location is never shared. We only show approximate distances.",
                color: "rose",
              },
              {
                icon: Eye,
                title: "Control Your Visibility",
                description: "Choose who can see your profile and when you appear online.",
                color: "pink",
              },
              {
                icon: UserCheck,
                title: "Block & Report",
                description: "Easily block or report anyone who makes you feel uncomfortable.",
                color: "rose",
              },
              {
                icon: AlertTriangle,
                title: "Safety Resources",
                description: "Access dating safety tips and resources directly in the app.",
                color: "pink",
              },
            ].map((tip, index) => {
              const Icon = tip.icon;
              return (
                <motion.div
                  key={tip.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card variant="glass" hover className="p-4 sm:p-6 h-full">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-rose-600/20 flex items-center justify-center mb-3 sm:mb-4">
                      <Icon className="w-6 h-6 sm:w-7 sm:h-7 text-rose-400" />
                    </div>
                    <h3 className="text-base sm:text-xl font-semibold mb-2">{tip.title}</h3>
                    <p className="text-sm sm:text-base text-rose-300/70">{tip.description}</p>
                  </Card>
                </motion.div>
              );
            })}
          </div>

          {/* Safety Tips Box */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-8 sm:mt-12 glass rounded-2xl p-4 sm:p-6 lg:p-8 max-w-4xl mx-auto"
          >
            <div className="flex items-start gap-3 sm:gap-4">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-rose-600/20 flex items-center justify-center flex-shrink-0">
                <AlertTriangle className="w-5 h-5 sm:w-6 sm:h-6 text-rose-400" />
              </div>
              <div>
                <h3 className="text-lg sm:text-xl font-semibold mb-2">Remember: Trust Your Instincts</h3>
                <ul className="space-y-1.5 sm:space-y-2 text-sm sm:text-base text-rose-300/80">
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-rose-400 flex-shrink-0 mt-0.5" />
                    <span>Always meet in public places for first dates</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-rose-400 flex-shrink-0 mt-0.5" />
                    <span>Tell a friend or family member about your plans</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-rose-400 flex-shrink-0 mt-0.5" />
                    <span>Never share financial information or send money</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-rose-400 flex-shrink-0 mt-0.5" />
                    <span>Report suspicious behavior immediately</span>
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-24 lg:py-32 relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass rounded-2xl sm:rounded-3xl p-6 sm:p-12 text-center relative overflow-hidden"
          >
            {/* Background decoration */}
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
              <Sparkles className="w-10 h-10 sm:w-12 sm:h-12 text-rose-400 mx-auto mb-4 sm:mb-6" />
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-3 sm:mb-4">
                Ready to Experience <span className="text-gradient">Love in 3D?</span>
              </h2>
              <p className="text-rose-200/70 text-base sm:text-lg mb-6 sm:mb-8 max-w-2xl mx-auto">
                Join thousands of users who have already discovered authentic connections
                through our revolutionary 3D dating experience.
              </p>
              <Button
                size="lg"
                className="text-base sm:text-lg px-6 sm:px-8 py-5 sm:py-6 glow-rose-subtle w-full sm:w-auto"
                href="/download"
              >
                <Download className="w-4 h-4 sm:w-5 h-5 mr-2" />
                Download Now
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 sm:py-12 border-t border-rose-900/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 mb-8 sm:mb-12">
            <div className="col-span-2 md:col-span-1">
              <div className="flex items-center gap-2 mb-3 sm:mb-4">
                <Flame className="w-5 h-5 sm:w-6 sm:h-6 text-rose-500" />
                <span className="font-display font-semibold text-lg sm:text-xl">Lume</span>
              </div>
              <p className="text-rose-300/60 text-sm mb-3 sm:mb-4">
                Experience love in three dimensions. The future of dating is here.
              </p>
            </div>

            {[
              {
                title: "Product",
                links: ["Features", "How It Works", "Pricing", "FAQ"],
              },
              {
                title: "Company",
                links: ["About", "Blog", "Careers", "Contact"],
              },
              {
                title: "Legal",
                links: ["Privacy", "Terms", "Cookies", "License"],
              },
            ].map((col) => (
              <div key={col.title}>
                <h4 className="font-semibold mb-3 sm:mb-4 text-sm">{col.title}</h4>
                <ul className="space-y-1.5">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-rose-300/60 hover:text-rose-300 text-sm transition-colors"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between pt-6 sm:pt-8 border-t border-rose-900/20 gap-3">
            <p className="text-rose-300/40 text-xs sm:text-sm">
              © 2025 Lume. Built with ❤️ for the future of dating.
            </p>
            <div className="flex items-center gap-4 sm:gap-6 text-xs sm:text-sm text-rose-300/40">
              <a href="#" className="hover:text-rose-300 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-rose-300 transition-colors">Terms of Service</a>
            </div>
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
