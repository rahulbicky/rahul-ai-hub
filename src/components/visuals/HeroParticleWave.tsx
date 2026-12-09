"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

/**
 * Subtle animated neon-orange particle wave scoped to the lower hero portrait area.
 */
export function HeroParticleWave() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;
    let phase = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width || 600;
      height = rect.height || 200;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, width, height);

      const cols = width < 420 ? 34 : 54;
      const rows = 12;

      for (let r = 0; r < rows; r++) {
        const depth = r / (rows - 1);
        const yBase = height * 0.25 + depth * height * 0.68;
        const alphaBase = 0.08 + depth * 0.38;

        for (let c = 0; c < cols; c++) {
          const u = c / (cols - 1);
          const x = u * width;
          const wave =
            Math.sin(u * 8.5 + t + r * 0.38) * (10 + depth * 12) +
            Math.cos(u * 4.5 - t * 0.7 + r * 0.25) * 6;
          const y = yBase + wave;

          // Fade edges horizontally so there are no hard canvas borders
          const edgeFade = Math.sin(u * Math.PI);
          const alpha = alphaBase * edgeFade;
          const radius = 0.75 + depth * 1.25;

          ctx.beginPath();
          ctx.arc(x, y, radius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 121, 0, ${alpha.toFixed(3)})`;
          ctx.fill();
        }
      }
    };

    resize();
    window.addEventListener("resize", resize);

    if (shouldReduceMotion) {
      draw(0);
    } else {
      const loop = () => {
        phase += 0.015;
        draw(phase);
        rafId = window.requestAnimationFrame(loop);
      };
      rafId = window.requestAnimationFrame(loop);
    }

    return () => {
      window.removeEventListener("resize", resize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [shouldReduceMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none h-full w-full select-none"
    />
  );
}
