"use client";

import Image from "next/image";
import Link from "next/link";
import { LayoutGroup, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { TextRotate } from "@/components/ui/text-rotate";
import Floating, { FloatingElement } from "@/components/ui/parallax-floating";
import { SynapticShift } from "@/components/ui/synaptic-shift";

const HERO_IMAGES = [
  {
    src: "/images/hero-flatlay.jpg",
    alt: "Brass cinema lens gears, matte film slate and color checker card on stone",
    className:
      "h-16 w-24 sm:h-20 sm:w-28 md:h-24 md:w-36 lg:h-28 lg:w-44 -rotate-[4deg]",
    pos: "top-[18%] left-[2%] md:top-[28%] md:left-[3%]",
    depth: 0.6,
  },
  {
    src: "/images/hero-bts.jpg",
    alt: "Filmmaker shooting through an anamorphic cinema camera with golden rim lighting",
    className:
      "h-24 w-36 sm:h-32 sm:w-48 md:h-40 md:w-56 lg:h-44 lg:w-64 -rotate-12",
    pos: "top-[3%] left-[9%] md:top-[6%] md:left-[12%]",
    depth: 1.0,
  },
  {
    src: "/images/hero-grading.jpg",
    alt: "Boutique color grading suite with trackballs and warm tungsten desk glow",
    className:
      "h-28 w-40 sm:h-36 sm:w-52 md:h-44 md:w-60 lg:h-48 lg:w-68 -rotate-[3deg]",
    pos: "bottom-[4%] left-[4%] md:bottom-[7%] md:left-[7%]",
    depth: 2.0,
  },
  {
    src: "/images/hero-vfx-3d.jpg",
    alt: "3D artist studio monitor displaying sculpted iridescent glass torus",
    className:
      "h-24 w-36 sm:h-32 sm:w-48 md:h-40 md:w-56 lg:h-44 lg:w-64 rotate-[7deg]",
    pos: "top-[4%] right-[3%] md:top-[6%] md:right-[6%]",
    depth: 1.4,
  },
  {
    src: "/images/hero-gimbal.jpg",
    alt: "Cinematographer silhouette holding a gimbal backlit by sunlit studio windows",
    className:
      "h-28 w-40 sm:h-40 sm:w-56 md:h-48 md:w-64 lg:h-52 lg:w-72 rotate-[10deg]",
    pos: "bottom-[3%] right-[3%] md:bottom-[7%] md:right-[6%]",
    depth: 1.1,
  },
];

export function HeroSection() {
  return (
    <section className="relative flex min-h-[calc(100vh-68px)] w-full flex-col items-center justify-center overflow-hidden bg-[var(--background)] px-4 py-24">
      {/* Subtle CSS ambient glow (zero GPU cost) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(circle_at_50%_48%,rgba(168,217,70,0.2)_0%,rgba(218,240,178,0.18)_36%,transparent_72%)] dark:bg-[radial-gradient(circle_at_50%_48%,rgba(168,217,70,0.14)_0%,transparent_65%)]"
      />

      {/* Optimized Synaptic Shift neural tendrils */}
      <SynapticShift className="z-0" />

      {/* Optimized mouse-parallax floating editorial photography via next/image */}
      <Floating sensitivity={-0.5} className="pointer-events-none z-10 h-full">
        {HERO_IMAGES.map((img, i) => (
          <FloatingElement key={img.src} depth={img.depth} className={img.pos}>
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.15 + i * 0.08, duration: 0.35 }}
              className={`relative overflow-hidden rounded-2xl border border-white/60 shadow-xl ${img.className}`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                priority={i < 3}
                sizes="(max-width: 768px) 160px, 288px"
                className="object-cover"
              />
            </motion.div>
          </FloatingElement>
        ))}
      </Floating>

      {/* Center copy */}
      <div className="relative z-20 mx-auto flex max-w-3xl flex-col items-center text-center">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--card)]/90 px-4 py-1.5 backdrop-blur-sm shadow-sm">
          <span className="h-2 w-2 rounded-full bg-[#a8d946]" />
          <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--muted-foreground)]">
            EDSPIR Academy · UAE Creative Media
          </span>
        </div>

        <h1 className="flex flex-col items-center justify-center text-center text-[clamp(2.6rem,6.5vw,5.4rem)] font-semibold leading-[1.04] tracking-[-0.04em] text-[var(--foreground)]">
          <span>Turn creativity</span>
          <LayoutGroup>
            <motion.span
              layout
              className="mt-1.5 flex flex-wrap items-center justify-center gap-x-3"
            >
              <motion.span
                layout
                transition={{ type: "spring", damping: 30, stiffness: 400 }}
              >
                into
              </motion.span>
              <TextRotate
                texts={[
                  "filmmaking",
                  "VFX & 3D",
                  "editing",
                  "cinema",
                  "direction",
                  "stories",
                ]}
                mainClassName="overflow-hidden rounded-2xl bg-[#a8d946] px-4 py-1 text-[#0a0a0a] shadow-lg"
                staggerDuration={0.025}
                staggerFrom="last"
                rotationInterval={2600}
                transition={{ type: "spring", damping: 30, stiffness: 400 }}
              />
            </motion.span>
          </LayoutGroup>
        </h1>

        <p className="mt-7 max-w-xl text-[16px] leading-[1.65] text-[var(--foreground)]/80 sm:text-[18px]">
          Practical, project-based training in filmmaking, visual effects,
          animation, video editing and cinematography.
        </p>

        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/courses"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#171717] px-7 py-3.5 text-[15px] font-medium text-white shadow-lg transition-transform hover:scale-[1.03] focus-ring sm:w-auto dark:bg-white dark:text-[#0a0a0a]"
          >
            Explore courses
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/workshops/register"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#a8d946] px-7 py-3.5 text-[15px] font-semibold text-[#0a0a0a] shadow-lg transition-transform hover:scale-[1.03] focus-ring sm:w-auto"
          >
            AED 100 workshop
          </Link>
        </div>
      </div>
    </section>
  );
}
