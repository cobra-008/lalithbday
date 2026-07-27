"use client";
import { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { ASSETS } from "@/lib/constants";

// ============================================================
// FlyingPhotos — 5 photos drifting randomly across the screen
// ============================================================

interface FlyingPhoto {
  src: string;
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  rotation: number;
  rotSpeed: number;
  scale: number;
}

// Deterministic initial positions so SSR matches
const INITIAL_PHOTOS: Omit<FlyingPhoto, "src">[] = [
  { id: 0, x: 10,  y: 15, vx: 0.15,  vy: 0.10,  rotation: -8,  rotSpeed: 0.04,  scale: 1.0 },
  { id: 1, x: 70,  y: 8,  vx: -0.12, vy: 0.18,  rotation: 5,   rotSpeed: -0.03, scale: 0.9 },
  { id: 2, x: 35,  y: 60, vx: 0.18,  vy: -0.12, rotation: 12,  rotSpeed: 0.05,  scale: 1.1 },
  { id: 3, x: 80,  y: 55, vx: -0.20, vy: -0.08, rotation: -15, rotSpeed: -0.04, scale: 0.85 },
  { id: 4, x: 20,  y: 75, vx: 0.10,  vy: -0.18, rotation: 7,   rotSpeed: 0.03,  scale: 0.95 },
];

export default function FlyingPhotos() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const photosRef = useRef<FlyingPhoto[]>(
    INITIAL_PHOTOS.map((p, i) => ({ ...p, src: ASSETS.photos[i] ?? "" }))
  );
  const [positions, setPositions] = useState(INITIAL_PHOTOS.map((p) => ({ x: p.x, y: p.y, rotation: p.rotation })));
  const rafRef = useRef<number>(0);
  const mountedRef = useRef(false);

  useEffect(() => {
    mountedRef.current = true;

    const animate = () => {
      if (!mountedRef.current) return;
      const updated = photosRef.current.map((p) => {
        let newX = p.x + p.vx;
        let newY = p.y + p.vy;
        let newVx = p.vx;
        let newVy = p.vy;

        // Bounce off walls
        if (newX < 0 || newX > 80) { newVx = -newVx; newX = Math.max(0, Math.min(80, newX)); }
        if (newY < 5 || newY > 80) { newVy = -newVy; newY = Math.max(5, Math.min(80, newY)); }

        const newRot = p.rotation + p.rotSpeed;
        p.x = newX; p.y = newY; p.vx = newVx; p.vy = newVy; p.rotation = newRot;
        return { x: newX, y: newY, rotation: newRot };
      });

      setPositions(updated);
      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);
    return () => {
      mountedRef.current = false;
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center z-20 overflow-hidden"
    >
      {/* Quote at top */}
      <motion.div
        className="absolute top-12 left-0 right-0 text-center z-30 px-4"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      >
        <div
          className="inline-block px-8 py-4 rounded-2xl"
          style={{
            background: "rgba(255,255,255,0.05)",
            backdropFilter: "blur(20px)",
            border: "1px solid rgba(255,255,255,0.1)",
          }}
        >
          <p
            className="font-cormorant text-2xl md:text-3xl text-blue-100/90 italic font-light"
            style={{ textShadow: "0 0 30px rgba(100,180,255,0.4)" }}
          >
            "only if i were with you on this day."
          </p>
        </div>
      </motion.div>

      {/* Flying photos */}
      {photosRef.current.map((photo, i) => (
        <div
          key={photo.id}
          className="absolute pointer-events-none"
          style={{
            left: `${positions[i]?.x ?? photo.x}%`,
            top: `${positions[i]?.y ?? photo.y}%`,
            transform: `rotate(${positions[i]?.rotation ?? photo.rotation}deg) scale(${photo.scale})`,
            willChange: "transform",
            zIndex: 25,
          }}
        >
          <div
            className="relative w-32 h-40 md:w-40 md:h-52 rounded-2xl overflow-hidden"
            style={{
              boxShadow:
                "0 10px 30px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.1), 0 0 20px rgba(100,180,255,0.15)",
            }}
          >
            {/* Placeholder */}
            <div
              className="absolute inset-0 flex items-center justify-center text-4xl"
              style={{
                background: `linear-gradient(135deg, hsl(${210 + i * 20}, 60%, 20%), hsl(${270 + i * 15}, 50%, 15%))`,
              }}
            >
              💫
            </div>
            <Image
              src={photo.src}
              alt={`Memory ${i + 1}`}
              fill
              className="object-cover"
              sizes="128px"
              onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
            />
            {/* Shine */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "linear-gradient(135deg, rgba(255,255,255,0.12) 0%, transparent 50%)",
              }}
            />
          </div>
        </div>
      ))}

      {/* Spacer so section has height */}
      <div className="h-screen" />
    </section>
  );
}
