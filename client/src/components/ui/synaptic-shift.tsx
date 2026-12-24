"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface SynapticShiftProps {
  className?: string;
}

/**
 * Custom lightweight organic neural tendrils canvas ("Synaptic Shift").
 * Tuned specifically for a crisp LIGHT theme (with automatic dark mode support)
 * and respects prefers-reduced-motion.
 */
export function SynapticShift({ className }: SynapticShiftProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let animId = 0;
    let width = 0;
    let height = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      width = parent.clientWidth;
      height = parent.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const tendrils = Array.from({ length: 14 }, (_, i) => ({
      yBase: 0.1 + (i / 13) * 0.8,
      amp: 26 + (i % 5) * 14,
      freq: 0.0028 + (i % 4) * 0.0007,
      speed: 0.45 + (i % 5) * 0.14,
      phase: i * 0.9,
      lime: i % 3 === 0,
      width: 1.1 + (i % 3) * 0.55,
    }));

    const draw = (time: number) => {
      const t = time * 0.001;
      const isDark = document.documentElement.classList.contains("dark");

      ctx.clearRect(0, 0, width, height);

      // Soft bright radial glow behind the center hero headline
      const centerGlow = ctx.createRadialGradient(
        width * 0.5,
        height * 0.5,
        20,
        width * 0.5,
        height * 0.5,
        Math.max(width, height) * 0.55
      );
      if (isDark) {
        centerGlow.addColorStop(0, "rgba(168, 217, 70, 0.12)");
        centerGlow.addColorStop(0.55, "rgba(168, 217, 70, 0.03)");
        centerGlow.addColorStop(1, "rgba(10, 10, 10, 0)");
      } else {
        centerGlow.addColorStop(0, "rgba(168, 217, 70, 0.16)");
        centerGlow.addColorStop(0.45, "rgba(235, 245, 212, 0.22)");
        centerGlow.addColorStop(1, "rgba(255, 255, 255, 0)");
      }
      ctx.fillStyle = centerGlow;
      ctx.fillRect(0, 0, width, height);

      const step = 20;
      for (const tr of tendrils) {
        ctx.beginPath();
        const y0 = tr.yBase * height;

        for (let x = 0; x <= width + step; x += step) {
          const shift = reducedMotion ? 0 : t * tr.speed;
          const wave =
            Math.sin(x * tr.freq + shift + tr.phase) * tr.amp +
            Math.cos(x * tr.freq * 1.9 - shift * 0.7 + tr.phase) * (tr.amp * 0.35);
          const y = y0 + wave;

          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }

        const pulse = reducedMotion
          ? 0.55
          : 0.4 + Math.sin(t * 1.1 + tr.phase) * 0.25;

        ctx.lineWidth = tr.width;
        if (tr.lime) {
          ctx.strokeStyle = isDark
            ? `rgba(168, 217, 70, ${(0.34 * pulse).toFixed(3)})`
            : `rgba(128, 178, 32, ${(0.42 * pulse).toFixed(3)})`;
        } else {
          ctx.strokeStyle = isDark
            ? `rgba(255, 255, 255, ${(0.12 * pulse).toFixed(3)})`
            : `rgba(23, 23, 23, ${(0.11 * pulse).toFixed(3)})`;
        }
        ctx.stroke();

        // Subtle glowing synaptic nodes pulsing along each tendril
        if (tr.lime) {
          const nodeCount = 3;
          for (let n = 0; n < nodeCount; n++) {
            const nx =
              (((n / nodeCount) + (reducedMotion ? 0.1 : t * 0.045 * tr.speed)) %
                1) *
              width;
            const shift = reducedMotion ? 0 : t * tr.speed;
            const ny =
              y0 +
              Math.sin(nx * tr.freq + shift + tr.phase) * tr.amp +
              Math.cos(nx * tr.freq * 1.9 - shift * 0.7 + tr.phase) *
                (tr.amp * 0.35);

            ctx.beginPath();
            ctx.arc(nx, ny, 3.2, 0, Math.PI * 2);
            ctx.fillStyle = isDark
              ? "rgba(168, 217, 70, 0.7)"
              : "rgba(136, 189, 34, 0.65)";
            ctx.fill();

            ctx.beginPath();
            ctx.arc(nx, ny, 9, 0, Math.PI * 2);
            ctx.fillStyle = "rgba(168, 217, 70, 0.18)";
            ctx.fill();
          }
        }
      }

      if (!reducedMotion) {
        animId = requestAnimationFrame(draw);
      }
    };

    resize();
    draw(0);
    window.addEventListener("resize", resize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 h-full w-full", className)}
    />
  );
}
