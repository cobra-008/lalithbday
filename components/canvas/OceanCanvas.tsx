"use client";
import { useEffect, useRef } from "react";

// ============================================================
// Photorealistic bioluminescent ocean canvas
// Layered waves + glowing particle foam + deep light shafts
// ============================================================

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  brightness: number;
  hue: number;
}

export default function OceanCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);
  const particlesRef = useRef<Particle[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      // Reinit particles on resize
      initParticles();
    };

    const initParticles = () => {
      const w = canvas.width;
      const h = canvas.height;
      const count = Math.min(Math.floor(w / 8), 120);
      particlesRef.current = Array.from({ length: count }, (_, i) => createParticle(w, h, i / count));
    };

    const createParticle = (w: number, h: number, phase?: number): Particle => {
      const x = Math.random() * w;
      const waveY = h * 0.72 + Math.sin(x * 0.012) * h * 0.018;
      return {
        x,
        y: waveY + (Math.random() - 0.5) * 10,
        vx: (Math.random() - 0.5) * 0.4,
        vy: -(Math.random() * 0.8 + 0.2),
        life: phase !== undefined ? Math.random() * 120 : 0,
        maxLife: 80 + Math.random() * 100,
        size: Math.random() * 2.5 + 0.5,
        brightness: Math.random() * 0.5 + 0.5,
        hue: 170 + Math.random() * 60, // cyan-teal range
      };
    };

    resize();
    window.addEventListener("resize", resize);

    const drawWave = (
      t: number,
      phaseOffset: number,
      speed: number,
      amplitude: number,
      freq: number,
      yBase: number,
      r: number, g: number, b: number,
      alpha: number,
      glowBlur: number,
      glowAlpha: number
    ) => {
      const w = canvas.width;
      const h = canvas.height;

      ctx.beginPath();
      ctx.moveTo(0, h);

      for (let x = 0; x <= w + 2; x += 2) {
        const y =
          yBase +
          Math.sin(x * freq + t * speed + phaseOffset) * amplitude +
          Math.sin(x * freq * 1.7 + t * speed * 0.8 + phaseOffset + 1) * amplitude * 0.45 +
          Math.sin(x * freq * 0.4 + t * speed * 1.2 + phaseOffset + 2.5) * amplitude * 0.25;
        ctx.lineTo(x, y);
      }

      ctx.lineTo(w, h);
      ctx.closePath();

      const grad = ctx.createLinearGradient(0, yBase - amplitude * 2.5, 0, h);
      grad.addColorStop(0, `rgba(${r},${g},${b},${alpha * 0.5})`);
      grad.addColorStop(0.35, `rgba(${r},${g},${b},${alpha})`);
      grad.addColorStop(0.75, `rgba(${r},${g},${b},${alpha * 0.7})`);
      grad.addColorStop(1, `rgba(${r},${g},${b},${alpha * 0.15})`);

      ctx.fillStyle = grad;
      ctx.shadowBlur = glowBlur;
      ctx.shadowColor = `rgba(${r},${g},${b},${glowAlpha})`;
      ctx.fill();
      ctx.shadowBlur = 0;
    };

    const drawWaveCrest = (
      t: number,
      phaseOffset: number,
      speed: number,
      amplitude: number,
      freq: number,
      yBase: number,
      r: number, g: number, b: number
    ) => {
      const w = canvas.width;
      ctx.beginPath();
      ctx.lineWidth = 1.8;
      for (let x = 0; x <= w; x += 2) {
        const y =
          yBase +
          Math.sin(x * freq + t * speed + phaseOffset) * amplitude +
          Math.sin(x * freq * 1.7 + t * speed * 0.8 + phaseOffset + 1) * amplitude * 0.45;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = `rgba(${r},${g},${b},0.55)`;
      ctx.shadowBlur = 18;
      ctx.shadowColor = `rgba(${r},${g},${b},0.9)`;
      ctx.stroke();
      ctx.shadowBlur = 0;
    };

    const drawDepthShafts = (t: number, w: number, h: number) => {
      // Subtle god-ray style light shafts in the water
      for (let i = 0; i < 4; i++) {
        const cx = (w * 0.2) + i * w * 0.2 + Math.sin(t * 0.15 + i) * w * 0.04;
        const grad = ctx.createLinearGradient(cx - 30, h * 0.65, cx + 30, h);
        grad.addColorStop(0, `rgba(0,200,200,${0.04 + Math.sin(t * 0.3 + i) * 0.02})`);
        grad.addColorStop(1, "rgba(0,200,200,0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(cx - 25, h * 0.65);
        ctx.lineTo(cx + 25, h * 0.65);
        ctx.lineTo(cx + 60, h);
        ctx.lineTo(cx - 60, h);
        ctx.closePath();
        ctx.fill();
      }
    };

    const drawMoonReflection = (w: number, h: number, t: number) => {
      const cx = w / 2;
      // shimmering vertical streak
      for (let i = 0; i < 3; i++) {
        const refGrad = ctx.createRadialGradient(
          cx + Math.sin(t * 0.5 + i) * 8, h * (0.58 + i * 0.03), 0,
          cx, h * (0.58 + i * 0.03), w * 0.08
        );
        refGrad.addColorStop(0, `rgba(200,230,255,${0.06 - i * 0.015})`);
        refGrad.addColorStop(1, "rgba(200,230,255,0)");
        ctx.fillStyle = refGrad;
        ctx.fillRect(0, 0, w, h);
      }
    };

    const updateParticles = (t: number, w: number, h: number) => {
      const particles = particlesRef.current;
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.life++;
        if (p.life > p.maxLife) {
          particles[i] = createParticle(w, h);
          continue;
        }
        p.x += p.vx + Math.sin(t * 1.5 + p.x * 0.01) * 0.15;
        p.y += p.vy;
        p.vy *= 0.99; // gravity slowdown
        p.vx *= 0.995;
      }
    };

    const drawParticles = (t: number) => {
      const particles = particlesRef.current;
      for (const p of particles) {
        const lifeRatio = p.life / p.maxLife;
        // Fade in fast, fade out slow
        const alpha = lifeRatio < 0.15
          ? lifeRatio / 0.15
          : lifeRatio > 0.7
          ? (1 - lifeRatio) / 0.3
          : 1;

        const pulse = 0.7 + Math.sin(t * 3 + p.x * 0.05) * 0.3;
        const finalAlpha = alpha * p.brightness * pulse;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);

        // Core bright dot
        ctx.fillStyle = `hsla(${p.hue},100%,80%,${finalAlpha})`;
        ctx.shadowBlur = 8 + p.size * 3;
        ctx.shadowColor = `hsla(${p.hue},100%,70%,${finalAlpha * 0.8})`;
        ctx.fill();
        ctx.shadowBlur = 0;

        // Outer halo
        const haloGrad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 5);
        haloGrad.addColorStop(0, `hsla(${p.hue},100%,75%,${finalAlpha * 0.3})`);
        haloGrad.addColorStop(1, `hsla(${p.hue},100%,60%,0)`);
        ctx.fillStyle = haloGrad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 5, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const drawBeach = (h: number, w: number) => {
      ctx.beginPath();
      ctx.moveTo(0, h * 0.72);
      ctx.bezierCurveTo(w * 0.12, h * 0.67, w * 0.32, h * 0.64, w * 0.5, h * 0.66);
      ctx.bezierCurveTo(w * 0.68, h * 0.68, w * 0.88, h * 0.65, w, h * 0.69);
      ctx.lineTo(w, h);
      ctx.lineTo(0, h);
      ctx.closePath();
      ctx.fillStyle = "rgba(4, 7, 18, 0.95)";
      ctx.fill();
    };

    const draw = (timestamp: number) => {
      const t = timestamp / 1000;
      const w = canvas.width;
      const h = canvas.height;

      ctx.clearRect(0, 0, w, h);

      // Deep ocean gradient background
      const bgGrad = ctx.createLinearGradient(0, 0, 0, h);
      bgGrad.addColorStop(0, "#010610");
      bgGrad.addColorStop(0.30, "#020c22");
      bgGrad.addColorStop(0.55, "#041230");
      bgGrad.addColorStop(0.80, "#061840");
      bgGrad.addColorStop(1, "#0a1f4a");
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, w, h);

      // Subtle starfield in upper sky
      for (let i = 0; i < 40; i++) {
        const sx = (i * 173.1 % w);
        const sy = (i * 97.3 % (h * 0.45));
        const sa = 0.15 + (Math.sin(t * 0.5 + i * 1.7) * 0.5 + 0.5) * 0.3;
        ctx.beginPath();
        ctx.arc(sx, sy, 0.8, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(200,220,255,${sa})`;
        ctx.fill();
      }

      // Moon reflection shimmer
      drawMoonReflection(w, h, t);

      // Depth light shafts
      drawDepthShafts(t, w, h);

      // Wave 1 — deep teal, slow
      drawWave(t, 0, 0.45, h * 0.042, 0.006, h * 0.73, 0, 180, 160, 0.22, 28, 0.5);
      // Wave 2 — cyan mid
      drawWave(t, 1.2, 0.65, h * 0.038, 0.009, h * 0.775, 0, 190, 220, 0.30, 40, 0.7);
      // Wave 3 — bright front
      drawWave(t, 2.5, 0.85, h * 0.030, 0.013, h * 0.82, 60, 225, 255, 0.38, 55, 0.9);

      // Wave crests (glowing lines)
      drawWaveCrest(t, 0, 0.45, h * 0.042, 0.006, h * 0.73, 0, 200, 180);
      drawWaveCrest(t, 1.2, 0.65, h * 0.038, 0.009, h * 0.775, 0, 210, 240);
      drawWaveCrest(t, 2.5, 0.85, h * 0.030, 0.013, h * 0.82, 80, 240, 255);

      // Beach silhouette
      drawBeach(h, w);

      // Bioluminescent foam at shoreline — secondary bright crest
      ctx.shadowBlur = 22;
      ctx.shadowColor = "rgba(100,245,255,0.95)";
      ctx.strokeStyle = "rgba(150,255,255,0.38)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      for (let x = 0; x <= w; x += 2) {
        const y =
          h * 0.683 +
          Math.sin(x * 0.013 + t * 0.85 + 2) * h * 0.014 +
          Math.sin(x * 0.022 + t * 1.1) * h * 0.007 +
          Math.sin(x * 0.007 + t * 0.6) * h * 0.01;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.shadowBlur = 0;

      // Update + draw bioluminescent particles
      updateParticles(t, w, h);
      drawParticles(t);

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
      className="fixed inset-0 w-full h-full"
      style={{ zIndex: 0 }}
    />
  );
}
