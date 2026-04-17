"use client";

import { useRef } from "react";
import { useInView, motion } from "framer-motion";
import { Pencil, Trees, Hammer, Sparkles } from "lucide-react";
import type { ProcessStep } from "@/data/portfolio";

const stepIcons = [Pencil, Trees, Hammer, Sparkles];

interface WorkflowInfographicProps {
  steps: ProcessStep[];
}

export function WorkflowInfographic({ steps }: WorkflowInfographicProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <div ref={ref} className="relative">
      <div className="flex flex-col gap-0">
        {steps.map((step, index) => {
          const Icon = stepIcons[index] ?? Sparkles;
          const isLast = index === steps.length - 1;
          const delay = index * 0.18;

          return (
            <div key={step.step} className="relative flex gap-5">
              {/* Left column: icon + connecting line */}
              <div className="flex flex-col items-center">
                {/* Step icon bubble */}
                <motion.div
                  initial={{ scale: 0, opacity: 0 }}
                  animate={isInView ? { scale: 1, opacity: 1 } : {}}
                  transition={{ duration: 0.4, delay, ease: "backOut" }}
                  className="relative w-10 h-10 rounded-full border border-primary/30 bg-primary/8 flex items-center justify-center shrink-0 z-10"
                >
                  <Icon size={16} className="text-primary" />
                  {/* Pulse ring */}
                  <motion.div
                    className="absolute inset-0 rounded-full border border-primary/20"
                    animate={isInView ? { scale: [1, 1.5, 1], opacity: [0.6, 0, 0.6] } : {}}
                    transition={{ duration: 2, delay: delay + 0.5, repeat: Infinity }}
                  />
                </motion.div>

                {/* Animated connecting line */}
                {!isLast && (
                  <div className="relative w-px flex-1 my-1 bg-white/5 overflow-hidden min-h-[40px]">
                    <motion.div
                      initial={{ scaleY: 0, originY: 0 }}
                      animate={isInView ? { scaleY: 1 } : {}}
                      transition={{ duration: 0.5, delay: delay + 0.35, ease: "easeOut" }}
                      className="absolute inset-0 bg-gradient-to-b from-amber-500/60 to-amber-500/10"
                    />
                  </div>
                )}
              </div>

              {/* Right column: content */}
              <motion.div
                initial={{ opacity: 0, x: 16 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: delay + 0.1 }}
                className={`flex flex-col pb-6 ${isLast ? "pb-0" : ""}`}
              >
                <div className="flex items-center gap-3 mb-1.5 pt-2">
                  <span className="text-xs text-zinc-600 uppercase tracking-widest">
                    Étape {step.step}
                  </span>
                  <span className="h-px flex-1 bg-white/4" />
                  <span className="text-xs text-primary/60 font-medium shrink-0">
                    {step.duration}
                  </span>
                </div>
                <h4 className="text-sm font-semibold text-foreground mb-1.5">{step.title}</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
              </motion.div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
