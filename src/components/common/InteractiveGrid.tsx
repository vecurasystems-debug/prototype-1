"use client";

import { useEffect, useState, useRef } from "react";

export function InteractiveGrid() {
  const [mouse, setMouse] = useState({ x: -1000, y: -1000 });
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        setMouse({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
        });
      }
    };

    const handleMouseLeave = () => {
      setMouse({ x: -1000, y: -1000 });
    };

    // Attach listener to the parent hero section (or document body if hero takes full width)
    const container = containerRef.current?.parentElement;
    if (container) {
      container.addEventListener("mousemove", handleMouseMove);
      container.addEventListener("mouseleave", handleMouseLeave);
      return () => {
        container.removeEventListener("mousemove", handleMouseMove);
        container.removeEventListener("mouseleave", handleMouseLeave);
      };
    }
  }, []);

  return (
    <div 
      ref={containerRef} 
      className="absolute inset-0 pointer-events-none overflow-hidden"
    >
      <div
        className="absolute inset-0 transition-opacity duration-300"
        style={{
          backgroundImage: `linear-gradient(to right, rgba(217, 119, 6, 0.4) 1px, transparent 1px), linear-gradient(to bottom, rgba(217, 119, 6, 0.4) 1px, transparent 1px)`,
          backgroundSize: "64px 64px",
          WebkitMaskImage: `radial-gradient(350px circle at ${mouse.x}px ${mouse.y}px, black 0%, transparent 100%)`,
          maskImage: `radial-gradient(350px circle at ${mouse.x}px ${mouse.y}px, black 0%, transparent 100%)`,
        }}
      />
    </div>
  );
}
