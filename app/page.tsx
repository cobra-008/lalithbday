"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Canvas layers
import OceanCanvas from "@/components/canvas/OceanCanvas";
import ParticleField from "@/components/canvas/ParticleField";

// UI
import CrescentMoon from "@/components/ui/CrescentMoon";

// Sections
import IntroScene from "@/components/sections/IntroScene";
import CountdownScene from "@/components/sections/CountdownScene";
import BirthdayMessage from "@/components/sections/BirthdayMessage";
import PhotoDrift from "@/components/sections/PhotoDrift";
import EarthZoom from "@/components/sections/EarthZoom";
import HoldingHands from "@/components/sections/HoldingHands";

import KissSection from "@/components/sections/KissSection";

// ============================================================
// App state machine
// ============================================================
type AppState =
  | "intro"          // date gate
  | "countdown"      // real-time countdown to birthday
  | "scrollStory";   // full scroll-through story (post-countdown expiry)

export default function Page() {
  const [appState, setAppState] = useState<AppState>("intro");
  const [storyVisible, setStoryVisible] = useState(false);

  // Persist state across refreshes via sessionStorage
  useEffect(() => {
    const saved = sessionStorage.getItem("birthdayState") as AppState | null;
    if (saved === "countdown" || saved === "scrollStory") {
      setAppState(saved);
    }
  }, []);

  // Fade-in the scroll story via CSS (not Framer Motion transform)
  // so that position:sticky works inside scroll-synced sections
  useEffect(() => {
    if (appState === "scrollStory") {
      // Small delay so the CSS transition can kick in
      const timer = setTimeout(() => setStoryVisible(true), 50);
      return () => clearTimeout(timer);
    }
  }, [appState]);

  const handleDateCorrect = () => {
    setAppState("countdown");
    sessionStorage.setItem("birthdayState", "countdown");
  };

  const handleCountdownExpired = () => {
    setAppState("scrollStory");
    sessionStorage.setItem("birthdayState", "scrollStory");
  };

  return (
    <main className="relative min-h-screen">
      {/* ── Persistent background (always visible) ── */}
      <OceanCanvas />
      <ParticleField />

      {/* ── Crescent moon — always in top center ── */}
      <div
        className="fixed top-6 left-1/2 -translate-x-1/2 pointer-events-none"
        style={{ zIndex: 10 }}
      >
        <CrescentMoon size={appState === "scrollStory" ? 50 : 0} />
      </div>

      {/* ── State transitions for intro/countdown ── */}
      <AnimatePresence mode="wait">

        {/* 1) Intro date gate */}
        {appState === "intro" && (
          <motion.div
            key="intro"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.8 } }}
          >
            <IntroScene onCorrect={handleDateCorrect} />
          </motion.div>
        )}

        {/* 2) Countdown */}
        {appState === "countdown" && (
          <motion.div
            key="countdown"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.8 } }}
          >
            <CountdownScene onExpired={handleCountdownExpired} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* 3) Full scroll story — NOT wrapped in motion.div
           because Framer Motion adds transform/will-change which
           breaks position:sticky in child sections (EarthZoom, HoldingHands).
           Instead we use a plain div with a CSS opacity transition. */}
      {appState === "scrollStory" && (
        <div
          style={{
            opacity: storyVisible ? 1 : 0,
            transition: "opacity 1.2s ease-out",
          }}
        >
          {/* Moon persists in top corner during scroll story */}
          <div
            className="fixed top-6 left-1/2 -translate-x-1/2 z-10 pointer-events-none"
          >
            <CrescentMoon size={50} />
          </div>

          {/* Chapter 0: Birthday message — the emotional peak */}
          <BirthdayMessage onScrollReady={() => {}} />

          {/* Divider */}
          <div className="section-divider my-4 relative z-20" />

          {/* Chapter 1: Photo drift */}
          <PhotoDrift />

          {/* Divider */}
          <div className="section-divider my-4 relative z-20" />

          {/* Chapter 2: Earth zoom — scroll-synced sticky animation */}
          <EarthZoom />

          {/* Chapter 3: Holding hands — scroll-synced sticky animation */}
          <HoldingHands />

          {/* Divider */}
          <div className="section-divider my-4 relative z-20" />

          {/* Chapter 4: Kiss interaction */}
          <KissSection />

          {/* Footer */}
          <footer className="relative z-20 text-center py-16 px-4">
            <motion.p
              className="text-blue-300/30 text-xs font-inter tracking-widest uppercase flex items-center justify-center gap-1"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              made with
              {/* White heart SVG */}
              <svg width="14" height="14" viewBox="0 0 24 24" fill="white" style={{ opacity: 0.5, display: "inline", verticalAlign: "middle" }}>
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
              </svg>
              just for you · always
            </motion.p>
            <motion.div
              className="mt-4 flex justify-center"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <CrescentMoon size={30} />
            </motion.div>
          </footer>
        </div>
      )}
    </main>
  );
}
