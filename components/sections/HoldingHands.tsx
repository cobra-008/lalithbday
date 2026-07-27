"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { ASSETS } from "@/lib/constants";

// ============================================================
// HoldingHands — two hands approach each other from corners
//
// The section is 300 vh tall with a sticky 100 vh stage.
// Both hands start off-screen and converge to the exact center
// of the viewport, meeting in a clasping position.
// scrollYProgress 0→1 maps across the full sticky window.
//
// Mobile: smaller hand images, tighter offsets
// Laptop: larger hands, wider sweep
// ============================================================

export default function HoldingHands() {
  const sectionRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  // ── Upper hand: top-left corner → center ──
  // End position: x=0, y=0 means exactly at center (the anchor is at 50%/50%)
  const upperX   = useTransform(scrollYProgress, [0.05, 0.65], ["-90vw", "0vw"]);
  const upperY   = useTransform(scrollYProgress, [0.05, 0.65], ["-70vh", "0vh"]);
  const upperOp  = useTransform(scrollYProgress, [0.03, 0.15], [0, 1]);
  const upperRot = useTransform(scrollYProgress, [0.05, 0.65], [-35, -2]);

  // ── Lower hand: bottom-right corner → center ──
  const lowerX   = useTransform(scrollYProgress, [0.05, 0.65], ["90vw",  "0vw"]);
  const lowerY   = useTransform(scrollYProgress, [0.05, 0.65], ["70vh",  "0vh"]);
  const lowerOp  = useTransform(scrollYProgress, [0.03, 0.15], [0, 1]);
  const lowerRot = useTransform(scrollYProgress, [0.05, 0.65], [35, 2]);

  // ── Warm glow when hands converge ──
  const glowOp   = useTransform(scrollYProgress, [0.50, 0.72], [0, 0.9]);

  // ── Quote fades in after hands meet ──
  const quoteOp  = useTransform(scrollYProgress, [0.68, 0.82, 1.0], [0, 1, 1]);
  const quoteY   = useTransform(scrollYProgress, [0.68, 0.82], [28, 0]);

  return (
    <section
      ref={sectionRef}
      style={{ height: "300vh", position: "relative" }}
    >
      {/* ── Deep background so nothing is invisible ── */}
      <div
        style={{
          position: "sticky",
          top: 0,
          height: "100vh",
          width: "100%",
          zIndex: 20,
          overflow: "hidden",
        }}
      >
        {/* Solid backdrop so content is always visible over OceanCanvas */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "radial-gradient(ellipse at 50% 60%, #0d1f3c 0%, #020818 70%)",
          }}
        />

        {/* ── Canvas stage: all positioned from viewport center ── */}
        <div style={{ position: "absolute", inset: 0 }}>

          {/* UPPER HAND — enters from top-left, arrives at dead center */}
          <div
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
            }}
          >
            <motion.div style={{ x: upperX, y: upperY, rotate: upperRot, opacity: upperOp }}>
              <div style={{ transform: "translate(-50%, -50%)" }}>
                <Image
                  src={ASSETS.upperHand}
                  alt="Upper hand"
                  width={205}
                  height={260}
                  style={{
                    width: "clamp(110px, 30vw, 205px)",
                    height: "auto",
                    filter:
                      "drop-shadow(0 8px 28px rgba(0,0,0,0.6)) drop-shadow(0 0 16px rgba(180,220,255,0.18))",
                    userSelect: "none",
                    pointerEvents: "none",
                  }}
                  priority
                />
              </div>
            </motion.div>
          </div>

          {/* LOWER HAND — enters from bottom-right, arrives at dead center */}
          <div
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
            }}
          >
            <motion.div style={{ x: lowerX, y: lowerY, rotate: lowerRot, opacity: lowerOp }}>
              <div style={{ transform: "translate(-50%, -50%)" }}>
                <Image
                  src={ASSETS.lowerHand}
                  alt="Lower hand"
                  width={205}
                  height={260}
                  style={{
                    width: "clamp(110px, 30vw, 205px)",
                    height: "auto",
                    filter:
                      "drop-shadow(0 -8px 28px rgba(0,0,0,0.6)) drop-shadow(0 0 16px rgba(180,220,255,0.18))",
                    userSelect: "none",
                    pointerEvents: "none",
                  }}
                  priority
                />
              </div>
            </motion.div>
          </div>

          {/* CENTER GLOW — warmth when hands are close */}
          <motion.div
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              opacity: glowOp,
              pointerEvents: "none",
            }}
          >
            <div
              style={{
                width: "clamp(160px, 40vw, 280px)",
                height: "clamp(160px, 40vw, 280px)",
                borderRadius: "50%",
                background:
                  "radial-gradient(circle, rgba(255,235,195,0.42), rgba(255,195,130,0.14) 55%, transparent 75%)",
                filter: "blur(24px)",
                boxShadow:
                  "0 0 80px rgba(255,215,150,0.32), 0 0 160px rgba(255,170,80,0.16)",
              }}
            />
          </motion.div>
        </div>

        {/* QUOTE — slides up after hands meet */}
        <motion.div
          style={{
            position: "absolute",
            bottom: "clamp(24px, 5vh, 56px)",
            left: 0,
            right: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "12px",
            padding: "0 16px",
            opacity: quoteOp,
            y: quoteY,
            zIndex: 10,
          }}
        >
          <div
            style={{
              background:
                "linear-gradient(135deg, rgba(255,255,255,0.08), rgba(255,255,255,0.03))",
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
              border: "1px solid rgba(255,255,255,0.12)",
              borderRadius: "20px",
              padding: "clamp(14px, 2.5vw, 22px) clamp(18px, 3.5vw, 28px)",
              maxWidth: "min(400px, 88vw)",
              textAlign: "center",
              boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
            }}
          >
            <p
              style={{
                fontFamily: "var(--font-cormorant)",
                fontSize: "clamp(15px, 3.8vw, 24px)",
                color: "rgba(225,240,255,0.92)",
                fontStyle: "italic",
                fontWeight: 300,
                lineHeight: 1.55,
                textShadow: "0 0 22px rgba(100,200,255,0.3)",
                margin: 0,
              }}
            >
              &quot;i would soon hold your hands
              <br />
              <span style={{ color: "rgba(249,168,212,0.9)" }}>like how i used to&quot;</span>
            </p>
          </div>

          {/* Hearts */}
          <div style={{ display: "flex", justifyContent: "center", gap: "12px" }}>
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                animate={{ scale: [1, 1.3, 1], opacity: [0.4, 1, 0.4] }}
                transition={{ duration: 1.5 + i * 0.3, repeat: Infinity, delay: i * 0.3 }}
              >
                <svg
                  width={i === 1 ? 20 : 16}
                  height={i === 1 ? 20 : 16}
                  viewBox="0 0 24 24"
                  fill="white"
                  style={{ opacity: i === 1 ? 0.9 : 0.6 }}
                >
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
