"use client";
import { motion } from "framer-motion";
import { glowPulse } from "@/lib/animations";

// ============================================================
// Crescent moon SVG with animated glow
// ============================================================

interface CrescentMoonProps {
  size?: number;
  className?: string;
}

export default function CrescentMoon({ size = 80, className = "" }: CrescentMoonProps) {
  return (
    <motion.div
      className={`relative flex items-center justify-center ${className}`}
      variants={glowPulse}
      initial="initial"
      animate="animate"
    >
      {/* Outer glow rings */}
      <div
        className="absolute rounded-full"
        style={{
          width: size * 1.8,
          height: size * 1.8,
          background:
            "radial-gradient(circle, rgba(200,220,255,0.12) 0%, rgba(150,180,255,0.06) 50%, transparent 70%)",
        }}
      />
      <div
        className="absolute rounded-full"
        style={{
          width: size * 1.3,
          height: size * 1.3,
          background:
            "radial-gradient(circle, rgba(220,235,255,0.18) 0%, transparent 70%)",
        }}
      />

      {/* Moon SVG */}
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        style={{ filter: `drop-shadow(0 0 ${size * 0.25}px rgba(200,220,255,0.9)) drop-shadow(0 0 ${size * 0.5}px rgba(160,200,255,0.5))` }}
      >
        {/* Main crescent */}
        <path
          d="M 62 18 
             A 38 38 0 1 0 62 82 
             A 28 28 0 1 1 62 18 Z"
          fill="url(#moonGrad)"
        />
        {/* Highlight shimmer */}
        <path
          d="M 58 22 A 34 34 0 0 0 40 55"
          stroke="rgba(255,255,255,0.5)"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
        />
        <defs>
          <radialGradient id="moonGrad" cx="40%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#FAFCFF" />
            <stop offset="40%" stopColor="#E2ECFF" />
            <stop offset="100%" stopColor="#B8CCEE" />
          </radialGradient>
        </defs>
      </svg>
    </motion.div>
  );
}
