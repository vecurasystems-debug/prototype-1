"use client";

import { motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import { GlowButton } from "@/components/common/GlowButton";
import { InteractiveGrid } from "@/components/common/InteractiveGrid";
import dynamic from "next/dynamic";

// Dynamic import to skip SSR for Three.js / WebGL
const WoodScene = dynamic(
  () => import("@/components/3d/WoodScene").then((m) => m.WoodScene),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-full flex items-center justify-center">
        <div className="w-8 h-8 rounded-full border-2 border-amber-500/20 border-t-amber-500 animate-spin" />
      </div>
    ),
  }
);

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-[#050505]"
    >
      {/* Base Grid */}
      <div className="absolute inset-0 bg-grid opacity-50 pointer-events-none" />
      {/* Interactive Grid Hover Effect */}
      <InteractiveGrid />

      {/* Radial gradient overlay — amber glow, shifted right to meet the 3D object */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 70% at 70% 50%, rgba(217,119,6,0.07) 0%, transparent 70%)",
        }}
      />

      {/* Top gradient fade */}
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#050505] to-transparent pointer-events-none" />
      {/* Bottom gradient fade */}
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#050505] to-transparent pointer-events-none" />

      {/* ── Two-column layout ── */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-12 pt-20 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-4 items-center min-h-[calc(100vh-6rem)]">

          {/* ── LEFT : Text content ── */}
          <div className="flex flex-col justify-center lg:pr-8">

            {/* Eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-amber-500/20 bg-amber-500/5 text-amber-400 text-xs tracking-widest uppercase mb-8 self-start"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
              Ébénisterie Artisanale — B2B
            </motion.div>

            {/* H1 — large, left-aligned */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold tracking-tight leading-none mb-6 text-left"
            >
              <span className="block text-white">Le bois</span>
              <span
                className="block"
                style={{
                  background:
                    "linear-gradient(135deg, #fafafa 0%, #d97706 50%, #f59e0b 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                à l&apos;état d&apos;art.
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="text-base sm:text-lg text-zinc-400 max-w-md leading-relaxed mb-10 text-left"
            >
              Des créations en bois faites main, pensées pour les entreprises qui
              refusent l&apos;ordinaire. Aménagement, cadeaux d&apos;affaires,
              signalétique — chaque pièce raconte une histoire.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.55 }}
              className="flex flex-col sm:flex-row items-start gap-4"
            >
              <GlowButton variant="primary" size="lg" href="#portfolio">
                Découvrir nos réalisations
                <ArrowRight size={16} />
              </GlowButton>
              <GlowButton variant="ghost" size="lg" href="#contact">
                Nous contacter
              </GlowButton>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="mt-14 flex items-center gap-8 border-t border-white/5 pt-8"
            >
              {[
                { value: "12+", label: "Années d'expérience" },
                { value: "200+", label: "Projets B2B" },
                { value: "100%", label: "Fait main" },
              ].map((stat, i) => (
                <div key={stat.label} className="flex flex-col items-start">
                  <div className="text-2xl font-bold text-amber-400">{stat.value}</div>
                  <div className="text-xs text-zinc-600 mt-0.5 leading-tight">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* ── RIGHT : 3D Scene ── */}
          <div className="relative h-[400px] sm:h-[500px] lg:h-full lg:min-h-[560px] flex items-center">
            {/* Subtle vignette frame around the 3D canvas */}
            <div
              className="absolute inset-0 pointer-events-none z-10 rounded-2xl"
              style={{
                background:
                  "radial-gradient(ellipse 90% 90% at 50% 50%, transparent 50%, rgba(5,5,5,0.7) 100%)",
              }}
            />
            <WoodScene />
          </div>

        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 z-10"
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="text-zinc-600"
        >
          <ChevronDown size={20} />
        </motion.div>
      </motion.div>
    </section>
  );
}
