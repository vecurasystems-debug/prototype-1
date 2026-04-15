"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionLabelProps {
  children: React.ReactNode;
  className?: string;
}

export function SectionLabel({ children, className }: SectionLabelProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium tracking-widest uppercase",
        "border border-[rgba(217,119,6,0.25)] bg-[rgba(217,119,6,0.06)] text-amber-500",
        className
      )}
    >
      <motion.span
        className="w-1.5 h-1.5 rounded-full bg-amber-500"
        animate={{ opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      />
      {children}
    </div>
  );
}
