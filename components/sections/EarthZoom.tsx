"use client";
import { useRef, useEffect } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValueEvent,
  MotionValue,
} from "framer-motion";
import Image from "next/image";
import { ASSETS } from "@/lib/constants";

// ============================================================
// EarthZoom — scroll-synced earth.mp4 video sequence
//
// Phases (by scrollYProgress 0→1 over 400 vh):
//   0.00 – 0.08  : star field + "somewhere in this universe…"
//   0.05 – 0.50  : earth.mp4 plays/reverses with scroll
//   0.42 – 0.62  : India SVG zooms in
//   0.55 – 0.78  : Tamil Nadu SVG
//   0.72 – 1.00  : Girl photo
//
// The section scrolls through 400vh with a sticky 100vh viewport.
// Every pixel of scroll drives a visual change — no dead space.
// ============================================================

// ── India SVG silhouette ─────────────────────────────────────
function IndiaSVG() {
  return (
    <svg
      viewBox="0 0 200 260"
      width="100%"
      height="100%"
      style={{ filter: "drop-shadow(0 0 16px rgba(255,180,50,0.7))" }}
    >
      <path
        d="M 70 10 L 130 8 L 155 25 L 165 50 L 175 75 L 170 100 L 180 125 L 165 155 L 150 175 L 140 195 L 130 215 L 115 240 L 100 255 L 88 240 L 72 218 L 60 198 L 48 175 L 35 155 L 22 128 L 20 100 L 28 70 L 30 45 L 45 25 Z"
        fill="rgba(60,160,80,0.85)"
        stroke="rgba(255,200,80,0.8)"
        strokeWidth="2"
      />
      <path
        d="M 70 10 L 60 5 L 45 8 L 30 20 L 30 45 L 45 25 Z"
        fill="rgba(80,170,90,0.7)"
        stroke="rgba(255,200,80,0.5)"
        strokeWidth="1"
      />
      <ellipse cx="110" cy="268" rx="8" ry="12" fill="rgba(60,150,70,0.7)" stroke="rgba(255,200,80,0.4)" strokeWidth="1"/>
      <circle cx="122" cy="215" r="5" fill="rgba(0,230,255,1)" style={{ filter: "drop-shadow(0 0 8px cyan)" }}>
        <animate attributeName="r" values="4;7;4" dur="1.5s" repeatCount="indefinite"/>
        <animate attributeName="opacity" values="1;0.5;1" dur="1.5s" repeatCount="indefinite"/>
      </circle>
      <circle cx="122" cy="215" r="3" fill="white"/>
      <line x1="122" y1="210" x2="140" y2="195" stroke="rgba(0,230,255,0.6)" strokeWidth="1" strokeDasharray="3,2"/>
    </svg>
  );
}

// ── Tamil Nadu SVG silhouette ─────────────────────────────────
function TamilNaduSVG() {
  return (
    <svg
      viewBox="0 0 180 200"
      width="100%"
      height="100%"
      style={{ filter: "drop-shadow(0 0 20px rgba(0,200,255,0.6))" }}
    >
      <path
        d="M 50 10 L 120 12 L 145 30 L 155 55 L 150 80 L 155 105 L 140 130 L 125 155 L 110 175 L 92 190 L 78 175 L 62 155 L 48 130 L 35 105 L 28 80 L 30 55 L 38 30 Z"
        fill="rgba(0,160,120,0.8)"
        stroke="rgba(0,220,200,0.8)"
        strokeWidth="2"
      />
      <circle cx="118" cy="60" r="6" fill="rgba(0,230,255,1)" style={{ filter: "drop-shadow(0 0 10px cyan)" }}>
        <animate attributeName="r" values="5;9;5" dur="1.2s" repeatCount="indefinite"/>
        <animate attributeName="opacity" values="1;0.4;1" dur="1.2s" repeatCount="indefinite"/>
      </circle>
      <circle cx="118" cy="60" r="3.5" fill="white"/>
      <text x="125" y="55" fill="rgba(0,230,255,0.9)" fontSize="10" fontFamily="Inter, sans-serif" letterSpacing="1">Chennai</text>
    </svg>
  );
}

// ── Scroll-synced video (hidden player) ───────────────────────
// Uses useMotionValueEvent (framer-motion v12 API) to stay in sync.
function ScrollVideo({
  src,
  videoDuration,
  scrollProgress,
  videoStartProgress,
  videoEndProgress,
}: {
  src: string;
  videoDuration: number;
  scrollProgress: MotionValue<number>;
  videoStartProgress: number;
  videoEndProgress: number;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);

  // Initial sync when metadata loads
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.pause();

    const handleMeta = () => {
      const raw = scrollProgress.get();
      const p = Math.max(0, Math.min(1, (raw - videoStartProgress) / (videoEndProgress - videoStartProgress)));
      video.currentTime = p * videoDuration;
    };
    video.addEventListener("loadedmetadata", handleMeta);
    // If already loaded
    if (video.readyState >= 1) handleMeta();

    return () => video.removeEventListener("loadedmetadata", handleMeta);
  }, [scrollProgress, videoDuration, videoStartProgress, videoEndProgress]);

  // Sync video time on every scroll tick
  useMotionValueEvent(scrollProgress, "change", (latest) => {
    const video = videoRef.current;
    if (!video || !isFinite(video.duration) || video.duration === 0) return;
    const p = Math.max(0, Math.min(1, (latest - videoStartProgress) / (videoEndProgress - videoStartProgress)));
    const target = p * videoDuration;
    if (Math.abs(video.currentTime - target) > 0.025) {
      video.currentTime = target;
    }
  });

  return (
    <video
      ref={videoRef}
      src={src}
      muted
      playsInline
      preload="auto"
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        objectFit: "cover",
        display: "block",
        pointerEvents: "none",
      }}
    />
  );
}

// ── Main EarthZoom section ────────────────────────────────────
export default function EarthZoom() {
  const sectionRef = useRef<HTMLDivElement>(null);

  // 400 vh of scroll with a sticky 100vh viewport.
  // Every phase overlaps the next so there's never dead space.
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const VIDEO_START_PROGRESS = 0.05;
  const VIDEO_END_PROGRESS   = 0.50;
  const VIDEO_DURATION       = 10;   // seconds

  // Star field: visible at start, fades out as earth appears
  const starsOpacity  = useTransform(scrollYProgress, [0, 0.04, 0.12], [1, 1, 0]);

  // Section heading "this is where you live" — visible from start, fades with stars
  const headingOp     = useTransform(scrollYProgress, [0, 0.03, 0.18, 0.28], [1, 1, 1, 0]);

  // "somewhere in this universe..." — disappears as soon as earth appears
  const introTextOp   = useTransform(scrollYProgress, [0, 0.02, 0.06, 0.10], [1, 1, 0.5, 0]);

  // Video wrapper opacity — fades in early, stays, fades out as India appears
  const videoOpacity  = useTransform(scrollYProgress, [0.03, 0.10, 0.44, 0.52], [0, 1, 1, 0]);

  // India overlay — appears as video fades, overlaps briefly
  const indiaOpacity  = useTransform(scrollYProgress, [0.42, 0.50, 0.56, 0.62], [0, 1, 1, 0]);
  const indiaScale    = useTransform(scrollYProgress, [0.42, 0.62], [0.8, 2.8]);

  // Tamil Nadu overlay — follows India
  const tamilOpacity  = useTransform(scrollYProgress, [0.55, 0.63, 0.70, 0.78], [0, 1, 1, 0]);
  const tamilScale    = useTransform(scrollYProgress, [0.55, 0.78], [0.8, 2.5]);

  // Girl photo — final reveal, stays until end
  const girlOpacity   = useTransform(scrollYProgress, [0.72, 0.82, 0.94, 1.0], [0, 1, 1, 1]);
  const girlScale     = useTransform(scrollYProgress, [0.72, 0.92], [0.65, 1]);

  // "you live inside my heart" — appears with the girl photo
  const heartTextOp   = useTransform(scrollYProgress, [0.84, 0.92, 0.97, 1.0], [0, 1, 1, 1]);
  const heartTextY    = useTransform(scrollYProgress, [0.84, 0.92], [20, 0]);

  return (
    <section
      ref={sectionRef}
      className="relative"
      style={{ height: "400vh" }}
    >
      {/* Sticky viewport — stays in view while user scrolls through 400vh */}
      <div
        className="sticky top-0 overflow-hidden"
        style={{ height: "100vh", width: "100%", zIndex: 20 }}
      >
        {/* Deep space background — always shown */}
        <div
          className="absolute inset-0"
          style={{
            background: "radial-gradient(ellipse at center, #0c1a35 0%, #020810 70%)",
          }}
        />

        {/* ── Layer 0: Star field ── */}
        <motion.div
          className="absolute inset-0"
          style={{ opacity: starsOpacity, zIndex: 1 }}
        >
          {Array.from({ length: 80 }, (_, i) => ({
            w:    (i * 7 % 3) + 1,
            top:  (i * 13 % 100),
            left: (i * 17 % 100),
            op:   ((i * 11 % 7) / 10) + 0.3,
            blur: (i % 4) + 2,
          })).map((s, i) => (
            <div
              key={i}
              className="absolute rounded-full bg-white"
              style={{
                width:     s.w,
                height:    s.w,
                top:       `${s.top}%`,
                left:      `${s.left}%`,
                opacity:   s.op,
                boxShadow: `0 0 ${s.blur}px white`,
              }}
            />
          ))}
          {/* Nebula */}
          <div
            className="absolute"
            style={{
              width: "60%", height: "60%",
              top: "20%", left: "20%",
              borderRadius: "50%",
              background: "radial-gradient(ellipse, rgba(40,80,180,0.12) 0%, rgba(80,20,120,0.08) 50%, transparent 80%)",
              filter: "blur(30px)",
            }}
          />
        </motion.div>

        {/* ── Section heading: "this is where you live" ── */}
        <motion.div
          className="absolute top-0 left-0 right-0 flex justify-center pt-[clamp(28px,6vh,56px)]"
          style={{ opacity: headingOp, zIndex: 5 }}
        >
          <p
            className="font-cormorant text-2xl md:text-5xl text-center px-8 italic font-light"
            style={{
              color: "rgba(225,240,255,0.85)",
              textShadow: "0 0 30px rgba(100,200,255,0.5), 0 0 60px rgba(100,150,255,0.25)",
            }}
          >
            this is where you live
          </p>
        </motion.div>

        {/* ── "somewhere in this universe..." — fades out as earth appears ── */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          style={{ opacity: introTextOp, zIndex: 2 }}
        >
          <p className="font-cormorant text-xl md:text-4xl text-blue-200/60 italic text-center px-8">
            somewhere in this universe...
          </p>
        </motion.div>

        {/* ── Layer 1: Scroll-synced Earth video ── */}
        <motion.div
          className="absolute inset-0"
          style={{ opacity: videoOpacity, zIndex: 3 }}
        >
          <ScrollVideo
            src="/assets/video/earth.mp4"
            videoDuration={VIDEO_DURATION}
            scrollProgress={scrollYProgress}
            videoStartProgress={VIDEO_START_PROGRESS}
            videoEndProgress={VIDEO_END_PROGRESS}
          />
        </motion.div>

        {/* ── Layer 2: India SVG ── */}
        <motion.div
          className="absolute inset-0 flex flex-col items-center justify-center"
          style={{ opacity: indiaOpacity, scale: indiaScale, zIndex: 4 }}
        >
          <div
            style={{
              width:  "clamp(120px, 32vw, 200px)",
              height: "clamp(155px, 42vw, 260px)",
              filter: "drop-shadow(0 0 30px rgba(255,180,50,0.3))",
            }}
          >
            <IndiaSVG />
          </div>
          <p className="mt-2 font-inter text-xs text-orange-300/70 tracking-widest uppercase">
            India
          </p>
        </motion.div>

        {/* ── Layer 3: Tamil Nadu SVG ── */}
        <motion.div
          className="absolute inset-0 flex flex-col items-center justify-center"
          style={{ opacity: tamilOpacity, scale: tamilScale, zIndex: 4 }}
        >
          <div
            style={{
              width:  "clamp(120px, 34vw, 200px)",
              height: "clamp(130px, 38vw, 220px)",
              filter: "drop-shadow(0 0 25px rgba(0,200,200,0.3))",
            }}
          >
            <TamilNaduSVG />
          </div>
          <p className="mt-2 font-inter text-xs text-cyan-300/70 tracking-widest uppercase">
            where she lives
          </p>
        </motion.div>

        {/* ── Layer 4: Girl photo ── */}
        <motion.div
          className="absolute inset-0 flex flex-col items-center justify-center gap-4 px-4"
          style={{ opacity: girlOpacity, scale: girlScale, zIndex: 4 }}
        >
          <div
            style={{
              position:     "relative",
              width:        "clamp(140px, 40vw, 240px)",
              height:       "clamp(175px, 50vw, 300px)",
              borderRadius: "24px",
              overflow:     "hidden",
              boxShadow:
                "0 0 0 2px rgba(255,255,255,0.18), 0 20px 60px rgba(0,0,0,0.7), 0 0 80px rgba(100,200,255,0.35)",
            }}
          >
            <Image
              src={ASSETS.girlPhoto}
              alt="Her"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 40vw, 240px"
              priority
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = "none";
              }}
            />
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "linear-gradient(to top, rgba(0,0,0,0.45) 0%, transparent 40%)",
              }}
            />
          </div>

          {/* "you live inside my heart" — appears under the photo */}
          <motion.p
            className="font-cormorant text-lg md:text-2xl italic font-light text-center"
            style={{
              opacity: heartTextOp,
              y: heartTextY,
              color: "rgba(249,168,212,0.9)",
              textShadow: "0 0 24px rgba(249,168,212,0.5), 0 0 48px rgba(244,114,182,0.25)",
            }}
          >
            you live inside my heart
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
