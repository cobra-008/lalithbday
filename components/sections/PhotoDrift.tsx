"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { ASSETS } from "@/lib/constants";

// ============================================================
// PhotoDrift — 3 rows of 2 photos with stepped convergence:
//   Row 0 (top):    photos rest furthest from center (wide V)
//   Row 1 (middle): photos a bit closer, text in between
//   Row 2 (bottom): photos closest (nearly touching)
//
// The stepped effect is achieved by different center-spacer
// widths per row. All photos animate to x=0 (natural position).
// Mobile-safe: all sizing uses clamp() / vw units.
// ============================================================

// Row configuration
// centerWidth: CSS value for the center spacer / text block width
// This controls the visual gap between photos in each row.
const ROW_CONFIG = [
  {
    // Top row — widest gap (photos furthest apart)
    centerWidth: "clamp(130px, 38vw, 200px)",
    hasText: false,
    delayLeft: 0,
    delayRight: 0.08,
  },
  {
    // Middle row — medium gap with text
    centerWidth: "clamp(85px, 24vw, 130px)",
    hasText: true,
    delayLeft: 0.15,
    delayRight: 0.22,
  },
  {
    // Bottom row — narrowest gap (photos closest)
    centerWidth: "clamp(8px, 3vw, 18px)",
    hasText: false,
    delayLeft: 0.30,
    delayRight: 0.37,
  },
];

// Photo start offset: all photos fly in from this far off-screen
const START_X = "82vw";

interface PhotoCardProps {
  src: string;
  index: number;
  side: "left" | "right";
  delay: number;
}

function PhotoCard({ src, index, side, delay }: PhotoCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-5% 0px" });

  const rotations = [-5, 3, -3, 5, -4, 2];
  const rotation = rotations[index] ?? 0;
  const origX = side === "left" ? `-${START_X}` : START_X;

  return (
    <div ref={ref} style={{ flexShrink: 0 }}>
      <motion.div
        initial={{ x: origX, opacity: 0, rotate: rotation }}
        animate={inView ? { x: 0, opacity: 1, rotate: rotation * 0.35 } : {}}
        transition={{
          duration: 1.5,
          ease: [0.22, 1, 0.36, 1],
          delay,
        }}
        style={{ willChange: "transform" }}
      >
        <div
          style={{
            position: "relative",
            width: "clamp(95px, 26vw, 148px)",
            height: "clamp(120px, 33vw, 188px)",
            borderRadius: "16px",
            overflow: "hidden",
            boxShadow: "0 12px 40px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.1)",
          }}
        >
          {/* Fallback background */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "linear-gradient(135deg, rgba(30,60,120,0.85), rgba(60,20,100,0.85))",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5">
              <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>
              <circle cx="12" cy="13" r="4"/>
            </svg>
          </div>
          <Image
            src={src}
            alt={`Memory ${index + 1}`}
            fill
            className="object-cover"
            sizes="(max-width: 480px) 26vw, (max-width: 768px) 26vw, 148px"
            onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
          />
          {/* Glass sheen */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "linear-gradient(135deg, rgba(255,255,255,0.10) 0%, transparent 40%, rgba(0,0,0,0.08) 100%)",
              pointerEvents: "none",
            }}
          />
        </div>
      </motion.div>
    </div>
  );
}

export default function PhotoDrift() {
  const photos = ASSETS.photos; // [0,1,2,3,4,5]

  // Row assignments: left photos are 0,1,2 — right photos are 3,4,5
  const rows = [
    { left: photos[0], right: photos[3], leftIdx: 0, rightIdx: 3 },
    { left: photos[1], right: photos[4], leftIdx: 1, rightIdx: 4 },
    { left: photos[2], right: photos[5], leftIdx: 2, rightIdx: 5 },
  ];

  const textRef = useRef<HTMLDivElement>(null);
  const textInView = useInView(textRef, { once: true, margin: "-10% 0px" });

  return (
    <section
      style={{
        minHeight: "100svh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "clamp(48px, 8vw, 96px) clamp(12px, 4vw, 24px)",
        position: "relative",
        zIndex: 20,
        overflowX: "clip",
        boxSizing: "border-box",
        width: "100%",
      }}
    >
      {/* Photo grid — all rows centered, center spacer width varies per row */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "clamp(14px, 3.5vw, 28px)",
          width: "100%",
        }}
      >
        {rows.map((row, rowIdx) => {
          const cfg = ROW_CONFIG[rowIdx];
          return (
            <div
              key={rowIdx}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "100%",
                maxWidth: "100vw",
              }}
            >
              {/* Left photo */}
              <PhotoCard
                src={row.left}
                index={row.leftIdx}
                side="left"
                delay={cfg.delayLeft}
              />

              {/* Center: text block for row 1, invisible spacer for others */}
              {cfg.hasText ? (
                <motion.div
                  ref={textRef}
                  initial={{ opacity: 0, scale: 0.80 }}
                  animate={textInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.25 }}
                  style={{
                    width: cfg.centerWidth,
                    flexShrink: 0,
                    textAlign: "center",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: "5px",
                    padding: "0 4px",
                  }}
                >
                  <p
                    style={{
                      fontFamily: "var(--font-cormorant)",
                      fontSize: "clamp(12px, 3.8vw, 22px)",
                      color: "rgba(225,240,255,0.96)",
                      fontStyle: "italic",
                      fontWeight: 300,
                      lineHeight: 1.25,
                      textShadow: "0 0 28px rgba(100,200,255,0.55)",
                      margin: 0,
                    }}
                  >
                    பிறந்ததற்கு நன்றி
                  </p>
                  <p
                    style={{
                      color: "rgba(100,220,255,0.60)",
                      fontSize: "clamp(7px, 2vw, 10px)",
                      fontFamily: "var(--font-inter)",
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                      margin: 0,
                    }}
                  >
                    pirandhadharku nanrii
                  </p>
                  <p
                    style={{
                      color: "rgba(180,220,255,0.35)",
                      fontSize: "clamp(6px, 1.7vw, 9px)",
                      fontFamily: "var(--font-inter)",
                      fontStyle: "italic",
                      margin: 0,
                    }}
                  >
                    thank you for being born
                  </p>
                  <motion.div
                    animate={{ scale: [1, 1.25, 1], opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    style={{ marginTop: 3 }}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="white" style={{ opacity: 0.7 }}>
                      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                    </svg>
                  </motion.div>
                </motion.div>
              ) : (
                /* Invisible spacer — width matches center config for this row */
                <div
                  style={{
                    width: cfg.centerWidth,
                    flexShrink: 0,
                  }}
                />
              )}

              {/* Right photo */}
              <PhotoCard
                src={row.right}
                index={row.rightIdx}
                side="right"
                delay={cfg.delayRight}
              />
            </div>
          );
        })}
      </div>
    </section>
  );
}
