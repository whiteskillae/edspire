"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface DitherWaveProps {
  className?: string;
}

const BAYER_4X4 = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
];

/**
 * Custom lightweight retro Bayer-dithered flowing wave background.
 * Subtle ambient texture designed to sit behind page sections cleanly.
 */
export function DitherWave({ className }: DitherWaveProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const cell = 6;
    let animId = 0;
    let cols = 0;
    let rows = 0;
    let width = 0;
    let height = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      width = parent.clientWidth;
      height = parent.clientHeight;
      cols = Math.ceil(width / cell);
      rows = Math.ceil(height / cell);
      canvas.width = Math.max(1, width);
      canvas.height = Math.max(1, height);
    };

    let lastFrame = 0;
    const render = (time: number) => {
      if (!reducedMotion && time - lastFrame < 50) {
        animId = requestAnimationFrame(render);
        return;
      }
      lastFrame = time;

      const t = time * 0.0007;
      const isDark = document.documentElement.classList.contains("dark");

      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = isDark
        ? "rgba(168, 217, 70, 0.14)"
        : "rgba(23, 23, 23, 0.065)";

      for (let y = 0; y < rows; y++) {
        const ny = y / rows;
        for (let x = 0; x < cols; x++) {
          const nx = x / cols;
          const wave =
            Math.sin(nx * 5.2 + t * 1.4 + Math.cos(ny * 3.4 - t)) * 0.5 + 0.5;
          const wave2 =
            Math.cos(ny * 6.5 - t * 0.9 + Math.sin(nx * 3.8 + t)) * 0.5 + 0.5;
          const intensity = wave * 0.55 + wave2 * 0.45;
          const threshold = (BAYER_4X4[y % 4][x % 4] + 0.5) / 16;

          if (intensity > threshold + 0.34) {
            ctx.fillRect(x * cell, y * cell, cell - 2, cell - 2);
          }
        }
      }

      if (!reducedMotion) {
        animId = requestAnimationFrame(render);
      }
    };

    resize();
    render(0);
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
