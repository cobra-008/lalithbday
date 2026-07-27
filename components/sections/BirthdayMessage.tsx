"use client";
import { useRef } from "react";
import { motion } from "framer-motion";
import CrescentMoon from "@/components/ui/CrescentMoon";
import { heartBeat, fadeInUp } from "@/lib/animations";

// ============================================================
// BirthdayMessage — the emotional peak reveal
// ============================================================

interface BirthdayMessageProps {
  onScrollReady: () => void;
}

export default function BirthdayMessage({ onScrollReady }: BirthdayMessageProps) {
  const bottomRef = useRef<HTMLDivElement>(null);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 py-24 relative z-20">
      <motion.div
        className="max-w-2xl mx-auto w-full space-y-12 text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5 }}
      >
        {/* Moon + decorative header */}
        <motion.div
          className="flex flex-col items-center gap-4"
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
        >
          <CrescentMoon size={56} />
          <div className="flex items-center gap-3">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-blue-400/40" />
            <span className="text-blue-300/50 text-xs font-inter tracking-widest uppercase">
              July 28 · 2026
            </span>
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-blue-400/40" />
          </div>
        </motion.div>

        {/* Main message glass panel */}
        <motion.div
          className="relative rounded-3xl px-6 py-10 md:px-12 md:py-14"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          style={{
            background:
              "linear-gradient(135deg, rgba(255,255,255,0.07) 0%, rgba(255,255,255,0.03) 50%, rgba(180,210,255,0.05) 100%)",
            backdropFilter: "blur(28px) saturate(180%)",
            WebkitBackdropFilter: "blur(28px) saturate(180%)",
            border: "1px solid rgba(255,255,255,0.12)",
            boxShadow:
              "0 8px 48px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.1)",
          }}
        >
          {/* Shine */}
          <div
            className="absolute top-0 left-8 right-8 h-px"
            style={{
              background:
                "linear-gradient(90deg, transparent, rgba(255,255,255,0.35), transparent)",
            }}
          />

          <motion.p
            className="font-cormorant text-lg md:text-xl text-blue-100/85 leading-relaxed font-light"
            style={{ textShadow: "0 1px 20px rgba(100,180,255,0.2)" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 1.5 }}
          >
            Its july 28th 2026, the day you were born on, but all i can remember is seeing you wearing a white tshirt with denim overcoat and jeans.. walking across the assembly hall during lunch, with the soft smile at the ends of the lips, i was staring there without realising that i am losing myself to you.
            <br /><br />
            who would have thought that all these would have happened? who would have thought that i would be missing you on this day, where once all i could do was just stare at you and wonder why youre wearing colour dress to school instead of uniform.
            <br /><br />
            well, i would say that you walked into my life as blessing and grew upon and all over me, and became my everything. i want to thank mr and mrs saravanan for bringing you into this world, and thank universe for giving you to me.
            <br /><br />
            before i keep speaking, let me first wish you
          </motion.p>
        </motion.div>

        {/* Happy Birthday headline */}
        <motion.div
          className="space-y-4"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.4, duration: 1.2, ease: [0.34, 1.56, 0.64, 1] }}
        >
          <div className="flex items-center justify-center gap-3 flex-wrap">
            {/* Moon SVG */}
            <motion.div
              variants={heartBeat}
              initial="initial"
              animate="animate"
            >
              <svg width="28" height="28" viewBox="0 0 24 24" fill="rgba(200,220,255,0.8)">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
              </svg>
            </motion.div>

            <h2
              className="font-cormorant text-5xl md:text-7xl font-bold tracking-wide"
              style={{
                background:
                  "linear-gradient(135deg, #e8f4ff 0%, #93c5fd 40%, #c4b5fd 70%, #fbcfe8 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                textShadow: "none",
                filter: "drop-shadow(0 0 30px rgba(147,197,253,0.6))",
              }}
            >
              HAPPY BIRTHDAY
            </h2>

            {/* White heart SVG */}
            <motion.div
              variants={heartBeat}
              initial="initial"
              animate="animate"
            >
              <svg width="28" height="28" viewBox="0 0 24 24" fill="white" style={{ opacity: 0.75 }}>
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
              </svg>
            </motion.div>
          </div>

          <motion.div
            className="font-cormorant text-4xl md:text-6xl font-medium text-center"
            style={{
              background:
                "linear-gradient(135deg, #fce7f3 0%, #fbcfe8 50%, #f9a8d4 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              filter: "drop-shadow(0 0 20px rgba(249,168,212,0.5))",
            }}
            animate={{
              filter: [
                "drop-shadow(0 0 20px rgba(249,168,212,0.5))",
                "drop-shadow(0 0 40px rgba(249,168,212,0.9))",
                "drop-shadow(0 0 20px rgba(249,168,212,0.5))",
              ],
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            MUU ✨
          </motion.div>
        </motion.div>

        {/* Scroll hint */}
        <motion.div
          className="flex flex-col items-center gap-2 pt-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5 }}
        >
          <p className="text-blue-300/40 text-xs font-inter tracking-widest uppercase">
            scroll for more memories
          </p>
          <motion.div
            className="w-px h-12 bg-gradient-to-b from-blue-400/40 to-transparent"
            animate={{ scaleY: [0, 1, 0], y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>
      </motion.div>
      <div ref={bottomRef} />
    </div>
  );
}
