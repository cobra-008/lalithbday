"use client";
import { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useCountdown } from "@/hooks/useCountdown";
import GlassCard from "@/components/ui/GlassCard";
import CrescentMoon from "@/components/ui/CrescentMoon";
import FireworksCanvas, { FireworksRef } from "@/components/canvas/Fireworks";
import { fadeInScale, fadeInUp } from "@/lib/animations";

// ============================================================
// CountdownScene — real-time countdown + midnight celebration burst
// ============================================================

interface CountdownSceneProps {
  onExpired: () => void;
}

function CountdownUnit({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center gap-1">
      <div
        className="relative w-16 h-16 md:w-20 md:h-20 rounded-2xl flex items-center justify-center"
        style={{
          background: "rgba(255,255,255,0.07)",
          border: "1px solid rgba(100,180,255,0.25)",
          boxShadow: "0 4px 20px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.12)",
        }}
      >
        <AnimatePresence mode="popLayout">
          <motion.span
            key={value}
            className="font-cormorant text-3xl md:text-4xl text-blue-100 font-medium"
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 20, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            {String(value).padStart(2, "0")}
          </motion.span>
        </AnimatePresence>
      </div>
      <span className="text-blue-300/50 text-xs font-inter tracking-widest uppercase">
        {label}
      </span>
    </div>
  );
}

export default function CountdownScene({ onExpired }: CountdownSceneProps) {
  const { days, hours, minutes, seconds, expired } = useCountdown();
  const fireworksRef = useRef<FireworksRef>(null);
  const expiredCallbackRef = useRef(false);

  useEffect(() => {
    if (expired && !expiredCallbackRef.current) {
      expiredCallbackRef.current = true;
      fireworksRef.current?.launch();
      // Transition to birthday message after 4 seconds of fireworks
      setTimeout(() => {
        fireworksRef.current?.stop();
        onExpired();
      }, 4000);
    }
  }, [expired, onExpired]);

  return (
    <>
      <FireworksCanvas ref={fireworksRef} />

      <div className="fixed inset-0 flex flex-col items-center justify-center z-20 px-4">
        {/* Moon */}
        <motion.div
          className="absolute top-8 left-1/2 -translate-x-1/2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <CrescentMoon size={60} />
        </motion.div>

        <motion.div
          className="w-full flex flex-col items-center gap-8"
          variants={fadeInScale}
          initial="hidden"
          animate="visible"
        >
          <GlassCard maxWidth="max-w-lg" padding="p-8 md:p-12">
            <div className="text-center space-y-8">
              {/* Header */}
              <div className="space-y-2">
                <p className="text-cyan-400/70 font-inter text-xs tracking-widest uppercase">
                  Counting down to
                </p>
                <h2 className="font-cormorant text-2xl md:text-3xl text-blue-100 font-light">
                  28th July 2026
                </h2>
                <p className="text-blue-300/40 text-sm font-inter">
                  The day the universe celebrates you 🌙
                </p>
              </div>

              {/* Countdown units */}
              <div className="flex gap-3 md:gap-4 justify-center">
                <CountdownUnit value={days} label="Days" />
                <div className="flex items-center pb-6">
                  <motion.span
                    className="font-cormorant text-3xl text-cyan-400/60"
                    animate={{ opacity: [0.4, 1, 0.4] }}
                    transition={{ duration: 1, repeat: Infinity }}
                  >
                    :
                  </motion.span>
                </div>
                <CountdownUnit value={hours} label="Hours" />
                <div className="flex items-center pb-6">
                  <motion.span
                    className="font-cormorant text-3xl text-cyan-400/60"
                    animate={{ opacity: [0.4, 1, 0.4] }}
                    transition={{ duration: 1, repeat: Infinity, delay: 0.5 }}
                  >
                    :
                  </motion.span>
                </div>
                <CountdownUnit value={minutes} label="Mins" />
                <div className="flex items-center pb-6">
                  <motion.span
                    className="font-cormorant text-3xl text-cyan-400/60"
                    animate={{ opacity: [0.4, 1, 0.4] }}
                    transition={{ duration: 1, repeat: Infinity }}
                  >
                    :
                  </motion.span>
                </div>
                <CountdownUnit value={seconds} label="Secs" />
              </div>

              {/* Romantic sub-line */}
              <motion.p
                className="font-cormorant text-lg text-blue-200/60 italic"
                animate={{ opacity: [0.4, 0.8, 0.4] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                "every second brings me closer to you"
              </motion.p>
            </div>
          </GlassCard>

          {/* Floating hearts */}
          <div className="flex gap-6">
            {["💙", "🌙", "✨", "💫", "💙"].map((e, i) => (
              <motion.span
                key={i}
                className="text-lg select-none"
                animate={{
                  y: [-5, 5, -5],
                  opacity: [0.4, 0.9, 0.4],
                }}
                transition={{
                  duration: 2.5 + i * 0.3,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: i * 0.4,
                }}
              >
                {e}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </>
  );
}
