"use client";
import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import GlassCard from "@/components/ui/GlassCard";
import CrescentMoon from "@/components/ui/CrescentMoon";
import { SECRET_DATE, WRONG_ANSWER_MSG } from "@/lib/constants";
import { fadeInScale, fadeInUp, wrongAnswerShake } from "@/lib/animations";

// ============================================================
// IntroScene — date gate, wrong answer loop, correct unlock
// ============================================================

interface IntroSceneProps {
  onCorrect: () => void;
}

export default function IntroScene({ onCorrect }: IntroSceneProps) {
  const [date, setDate] = useState("");
  const [phase, setPhase] = useState<"input" | "wrong" | "correct">("input");
  const [shakeKey, setShakeKey] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = () => {
    if (!date) return;
    if (date === SECRET_DATE) {
      setPhase("correct");
      setTimeout(onCorrect, 1800);
    } else {
      setShakeKey((k) => k + 1);
      setPhase("wrong");
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleSubmit();
  };

  const handleTryAgain = () => {
    setDate("");
    setPhase("input");
    setTimeout(() => inputRef.current?.focus(), 100);
  };

  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center z-20 px-4">
      {/* Moon at top */}
      <motion.div
        className="absolute top-8 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <CrescentMoon size={70} />
      </motion.div>

      <AnimatePresence mode="wait">
        {/* ── Input Phase ── */}
        {phase === "input" && (
          <motion.div
            key="input"
            variants={fadeInScale}
            initial="hidden"
            animate="visible"
            exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.4 } }}
            className="w-full flex flex-col items-center"
          >
            <GlassCard maxWidth="max-w-sm" padding="p-8">
              <div className="text-center space-y-6">
                {/* Decorative sparkle */}
                <div className="text-3xl select-none">✨</div>

                <div>
                  <h1 className="font-cormorant text-2xl md:text-3xl text-blue-100 font-light leading-snug tracking-wide">
                    Enter the day
                    <br />
                    <span className="text-cyan-300 font-medium">we first spoke</span>
                  </h1>
                  <p className="text-blue-300/50 text-xs mt-2 font-inter tracking-widest uppercase">
                    A date only you would know
                  </p>
                </div>

                {/* Glass date input */}
                <div className="relative">
                  <input
                    ref={inputRef}
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    onKeyDown={handleKeyDown}
                    className="w-full text-center text-blue-100 text-base font-inter py-3 px-4 rounded-2xl outline-none appearance-none cursor-pointer"
                    style={{
                      background: "rgba(255,255,255,0.07)",
                      border: "1px solid rgba(100,180,255,0.3)",
                      boxShadow:
                        "0 2px 12px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.1)",
                      colorScheme: "dark",
                    }}
                    autoFocus
                  />
                </div>

                <motion.button
                  onClick={handleSubmit}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  className="w-full py-3 rounded-2xl font-inter font-medium text-sm tracking-widest uppercase text-white"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(0,150,255,0.6) 0%, rgba(100,60,200,0.6) 100%)",
                    border: "1px solid rgba(100,180,255,0.35)",
                    boxShadow:
                      "0 4px 20px rgba(0,120,255,0.3), inset 0 1px 0 rgba(255,255,255,0.15)",
                  }}
                >
                  Unlock
                </motion.button>
              </div>
            </GlassCard>
          </motion.div>
        )}

        {/* ── Wrong Answer Phase ── */}
        {phase === "wrong" && (
          <motion.div
            key={`wrong-${shakeKey}`}
            variants={fadeInScale}
            initial="hidden"
            animate="visible"
            exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.35 } }}
            className="w-full flex flex-col items-center"
          >
            <GlassCard maxWidth="max-w-sm" padding="p-8">
              <motion.div
                className="text-center space-y-5"
                key={shakeKey}
                variants={wrongAnswerShake}
                initial="initial"
                animate="shake"
              >
                {/* Playful emoji */}
                <motion.div
                  className="text-4xl"
                  animate={{ rotate: [0, -10, 10, -8, 8, 0] }}
                  transition={{ duration: 0.5 }}
                >
                  🐄
                </motion.div>

                <div>
                  <p
                    className="font-cormorant text-2xl text-red-300 italic font-medium leading-snug"
                    style={{
                      textShadow: "0 0 20px rgba(255,100,100,0.5)",
                    }}
                  >
                    "{WRONG_ANSWER_MSG}"
                  </p>
                  <p className="text-blue-300/60 text-sm mt-3 font-inter">
                    That's not quite right, think again 💙
                  </p>
                </div>

                <motion.button
                  onClick={handleTryAgain}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  className="w-full py-3 rounded-2xl font-inter font-medium text-sm tracking-widest uppercase text-white"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(100,80,200,0.6) 0%, rgba(0,150,200,0.6) 100%)",
                    border: "1px solid rgba(150,120,255,0.35)",
                    boxShadow: "0 4px 20px rgba(100,80,200,0.3)",
                  }}
                >
                  Try Again
                </motion.button>
              </motion.div>
            </GlassCard>
          </motion.div>
        )}

        {/* ── Correct Answer Phase ── */}
        {phase === "correct" && (
          <motion.div
            key="correct"
            variants={fadeInScale}
            initial="hidden"
            animate="visible"
            className="w-full flex flex-col items-center"
          >
            <GlassCard maxWidth="max-w-sm" padding="p-10">
              <div className="text-center space-y-5">
                <motion.div
                  className="text-5xl"
                  animate={{ scale: [1, 1.3, 1], rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 1, repeat: Infinity }}
                >
                  💙
                </motion.div>
                <p className="font-cormorant text-3xl text-cyan-300 font-light tracking-wide">
                  You remembered 🌙
                </p>
                <motion.div
                  className="flex gap-1 justify-center"
                  animate={{ opacity: [0.4, 1, 0.4] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  {[...Array(3)].map((_, i) => (
                    <div
                      key={i}
                      className="w-2 h-2 rounded-full bg-cyan-400"
                      style={{ animationDelay: `${i * 0.2}s` }}
                    />
                  ))}
                </motion.div>
              </div>
            </GlassCard>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom wave hint */}
      <motion.p
        className="absolute bottom-8 text-blue-300/30 text-xs font-inter tracking-widest uppercase"
        variants={fadeInUp}
        initial="hidden"
        animate="visible"
        transition={{ delay: 1.5 }}
      >
        a story waits below
      </motion.p>
    </div>
  );
}
