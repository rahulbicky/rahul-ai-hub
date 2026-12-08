"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

/**
 * Realistic flowing neon-orange 3D perspective particle-wave background.
 * Renders a static frame when prefers-reduced-motion is enabled.
 */
export function ParticleWaveBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId = 0;
    let width = 0;
    let height = 0;
    let phase = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawWave = (t: number) => {
      ctx.clearRect(0, 0, width, height);

      const cols = width < 640 ? 34 : 62;
      const rows = width < 640 ? 14 : 20;
      const horizonY = height * 0.52;
      const spreadY = height * 0.54;

      for (let r = 0; r < rows; r++) {
        const depth = r / (rows - 1);
        const perspectiveScale = 0.55 + depth * 0.65;
        const rowYBase = horizonY + Math.pow(depth, 1.35) * spreadY;
        const rowAlpha = 0.05 + Math.pow(depth, 1.1) * 0.36;

        // Subtle connecting wave ribbon along every second row
        if (r % 2 === 0) {
          ctx.beginPath();
          for (let c = 0; c < cols; c++) {
            const u = c / (cols - 1);
            const x = (u - 0.5) * width * perspectiveScale + width * 0.5;
            const wave =
              Math.sin(u * 9.5 + t + r * 0.38) * (12 + depth * 18) +
              Math.cos(u * 5.2 - t * 0.75 + r * 0.22) * (8 + depth * 10);
            const y = rowYBase + wave;
            if (c === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.strokeStyle = `rgba(255, 121, 0, ${(rowAlpha * 0.28).toFixed(3)})`;
          ctx.lineWidth = 0.8 + depth * 0.5;
          ctx.stroke();
        }

        // Flowing particles along the wave
        for (let c = 0; c < cols; c++) {
          const u = c / (cols - 1);
          const x = (u - 0.5) * width * perspectiveScale + width * 0.5;
          const wave =
            Math.sin(u * 9.5 + t + r * 0.38) * (12 + depth * 18) +
            Math.cos(u * 5.2 - t * 0.75 + r * 0.22) * (8 + depth * 10);
          const y = rowYBase + wave;
          const crestBoost =
            0.5 + 0.5 * Math.sin(u * 9.5 + t + r * 0.38);
          const radius = 0.7 + depth * 1.45 + crestBoost * 0.45;
          const alpha = Math.min(0.65, rowAlpha + crestBoost * 0.14);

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
      drawWave(0);
    } else {
      const render = () => {
        phase += 0.013;
        drawWave(phase);
        animationFrameId = window.requestAnimationFrame(render);
      };
      animationFrameId = window.requestAnimationFrame(render);
    }

    return () => {
      window.removeEventListener("resize", resize);
      if (animationFrameId) {
        window.cancelAnimationFrame(animationFrameId);
      }
    };
  }, [shouldReduceMotion]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <div className="absolute -top-36 right-[-8%] h-[480px] w-[480px] rounded-full bg-[#FF7900]/10 blur-[150px]" />
      <div className="absolute bottom-[-160px] left-[-8%] h-[420px] w-[420px] rounded-full bg-[#FF7900]/8 blur-[150px]" />
      <canvas ref={canvasRef} className="h-full w-full opacity-80" />
    </div>
  );
}
