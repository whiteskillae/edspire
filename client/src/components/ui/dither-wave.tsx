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
 * Clearly visible retro Bayer-dithered flowing wave background.
 * Uses viewport-fixed or container-sized crisp pixel cells with light/dark support.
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

    const cell = 8;
    let animId = 0;
    let width = 0;
    let height = 0;
    let cols = 0;
    let rows = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      width = parent?.clientWidth || window.innerWidth;
      height = parent?.clientHeight || window.innerHeight;
      cols = Math.ceil(width / cell);
      rows = Math.ceil(height / cell);
      canvas.width = Math.max(1, width);
      canvas.height = Math.max(1, height);
    };

    let last = 0;
    const render = (time: number) => {
      if (!reducedMotion && time - last < 45) {
        animId = requestAnimationFrame(render);
        return;
      }
      last = time;

      const t = time * 0.0009;
      const isDark = document.documentElement.classList.contains("dark");

      ctx.clearRect(0, 0, width, height);

      for (let y = 0; y < rows; y++) {
        const ny = y / Math.max(1, rows);
        for (let x = 0; x < cols; x++) {
          const nx = x / Math.max(1, cols);

          const w1 =
            Math.sin(nx * 6.5 + t * 1.6 + Math.cos(ny * 8.0 - t * 0.8)) * 0.5 +
            0.5;
          const w2 =
            Math.cos(ny * 10.0 - t * 1.1 + Math.sin(nx * 4.5 + t * 1.2)) * 0.5 +
            0.5;
          const val = w1 * 0.55 + w2 * 0.45;
          const threshold = (BAYER_4X4[y % 4][x % 4] + 0.5) / 16;

          if (val > threshold + 0.2) {
            if (val > 0.78) {
              ctx.fillStyle = isDark
                ? "rgba(168, 217, 70, 0.34)"
                : "rgba(132, 189, 28, 0.32)";
            } else {
              ctx.fillStyle = isDark
                ? "rgba(255, 255, 255, 0.12)"
                : "rgba(23, 23, 23, 0.14)";
            }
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
    const ro = new ResizeObserver(resize);
    if (canvas.parentElement) ro.observe(canvas.parentElement);
    window.addEventListener("resize", resize);

    return () => {
      cancelAnimationFrame(animId);
      ro.disconnect();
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
