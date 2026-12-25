"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface SynapticShiftProps {
  className?: string;
}

/**
 * Optimized "Synaptic Shift" neural tendrils canvas.
 * Uses dpr=1, zero per-frame gradient allocations, ~30fps cap, and pauses
 * automatically via IntersectionObserver when scrolled offscreen.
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
    let visible = true;
    let width = 0;
    let height = 0;
    let last = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      width = parent.clientWidth || window.innerWidth;
      height = parent.clientHeight || window.innerHeight;
      canvas.width = Math.max(1, width);
      canvas.height = Math.max(1, height);
    };

    const tendrils = Array.from({ length: 11 }, (_, i) => ({
      yBase: 0.08 + (i / 10) * 0.84,
      amp: 26 + (i % 4) * 14,
      freq: 0.0025 + (i % 3) * 0.0008,
      speed: 0.5 + (i % 4) * 0.14,
      phase: i * 0.85,
      variant: i % 3 === 0 ? "lime" : i % 3 === 1 ? "emerald" : "slate",
      width: i % 3 === 0 ? 2 : 1.25,
    }));

    const draw = (time: number) => {
      if (!visible) {
        animId = 0;
        return;
      }
      if (!reducedMotion && time - last < 33) {
        animId = requestAnimationFrame(draw);
        return;
      }
      last = time;

      const t = time * 0.001;
      const isDark = document.documentElement.classList.contains("dark");

      ctx.clearRect(0, 0, width, height);

      const step = 28;
      for (const tr of tendrils) {
        const y0 = tr.yBase * height;
        const shift = reducedMotion ? 0 : t * tr.speed;
        const pulse = reducedMotion
          ? 0.8
          : 0.68 + Math.sin(t * 1.2 + tr.phase) * 0.25;

        ctx.beginPath();
        for (let x = 0; x <= width + step; x += step) {
          const y =
            y0 +
            Math.sin(x * tr.freq + shift + tr.phase) * tr.amp +
            Math.cos(x * tr.freq * 1.8 - shift * 0.7 + tr.phase) *
              (tr.amp * 0.32);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }

        ctx.lineWidth = tr.width;
        if (tr.variant === "lime") {
          ctx.strokeStyle = isDark
            ? `rgba(168, 217, 70, ${(0.62 * pulse).toFixed(2)})`
            : `rgba(116, 172, 18, ${(0.55 * pulse).toFixed(2)})`;
        } else if (tr.variant === "emerald") {
          ctx.strokeStyle = isDark
            ? `rgba(74, 222, 128, ${(0.3 * pulse).toFixed(2)})`
            : `rgba(16, 120, 82, ${(0.28 * pulse).toFixed(2)})`;
        } else {
          ctx.strokeStyle = isDark
            ? `rgba(255, 255, 255, ${(0.18 * pulse).toFixed(2)})`
            : `rgba(23, 23, 23, ${(0.18 * pulse).toFixed(2)})`;
        }
        ctx.stroke();

        // Lightweight glowing synaptic nodes (zero gradient allocation)
        if (tr.variant === "lime") {
          for (let n = 0; n < 2; n++) {
            const nx =
              (((n * 0.5) + (reducedMotion ? 0.15 : t * 0.05 * tr.speed)) % 1) *
              width;
            const ny =
              y0 +
              Math.sin(nx * tr.freq + shift + tr.phase) * tr.amp +
              Math.cos(nx * tr.freq * 1.8 - shift * 0.7 + tr.phase) *
                (tr.amp * 0.32);

            ctx.beginPath();
            ctx.arc(nx, ny, 10, 0, Math.PI * 2);
            ctx.fillStyle = "rgba(168, 217, 70, 0.22)";
            ctx.fill();

            ctx.beginPath();
            ctx.arc(nx, ny, 3.2, 0, Math.PI * 2);
            ctx.fillStyle = isDark ? "#a8d946" : "#5c8f0e";
            ctx.fill();
          }
        }
      }

      if (!reducedMotion) {
        animId = requestAnimationFrame(draw);
      }
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible && !animId && !reducedMotion) {
          animId = requestAnimationFrame(draw);
        }
      },
      { threshold: 0.01 }
    );

    resize();
    draw(0);
    io.observe(canvas);
    window.addEventListener("resize", resize, { passive: true });

    return () => {
      cancelAnimationFrame(animId);
      io.disconnect();
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 z-0 h-full w-full",
        className
      )}
    />
  );
}
