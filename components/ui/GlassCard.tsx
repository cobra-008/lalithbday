"use client";
import React from "react";

// ============================================================
// Liquid glass card — premium glassmorphism container
// ============================================================

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  padding?: string;
  maxWidth?: string;
}

export default function GlassCard({
  children,
  className = "",
  padding = "p-8",
  maxWidth = "max-w-md",
}: GlassCardProps) {
  return (
    <div
      className={`relative ${maxWidth} w-full mx-auto ${padding} rounded-3xl ${className}`}
      style={{
        background:
          "linear-gradient(135deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.04) 50%, rgba(180,210,255,0.06) 100%)",
        backdropFilter: "blur(28px) saturate(180%)",
        WebkitBackdropFilter: "blur(28px) saturate(180%)",
        border: "1px solid rgba(255,255,255,0.14)",
        boxShadow:
          "0 8px 48px rgba(0,0,0,0.5), 0 2px 0 rgba(255,255,255,0.1) inset, 0 -1px 0 rgba(0,0,0,0.2) inset",
      }}
    >
      {/* Top shine highlight */}
      <div
        className="absolute top-0 left-4 right-4 h-px rounded-full"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)",
        }}
      />
      {/* Corner glow */}
      <div
        className="absolute top-0 left-0 w-32 h-32 rounded-tl-3xl pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 0% 0%, rgba(120,180,255,0.1), transparent 70%)",
        }}
      />
      {children}
    </div>
  );
}
