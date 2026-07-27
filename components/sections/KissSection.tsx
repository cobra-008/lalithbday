"use client";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import ProgressBar from "@/components/ui/ProgressBar";
import { ASSETS } from "@/lib/constants";
import { fadeInScale, scaleIn } from "@/lib/animations";

// ============================================================
// KissSection — tap 5 times → angry face → Yes/No → video
//
// AUDIO FIX: Only a single <video> element exists at any time.
// The celebration phase renders the video with a ref, and we
// manually call .play() after mount to avoid double-audio.
// ============================================================

type KissPhase = "kiss" | "angry" | "celebration";

export default function KissSection() {
  const [phase, setPhase] = useState<KissPhase>("kiss");
  const [count, setCount] = useState(0);
  const [ripples, setRipples] = useState<{ id: number; x: number; y: number }[]>([]);
  const celebrationVideoRef = useRef<HTMLVideoElement>(null);
  const rippleIdRef = useRef(0);

  const MAX = 5;

  // When celebration phase mounts, play the video immediately
  useEffect(() => {
    if (phase === "celebration" && celebrationVideoRef.current) {
      const video = celebrationVideoRef.current;
      // Minimal delay — just enough for DOM to mount
      const timer = setTimeout(() => {
        video.play().catch(() => {
          // Autoplay with sound may be blocked on mobile;
          // user can tap controls to start
        });
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [phase]);

  const handleKissTap = (e: React.MouseEvent | React.TouchEvent) => {
    e.preventDefault();
    if (count >= MAX) return;

    // Ripple effect
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const clientX = "touches" in e ? e.touches[0]?.clientX ?? rect.left + rect.width / 2 : (e as React.MouseEvent).clientX;
    const clientY = "touches" in e ? e.touches[0]?.clientY ?? rect.top + rect.height / 2 : (e as React.MouseEvent).clientY;
    const id = ++rippleIdRef.current;
    setRipples((r) => [...r, { id, x: clientX - rect.left, y: clientY - rect.top }]);
    setTimeout(() => setRipples((r) => r.filter((rip) => rip.id !== id)), 800);

    const newCount = count + 1;
    setCount(newCount);
    if (newCount >= MAX) {
      setTimeout(() => setPhase("angry"), 600);
    }
  };

  const handleNo = () => {
    setCount(0);
    setPhase("kiss");
  };

  const handleYes = () => {
    setPhase("celebration");
  };

  return (
    <section className="min-h-screen flex items-center justify-center relative z-20 px-4 py-20">
      {/* NO hidden preloaded video — single video element only in celebration phase */}

      <AnimatePresence mode="wait">

        {/* ── Kiss Phase ── */}
        {phase === "kiss" && (
          <motion.div
            key="kiss"
            variants={fadeInScale}
            initial="hidden"
            animate="visible"
            exit={{ opacity: 0, scale: 0.85, transition: { duration: 0.4 } }}
            className="flex flex-col items-center gap-8 w-full max-w-sm"
          >
            {/* Instruction text */}
            <div className="text-center space-y-2">
              <p className="font-cormorant text-3xl md:text-4xl text-blue-100 font-light">
                kiss here
                <span
                  className="ml-2 font-semibold"
                  style={{
                    background: "linear-gradient(135deg, #f9a8d4, #c084fc)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  5 times
                </span>
              </p>
              <p className="text-blue-300/50 text-sm font-inter tracking-wide">
                tap on the circle below
              </p>
            </div>

            {/* Kiss circle */}
            <motion.button
              onMouseDown={handleKissTap}
              onTouchStart={handleKissTap}
              className="relative w-40 h-40 md:w-48 md:h-48 rounded-full flex items-center justify-center cursor-pointer select-none"
              style={{
                background:
                  "radial-gradient(circle at 40% 35%, rgba(255,150,200,0.3), rgba(200,80,180,0.15) 50%, rgba(100,30,120,0.1))",
                border: "2px solid rgba(255,150,200,0.4)",
                boxShadow:
                  "0 0 40px rgba(255,100,180,0.3), 0 0 80px rgba(200,80,160,0.15), inset 0 1px 0 rgba(255,255,255,0.2)",
              }}
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.93 }}
            >
              {/* Ripples */}
              {ripples.map((r) => (
                <motion.div
                  key={r.id}
                  className="absolute rounded-full pointer-events-none"
                  style={{ left: r.x - 20, top: r.y - 20, width: 40, height: 40 }}
                  initial={{ scale: 0.5, opacity: 0.8 }}
                  animate={{ scale: 4, opacity: 0 }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                >
                  <div className="w-full h-full rounded-full bg-pink-300/40" />
                </motion.div>
              ))}

              {/* Lips SVG icon */}
              <motion.div
                className="select-none z-10 flex items-center justify-center"
                animate={{ scale: count > 0 ? [1, 1.4, 1] : 1 }}
                transition={{ duration: 0.3 }}
                key={count}
              >
                <svg width="68" height="68" viewBox="0 0 100 60" fill="none">
                  {/* Upper lip */}
                  <path d="M10 30 Q25 10 50 20 Q75 10 90 30 Q75 25 50 28 Q25 25 10 30Z" fill="rgba(244,114,182,0.9)"/>
                  {/* Lower lip */}
                  <path d="M10 30 Q25 55 50 58 Q75 55 90 30 Q75 38 50 36 Q25 38 10 30Z" fill="rgba(249,168,212,0.85)"/>
                  {/* Cupid's bow highlight */}
                  <path d="M35 20 Q42 14 50 20 Q58 14 65 20 Q57 22 50 20 Q43 22 35 20Z" fill="rgba(255,200,220,0.5)"/>
                  {/* Shine */}
                  <ellipse cx="38" cy="40" rx="8" ry="4" fill="rgba(255,255,255,0.18)" transform="rotate(-10 38 40)"/>
                </svg>
              </motion.div>
            </motion.button>


            {/* Progress bar */}
            <div className="w-full px-4">
              <ProgressBar value={count} max={MAX} />
            </div>

            {/* Count feedback */}
            <AnimatePresence>
              {count > 0 && count < MAX && (
                <motion.p
                  key={count}
                  className="font-inter text-pink-300/70 text-sm"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                >
                  {MAX - count} more to go...
                </motion.p>
              )}
            </AnimatePresence>
          </motion.div>
        )}

        {/* ── Angry Phase ── */}
        {phase === "angry" && (
          <motion.div
            key="angry"
            variants={fadeInScale}
            initial="hidden"
            animate="visible"
            exit={{ opacity: 0, scale: 0.85, transition: { duration: 0.4 } }}
            className="flex flex-col items-center gap-8 w-full max-w-sm"
          >
            <div
              className="relative rounded-3xl p-8 w-full flex flex-col items-center gap-6"
              style={{
                background:
                  "linear-gradient(135deg, rgba(255,255,255,0.07), rgba(255,255,255,0.03))",
                backdropFilter: "blur(24px)",
                border: "1px solid rgba(255,255,255,0.12)",
                boxShadow: "0 8px 40px rgba(0,0,0,0.5)",
              }}
            >
              {/* Angry face image */}
              <div
                className="relative w-44 h-44 md:w-52 md:h-52 rounded-full overflow-hidden"
                style={{
                  boxShadow:
                    "0 0 0 2px rgba(255,150,100,0.4), 0 12px 40px rgba(0,0,0,0.5)",
                }}
              >
                {/* Fallback gradient behind image */}
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "radial-gradient(circle, rgba(255,180,100,0.15), rgba(200,60,60,0.1))",
                  }}
                />
                <Image
                  src={ASSETS.angryFace}
                  alt="Angry face"
                  fill
                  className="object-cover"
                  sizes="208px"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = "none";
                  }}
                />
              </div>

              {/* Question */}
              <motion.p
                className="font-cormorant text-2xl md:text-3xl text-red-200 font-light italic text-center"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                &quot;did you really kiss me??&quot;
              </motion.p>

              {/* Yes / No buttons */}
              <motion.div
                className="flex gap-4 w-full"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
              >
                <motion.button
                  onClick={handleNo}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  className="flex-1 py-3 rounded-2xl font-inter font-medium text-sm tracking-widest uppercase text-white"
                  style={{
                    background: "rgba(255,80,80,0.2)",
                    border: "1px solid rgba(255,100,100,0.3)",
                    boxShadow: "0 4px 16px rgba(200,50,50,0.2)",
                  }}
                >
                  No
                </motion.button>
                <motion.button
                  onClick={handleYes}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  className="flex-1 py-3 rounded-2xl font-inter font-medium text-sm tracking-widest uppercase text-white"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(0,150,255,0.5), rgba(100,60,200,0.5))",
                    border: "1px solid rgba(100,180,255,0.35)",
                    boxShadow: "0 4px 20px rgba(0,120,255,0.25)",
                  }}
                >
                  Yes
                </motion.button>
              </motion.div>
            </div>
          </motion.div>
        )}

        {/* ── Celebration Video Phase ── */}
        {phase === "celebration" && (
          <motion.div
            key="celebration"
            variants={scaleIn}
            initial="hidden"
            animate="visible"
            className="flex flex-col items-center gap-6 w-full max-w-lg"
          >
            {/* Celebration ring */}
            <motion.div
              className="relative rounded-3xl overflow-hidden"
              style={{
                boxShadow:
                  "0 0 0 2px rgba(255,200,100,0.5), 0 0 60px rgba(255,200,80,0.4), 0 0 120px rgba(255,150,50,0.2)",
              }}
            >
              {/* Floating sparkle SVGs instead of emojis */}
              {Array.from({ length: 8 }, (_, i) => ({ i })).map(({ i }) => (
                <motion.div
                  key={i}
                  className="absolute pointer-events-none z-10"
                  style={{
                    top: `${10 + (i % 3) * 30}%`,
                    left: i % 2 === 0 ? `-${10 + (i % 3) * 8}%` : `${95 + (i % 3) * 8}%`,
                  }}
                  animate={{
                    y: [-10, -30, -50, -75],
                    opacity: [1, 0.8, 0.4, 0],
                    rotate: [0, i % 2 === 0 ? 30 : -30],
                    scale: [1, 1.2, 0.8, 0.4],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: i * 0.25,
                    ease: "easeOut",
                  }}
                >
                  {i % 2 === 0 ? (
                    /* Star sparkle */
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                      <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z" fill="rgba(255,220,100,0.85)"/>
                    </svg>
                  ) : (
                    /* White heart */
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="white" style={{ opacity: 0.8 }}>
                      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                    </svg>
                  )}
                </motion.div>
              ))}

              {/* Single video element — the ONLY one in the entire component */}
              <video
                ref={celebrationVideoRef}
                src={ASSETS.celebrationVideo}
                className="w-full max-w-sm md:max-w-md rounded-3xl"
                autoPlay
                loop
                playsInline
                controls
                preload="auto"
                onError={(e) => {
                  // If video fails, show placeholder
                  const parent = (e.target as HTMLVideoElement).parentElement;
                  if (parent) {
                    const placeholder = document.createElement("div");
                    placeholder.className = "w-full h-64 flex flex-col items-center justify-center gap-4 bg-gradient-to-br from-indigo-900/50 to-purple-900/50 rounded-3xl";
                    placeholder.innerHTML = `<div class="text-6xl">💙</div><p class="text-blue-200 font-cormorant text-xl italic">celebrating you ✨</p>`;
                    parent.replaceChild(placeholder, e.target as HTMLVideoElement);
                  }
                }}
              />
            </motion.div>

            {/* Final message */}
            <motion.p
              className="font-cormorant text-2xl md:text-3xl text-blue-100/90 italic text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              style={{ textShadow: "0 0 20px rgba(100,200,255,0.4)" }}
            >
              happy birthday, my everything
              <span style={{ display: "inline-flex", gap: "4px", verticalAlign: "middle", marginLeft: "6px" }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="white" style={{ opacity: 0.8 }}><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="rgba(200,220,255,0.8)"><path d="M12 3a9 9 0 1 0 9 9A9 9 0 0 0 12 3zm0 2a7 7 0 0 1 0 14 7 7 0 0 1-4.24-12.6A5 5 0 0 0 12 10a5 5 0 0 0 4.24-7.6A6.98 6.98 0 0 1 12 5z"/></svg>
              </span>
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
