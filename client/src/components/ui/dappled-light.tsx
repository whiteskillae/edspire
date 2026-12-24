"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface DappledLightProps {
  className?: string;
}

/**
 * Custom lightweight organic dappled sunlight effect (soft swaying leaf shadows).
 * Respects light/dark theme and prefers-reduced-motion.
 */
export function DappledLight({ className }: DappledLightProps) {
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

    const blobs = Array.from({ length: 18 }, (_, i) => ({
      bx: (i % 6) / 5,
      by: Math.floor(i / 6) / 2.2,
      rx: 90 + (i % 5) * 42,
      ry: 55 + (i % 4) * 28,
      angle: (i * 0.65) % Math.PI,
      speed: 0.25 + (i % 4) * 0.08,
      phase: i * 1.15,
    }));

    const draw = (time: number) => {
      const t = time * 0.001;
      const isDark = document.documentElement.classList.contains("dark");

      ctx.clearRect(0, 0, width, height);

      // Warm diagonal sunlight wash
      const grad = ctx.createLinearGradient(0, 0, width * 0.85, height);
      if (isDark) {
        grad.addColorStop(0, "rgba(168, 217, 70, 0.08)");
        grad.addColorStop(0.55, "rgba(255, 255, 255, 0.02)");
        grad.addColorStop(1, "rgba(0, 0, 0, 0)");
      } else {
        grad.addColorStop(0, "rgba(244, 241, 224, 0.72)");
        grad.addColorStop(0.5, "rgba(255, 255, 255, 0.15)");
        grad.addColorStop(1, "rgba(232, 238, 222, 0.42)");
      }
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      // Soft swaying foliage silhouettes
      ctx.save();
      ctx.filter = "blur(34px)";
      for (const b of blobs) {
        const swayX = reducedMotion ? 0 : Math.sin(t * b.speed + b.phase) * 28;
        const swayY = reducedMotion
          ? 0
          : Math.cos(t * b.speed * 0.8 + b.phase) * 18;
        const rot =
          b.angle + (reducedMotion ? 0 : Math.sin(t * b.speed * 0.6 + b.phase) * 0.12);

        const cx = b.bx * width + swayX;
        const cy = b.by * height + swayY;

        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(rot);
        ctx.beginPath();
        ctx.ellipse(0, 0, b.rx, b.ry, 0, 0, Math.PI * 2);
        ctx.fillStyle = isDark
          ? "rgba(0, 0, 0, 0.45)"
          : "rgba(38, 52, 34, 0.085)";
        ctx.fill();
        ctx.restore();
      }
      ctx.restore();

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
