"use client";
import { useEffect, useRef, forwardRef, useImperativeHandle } from "react";

// ============================================================
// Fireworks canvas — triggered on countdown expiry
// Shows colorful particle bursts with gravity and fade
// ============================================================

export interface FireworksRef {
  launch: () => void;
  stop: () => void;
}

interface FireworkParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  color: string;
  size: number;
  trail: { x: number; y: number }[];
}

const COLORS = [
  "#FFD700", "#FF6B9D", "#00E5FF", "#A78BFA",
  "#FBBF24", "#34D399", "#F87171", "#60A5FA",
  "#FFF", "#E879F9",
];

const FireworksCanvas = forwardRef<FireworksRef>((_, ref) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<FireworkParticle[]>([]);
  const rafRef = useRef<number>(0);
  const activeRef = useRef(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const launchBurst = (x: number, y: number) => {
    const count = 70 + Math.floor(Math.random() * 40);
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count;
      const speed = 2 + Math.random() * 5;
      particlesRef.current.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        alpha: 1,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        size: 1.5 + Math.random() * 2.5,
        trail: [],
      });
    }
  };

  const animate = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particlesRef.current = particlesRef.current.filter((p) => p.alpha > 0.02);

    particlesRef.current.forEach((p) => {
      p.trail.push({ x: p.x, y: p.y });
      if (p.trail.length > 6) p.trail.shift();

      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.08; // gravity
      p.vx *= 0.99;
      p.alpha -= 0.018;

      // Draw trail
      if (p.trail.length > 1) {
        ctx.beginPath();
        ctx.moveTo(p.trail[0].x, p.trail[0].y);
        p.trail.forEach((pt) => ctx.lineTo(pt.x, pt.y));
        ctx.strokeStyle = p.color;
        ctx.globalAlpha = p.alpha * 0.3;
        ctx.lineWidth = p.size * 0.5;
        ctx.stroke();
      }

      // Draw particle
      ctx.globalAlpha = p.alpha;
      ctx.shadowBlur = 12;
      ctx.shadowColor = p.color;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.globalAlpha = 1;
    });

    if (activeRef.current || particlesRef.current.length > 0) {
      rafRef.current = requestAnimationFrame(animate);
    }
  };

  useImperativeHandle(ref, () => ({
    launch() {
      const canvas = canvasRef.current;
      if (!canvas) return;
      activeRef.current = true;

      // Immediate bursts
      for (let i = 0; i < 5; i++) {
        setTimeout(() => {
          launchBurst(
            canvas.width * (0.2 + Math.random() * 0.6),
            canvas.height * (0.1 + Math.random() * 0.4)
          );
        }, i * 200);
      }

      // Recurring bursts
      intervalRef.current = setInterval(() => {
        for (let i = 0; i < 2; i++) {
          launchBurst(
            canvas.width * (0.1 + Math.random() * 0.8),
            canvas.height * (0.05 + Math.random() * 0.45)
          );
        }
      }, 600);

      rafRef.current = requestAnimationFrame(animate);
    },
    stop() {
      activeRef.current = false;
      if (intervalRef.current) clearInterval(intervalRef.current);
    },
  }));

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);
    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(rafRef.current);
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: 50 }}
    />
  );
});

FireworksCanvas.displayName = "FireworksCanvas";
export default FireworksCanvas;
