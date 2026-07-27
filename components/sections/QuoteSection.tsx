"use client";
import { motion } from "framer-motion";
import { fadeInScale } from "@/lib/animations";

// ============================================================
// QuoteSection — cinematic transitional quote
// ============================================================

export default function QuoteSection() {
  return (
    <section className="min-h-screen flex items-center justify-center z-20 relative px-6">
      <motion.div
        className="text-center max-w-2xl mx-auto space-y-8"
        variants={fadeInScale}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-20% 0px" }}
      >
        {/* Decorative line */}
        <motion.div
          className="flex items-center justify-center gap-4"
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <div className="h-px w-20 bg-gradient-to-r from-transparent to-cyan-400/50" />
          {/* Sparkle SVG */}
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <motion.path
              d="M12 2l1.5 5H18l-4 3 1.5 5L12 12l-3.5 3 1.5-5-4-3h4.5z"
              fill="rgba(100,220,255,0.8)"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </svg>
          <div className="h-px w-20 bg-gradient-to-l from-transparent to-cyan-400/50" />
        </motion.div>

        {/* Main quote */}
        <motion.p
          className="font-cormorant text-4xl md:text-6xl lg:text-7xl text-blue-100 font-light leading-tight"
          style={{
            textShadow:
              "0 0 40px rgba(100,200,255,0.4), 0 0 80px rgba(100,150,255,0.2)",
            letterSpacing: "0.02em",
          }}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          "all these moments
          <br />
          <span className="text-cyan-300">are just few</span>
          <br />
          <span
            className="font-medium"
            style={{
              background:
                "linear-gradient(135deg, #93c5fd, #c4b5fd)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            days away"
          </span>
        </motion.p>

        {/* Bottom decorative */}
        <motion.div
          className="flex justify-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
        >
          <div className="flex gap-3">
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                animate={{ y: [-4, 4, -4], opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity, delay: i * 0.4 }}
              >
                {i === 1 ? (
                  /* Moon crescent SVG */
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="rgba(200,225,255,0.75)">
                    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
                  </svg>
                ) : (
                  /* White heart SVG */
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="white" style={{ opacity: 0.65 }}>
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                  </svg>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
