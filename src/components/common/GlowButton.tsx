"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface GlowButtonProps {
  variant?: "primary" | "ghost";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  className?: string;
}

export function GlowButton({
  variant = "primary",
  size = "md",
  children,
  className,
  href,
  onClick,
  type = "button",
  disabled,
}: GlowButtonProps) {
  const sizeClasses = {
    sm: "px-5 py-2 text-sm",
    md: "px-7 py-3 text-sm",
    lg: "px-10 py-4 text-base",
  };

  const variantClasses = {
    primary: cn(
      "bg-amber-600 text-black font-semibold",
      "border border-amber-500/50",
      "hover:bg-amber-500 hover:border-amber-400"
    ),
    ghost: cn(
      "bg-transparent text-zinc-300 font-medium",
      "border border-border-subtle",
      "hover:border-amber-500/40 hover:text-amber-400 hover:bg-amber-500/5"
    ),
  };

  const baseClasses = cn(
    "relative inline-flex items-center justify-center gap-2 rounded-lg",
    "font-sans tracking-tight cursor-pointer",
    "transition-all duration-300 ease-out",
    sizeClasses[size],
    variantClasses[variant],
    className
  );

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="relative inline-flex"
    >
      {/* Amber glow behind primary button */}
      {variant === "primary" && (
        <span
          className="absolute inset-0 rounded-lg blur-xl bg-amber-600/25 pointer-events-none"
          aria-hidden="true"
        />
      )}
      {href ? (
        <a href={href} className={baseClasses}>
          {children}
        </a>
      ) : (
        <button
          type={type}
          onClick={onClick}
          disabled={disabled}
          className={baseClasses}
        >
          {children}
        </button>
      )}
    </motion.div>
  );
}
