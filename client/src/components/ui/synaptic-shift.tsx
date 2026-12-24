"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface SynapticShiftProps {
  className?: string;
}

/**
 * High-craft visible "Synaptic Shift" neural tendrils background.
 * Designed specifically for a bright LIGHT theme with crisp lime + graphite
 * glowing filaments and pulsing nodes (with full dark mode support).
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
      width = parent.clientWidth || window.innerWidth;
      height = parent.clientHeight || window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const tendrils = Array.from({ length: 18 }, (_, i) => ({
      yBase: 0.06 + (i / 17) * 0.88,
      amp: 28 + (i % 5) * 16,
      freq: 0.0024 + (i % 4) * 0.0008,
      speed: 0.55 + (i % 5) * 0.16,
      phase: i * 0.82,
      variant: i % 3 === 0 ? "lime" : i % 3 === 1 ? "emerald" : "slate",
      width: i % 3 === 0 ? 2.2 : 1.35,
    }));

    const draw = (time: number) => {
      const t = time * 0.001;
      const isDark = document.documentElement.classList.contains("dark");

      ctx.clearRect(0, 0, width, height);

      // Clean luminous light-theme ambient wash
      const wash = ctx.createRadialGradient(
        width * 0.5,
        height * 0.48,
        30,
        width * 0.5,
        height * 0.5,
        Math.max(width, height) * 0.65
      );
      if (isDark) {
        wash.addColorStop(0, "rgba(168, 217, 70, 0.2)");
        wash.addColorStop(0.55, "rgba(168, 217, 70, 0.06)");
        wash.addColorStop(1, "rgba(10, 10, 10, 0)");
      } else {
        wash.addColorStop(0, "rgba(168, 217, 70, 0.28)");
        wash.addColorStop(0.42, "rgba(218, 240, 178, 0.36)");
        wash.addColorStop(0.75, "rgba(241, 245, 249, 0.3)");
        wash.addColorStop(1, "rgba(255, 255, 255, 0)");
      }
      ctx.fillStyle = wash;
      ctx.fillRect(0, 0, width, height);

      const step = 14;
      for (const tr of tendrils) {
        const y0 = tr.yBase * height;
        const shift = reducedMotion ? 0 : t * tr.speed;
        const pulse = reducedMotion
          ? 0.85
          : 0.65 + Math.sin(t * 1.3 + tr.phase) * 0.3;

        ctx.beginPath();
        for (let x = 0; x <= width + step; x += step) {
          const wave =
            Math.sin(x * tr.freq + shift + tr.phase) * tr.amp +
            Math.cos(x * tr.freq * 1.85 - shift * 0.72 + tr.phase) *
              (tr.amp * 0.38);
          const y = y0 + wave;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }

        ctx.lineWidth = tr.width;
        ctx.lineCap = "round";

        if (tr.variant === "lime") {
          ctx.strokeStyle = isDark
            ? `rgba(168, 217, 70, ${(0.72 * pulse).toFixed(3)})`
            : `rgba(116, 172, 18, ${(0.68 * pulse).toFixed(3)})`;
        } else if (tr.variant === "emerald") {
          ctx.strokeStyle = isDark
            ? `rgba(74, 222, 128, ${(0.38 * pulse).toFixed(3)})`
            : `rgba(16, 120, 82, ${(0.34 * pulse).toFixed(3)})`;
        } else {
          ctx.strokeStyle = isDark
            ? `rgba(255, 255, 255, ${(0.22 * pulse).toFixed(3)})`
            : `rgba(23, 23, 23, ${(0.22 * pulse).toFixed(3)})`;
        }
        ctx.stroke();

        // Glowing synaptic pulse nodes traveling across lime & emerald tendrils
        if (tr.variant === "lime" || tr.variant === "emerald") {
          const count = tr.variant === "lime" ? 3 : 2;
          for (let n = 0; n < count; n++) {
            const nx =
              (((n / count) + (reducedMotion ? 0.15 : t * 0.055 * tr.speed)) %
                1) *
              width;
            const ny =
              y0 +
              Math.sin(nx * tr.freq + shift + tr.phase) * tr.amp +
              Math.cos(nx * tr.freq * 1.85 - shift * 0.72 + tr.phase) *
                (tr.amp * 0.38);

            // Outer halo
            const halo = ctx.createRadialGradient(nx, ny, 1, nx, ny, 18);
            halo.addColorStop(
              0,
              tr.variant === "lime"
                ? "rgba(168, 217, 70, 0.55)"
                : "rgba(16, 185, 129, 0.38)"
            );
            halo.addColorStop(1, "rgba(168, 217, 70, 0)");
            ctx.fillStyle = halo;
            ctx.beginPath();
            ctx.arc(nx, ny, 18, 0, Math.PI * 2);
            ctx.fill();

            // Crisp core dot
            ctx.beginPath();
            ctx.arc(nx, ny, tr.variant === "lime" ? 3.5 : 2.6, 0, Math.PI * 2);
            ctx.fillStyle =
              tr.variant === "lime"
                ? isDark
                  ? "#a8d946"
                  : "#5c8f0e"
                : isDark
                  ? "#34d399"
                  : "#0f766e";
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
      className={cn("pointer-events-none absolute inset-0 z-0 h-full w-full", className)}
    />
  );
}
