"use client";
import { useEffect, useRef } from "react";

// ============================================================
// Floating sparkle particle field — ambient stars/glitter
// ============================================================

interface Particle {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  opacity: number;
  opacityDir: number;
  hue: number;
}

const NUM_PARTICLES = 80;

export default function ParticleField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initParticles();
    };

    const initParticles = () => {
      particlesRef.current = Array.from({ length: NUM_PARTICLES }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height * 0.75,
        size: Math.random() * 2.5 + 0.5,
        speedX: (Math.random() - 0.5) * 0.3,
        speedY: (Math.random() - 0.5) * 0.2 - 0.1,
        opacity: Math.random(),
        opacityDir: Math.random() > 0.5 ? 1 : -1,
        hue: Math.random() * 60 + 180, // cyan-blue range
      }));
    };

    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particlesRef.current.forEach((p) => {
        // Update
        p.x += p.speedX;
        p.y += p.speedY;
        p.opacity += p.opacityDir * 0.008;
        if (p.opacity >= 1) p.opacityDir = -1;
        if (p.opacity <= 0) p.opacityDir = 1;

        // Wrap
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height * 0.75;
        if (p.y > canvas.height * 0.75) p.y = 0;

        // Draw sparkle
        ctx.save();
        ctx.globalAlpha = p.opacity * 0.8;
        ctx.shadowBlur = p.size * 6;
        ctx.shadowColor = `hsl(${p.hue}, 100%, 80%)`;
        ctx.fillStyle = `hsl(${p.hue}, 90%, 85%)`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      rafRef.current = requestAnimationFrame(draw);
    };

    rafRef.current = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: 1 }}
    />
  );
}
