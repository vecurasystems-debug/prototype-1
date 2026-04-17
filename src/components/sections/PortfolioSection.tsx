"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, Clock, Calendar, Layers3, ArrowRight } from "lucide-react";
import { WorkflowInfographic } from "@/components/common/WorkflowInfographic";
import { AnimatedSection } from "@/components/common/AnimatedSection";
import { SectionLabel } from "@/components/common/SectionLabel";
import { portfolioItems } from "@/data/portfolio";
import type { PortfolioItem } from "@/data/portfolio";
import { cn } from "@/lib/utils";

function PortfolioModal({
  item,
  onClose,
}: {
  item: PortfolioItem;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      <motion.div
        key="backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      />

      <motion.div
        key="modal"
        initial={{ opacity: 0, y: 40, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 30, scale: 0.97 }}
        transition={{ duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="fixed inset-x-4 top-[3%] bottom-[3%] z-[101] max-w-4xl mx-auto rounded-2xl border border-border-subtle bg-background overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Hero image */}
        <div className="relative h-56 sm:h-72 w-full shrink-0">
          <Image
            src={item.image}
            alt={item.title}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background" />

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/60 border border-border-subtle backdrop-blur-sm flex items-center justify-center text-zinc-400 hover:text-white hover:border-white/20 transition-all"
            aria-label="Fermer"
          >
            <X size={16} />
          </button>

          {/* Category + Material badges */}
          <div className="absolute bottom-4 left-5 flex gap-2">
            <span className="px-2.5 py-1 text-xs rounded-full border border-amber-500/30 bg-amber-500/10 text-amber-400">
              {item.category}
            </span>
            <span className="px-2.5 py-1 text-xs rounded-full border border-border-subtle bg-black/40 text-zinc-200 backdrop-blur-sm">
              {item.material}
            </span>
          </div>
        </div>

        {/* Scrollable content */}
        <div className="overflow-y-auto flex-1 p-6 sm:p-8">
          {/* Header */}
          <div className="mb-6">
            <p className="text-xs text-muted-foreground uppercase tracking-widest mb-2">
              {item.client}
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground tracking-tight mb-4">
              {item.title}
            </h2>

            {/* Key metrics row */}
            <div className="flex flex-wrap items-center gap-5 py-4 border-y border-border-subtle">
              {[
                { icon: Calendar, label: "Année", value: item.year },
                { icon: Clock, label: "Délai", value: item.duration },
                { icon: Layers3, label: "Essence", value: item.material },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-center gap-2">
                  <Icon size={14} className="text-primary shrink-0" />
                  <span className="text-xs text-muted-foreground">{label} —</span>
                  <span className="text-xs text-foreground font-medium">{value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            {/* Left — description + specs */}
            <div className="lg:col-span-3 flex flex-col gap-8">
              <div>
                <h3 className="text-sm font-semibold text-foreground mb-3 uppercase tracking-wider">
                  Le projet
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.longDescription}
                </p>
              </div>

              {/* Specs table */}
              <div>
                <h3 className="text-sm font-semibold text-foreground mb-3 uppercase tracking-wider">
                  Fiche technique
                </h3>
                <div className="rounded-xl border border-border-subtle overflow-hidden">
                  {item.specs.map((spec, i) => (
                    <div
                      key={spec.label}
                      className={cn(
                        "flex items-center justify-between px-4 py-2.5 text-sm",
                        i % 2 === 0 ? "bg-muted/50" : "bg-transparent"
                      )}
                    >
                      <span className="text-muted-foreground">{spec.label}</span>
                      <span className="text-foreground font-medium text-right">
                        {spec.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right — Workflow process */}
            <div className="lg:col-span-2">
              <h3 className="text-sm font-semibold text-foreground mb-5 uppercase tracking-wider">
                Le Processus
              </h3>
              <WorkflowInfographic steps={item.process} />
            </div>
          </div>

          {/* CTA */}
          <div className="mt-8 pt-6 border-t border-border-subtle">
            <a
              href="#contact"
              onClick={onClose}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-amber-500 transition-colors glow-amber-sm"
            >
              Demander un projet similaire
              <ArrowRight size={15} />
            </a>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

function PortfolioCard({
  item,
  index,
  onClick,
}: {
  item: PortfolioItem;
  index: number;
  onClick: () => void;
}) {
  return (
    <AnimatedSection
      delay={index * 0.1}
      direction="up"
      className={`${item.colSpan} ${item.rowSpan}`}
    >
      <motion.div
        layoutId={`portfolio-card-${item.id}`}
        onClick={onClick}
        className={cn(
          "portfolio-card group relative overflow-hidden rounded-xl border border-border-subtle bg-surface cursor-pointer",
          item.tall ? "h-full min-h-[480px]" : "h-64 sm:h-72"
        )}
      >
        <div className="absolute inset-0">
          <Image
            src={item.image}
            alt={item.title}
            fill
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>

        <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent transition-opacity duration-300" />

        {/* Hover overlay — darkens image slightly for contrast */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-400 pointer-events-none" />

        {/* Hover CTA pill — appears in the top-half center, clear of the bottom text */}
        <div className="absolute inset-x-0 top-1/3 -translate-y-1/2 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none">
          <div className="px-4 py-2 rounded-full border border-amber-500/50 bg-black/70 backdrop-blur-sm text-amber-400 text-xs font-medium tracking-wide flex items-center gap-1.5 shadow-[0_0_20px_rgba(217,119,6,0.2)]">
            Voir le projet <ArrowRight size={12} />
          </div>
        </div>

        {/* Bottom content — fades and slides slightly down on hover */}
        <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 transition-all duration-300 group-hover:translate-y-1 group-hover:opacity-60">
          <div className="flex items-center gap-2 mb-3">
            <span className="px-2 py-0.5 text-xs rounded-full border border-amber-500/25 bg-amber-500/10 text-amber-400 tracking-wide">
              {item.category}
            </span>
            <span className="px-2 py-0.5 text-xs rounded-full border border-border-subtle bg-white/5 text-zinc-400 tracking-wide">
              {item.material}
            </span>
          </div>
          <h3 className="text-base sm:text-lg font-semibold text-white mb-1">{item.title}</h3>
          <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed line-clamp-2 max-w-md">
            {item.description}
          </p>
        </div>

        <div className="absolute inset-0 rounded-xl ring-0 group-hover:ring-1 ring-amber-500/20 transition-all duration-300" />
      </motion.div>
    </AnimatedSection>
  );
}

export function PortfolioSection() {
  const [activeItem, setActiveItem] = useState<PortfolioItem | null>(null);

  return (
    <>
      <section id="portfolio" className="py-24 sm:py-32 bg-background">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="mb-14">
            <AnimatedSection direction="up">
              <SectionLabel className="mb-4">Portfolio</SectionLabel>
            </AnimatedSection>
            <AnimatedSection direction="up" delay={0.1}>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground tracking-tight mt-4 mb-4">
                Chaque projet,{" "}
                <span className="text-amber-400">une signature.</span>
              </h2>
            </AnimatedSection>
            <AnimatedSection direction="up" delay={0.2}>
              <p className="text-muted-foreground text-base sm:text-lg max-w-xl leading-relaxed">
                De la conception à la livraison, chaque création est pensée
                pour sublimer votre espace et affirmer votre identité de marque.
              </p>
            </AnimatedSection>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 auto-rows-auto">
            {portfolioItems.map((item, i) => (
              <PortfolioCard
                key={item.id}
                item={item}
                index={i}
                onClick={() => setActiveItem(item)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Modal */}
      {activeItem && (
        <PortfolioModal item={activeItem} onClose={() => setActiveItem(null)} />
      )}
    </>
  );
}
