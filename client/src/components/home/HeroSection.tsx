"use client";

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
  },
  {
    src: "/images/hero-bts.jpg",
    alt: "Filmmaker shooting through an anamorphic cinema camera with golden rim lighting",
  },
  {
    src: "/images/hero-grading.jpg",
    alt: "Boutique color grading suite with trackballs and warm tungsten desk glow",
  },
  {
    src: "/images/hero-vfx-3d.jpg",
    alt: "3D artist studio monitor displaying sculpted iridescent glass torus",
  },
  {
    src: "/images/hero-gimbal.jpg",
    alt: "Cinematographer silhouette holding a gimbal backlit by sunlit studio windows",
  },
];

export function HeroSection() {
  return (
    <section className="relative flex min-h-[calc(100vh-68px)] w-full flex-col items-center justify-center overflow-hidden bg-[var(--background)] px-4 py-24">
      {/* Light-theme Synaptic Shift neural tendrils background */}
      <SynapticShift />

      {/* Mouse-parallax floating editorial photography */}
      <Floating sensitivity={-0.55} className="pointer-events-none h-full">
        <FloatingElement
          depth={0.6}
          className="top-[18%] left-[2%] md:top-[28%] md:left-[3%]"
        >
          <motion.img
            src={HERO_IMAGES[0].src}
            alt={HERO_IMAGES[0].alt}
            className="h-16 w-24 sm:h-20 sm:w-28 md:h-24 md:w-36 lg:h-28 lg:w-44 object-cover -rotate-[4deg] rounded-2xl border border-white/50 shadow-[0_24px_48px_-14px_rgba(0,0,0,0.28)]"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.35, duration: 0.45 }}
          />
        </FloatingElement>

        <FloatingElement
          depth={1.1}
          className="top-[3%] left-[9%] md:top-[6%] md:left-[12%]"
        >
          <motion.img
            src={HERO_IMAGES[1].src}
            alt={HERO_IMAGES[1].alt}
            className="h-24 w-36 sm:h-32 sm:w-48 md:h-40 md:w-56 lg:h-44 lg:w-64 object-cover -rotate-12 rounded-2xl border border-white/50 shadow-[0_28px_56px_-16px_rgba(0,0,0,0.34)]"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.45 }}
          />
        </FloatingElement>

        <FloatingElement
          depth={2.8}
          className="bottom-[4%] left-[4%] md:bottom-[7%] md:left-[7%]"
        >
          <motion.img
            src={HERO_IMAGES[2].src}
            alt={HERO_IMAGES[2].alt}
            className="h-28 w-40 sm:h-36 sm:w-52 md:h-44 md:w-60 lg:h-48 lg:w-68 object-cover -rotate-[3deg] rounded-2xl border border-white/50 shadow-[0_28px_56px_-16px_rgba(0,0,0,0.34)]"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.65, duration: 0.45 }}
          />
        </FloatingElement>

        <FloatingElement
          depth={1.8}
          className="top-[4%] right-[3%] md:top-[6%] md:right-[6%]"
        >
          <motion.img
            src={HERO_IMAGES[3].src}
            alt={HERO_IMAGES[3].alt}
            className="h-24 w-36 sm:h-32 sm:w-48 md:h-40 md:w-56 lg:h-44 lg:w-64 object-cover rotate-[7deg] rounded-2xl border border-white/50 shadow-[0_28px_56px_-16px_rgba(0,0,0,0.34)]"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8, duration: 0.45 }}
          />
        </FloatingElement>

        <FloatingElement
          depth={1.2}
          className="bottom-[3%] right-[3%] md:bottom-[7%] md:right-[6%]"
        >
          <motion.img
            src={HERO_IMAGES[4].src}
            alt={HERO_IMAGES[4].alt}
            className="h-28 w-40 sm:h-40 sm:w-56 md:h-48 md:w-64 lg:h-52 lg:w-72 object-cover rotate-[10deg] rounded-2xl border border-white/50 shadow-[0_28px_56px_-16px_rgba(0,0,0,0.34)]"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.95, duration: 0.45 }}
          />
        </FloatingElement>
      </Floating>

      {/* Center copy */}
      <div className="relative z-20 mx-auto flex max-w-3xl flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--card)]/90 px-4 py-1.5 backdrop-blur-md shadow-sm"
        >
          <span className="h-2 w-2 rounded-full bg-[#a8d946]" />
          <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--muted-foreground)]">
            EDSPIR Academy · UAE Creative Media
          </span>
        </motion.div>

        <motion.h1
          className="flex flex-col items-center justify-center text-center text-[clamp(2.6rem,6.5vw,5.4rem)] font-semibold leading-[1.04] tracking-[-0.04em] text-[var(--foreground)]"
          animate={{ opacity: 1, y: 0 }}
          initial={{ opacity: 0, y: 18 }}
          transition={{ duration: 0.35, ease: "easeOut", delay: 0.12 }}
        >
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
        </motion.h1>

        <motion.p
          className="mt-7 max-w-xl rounded-2xl bg-[var(--background)]/75 px-4 py-2 text-[16px] leading-[1.65] text-[var(--muted-foreground)] backdrop-blur-sm sm:text-[18px]"
          animate={{ opacity: 1, y: 0 }}
          initial={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.35, ease: "easeOut", delay: 0.28 }}
        >
          Practical, project-based training in filmmaking, visual effects,
          animation, video editing and cinematography.
        </motion.p>

        <motion.div
          className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
          animate={{ opacity: 1, y: 0 }}
          initial={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.35, ease: "easeOut", delay: 0.42 }}
        >
          <Link
            href="/courses"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#171717] px-7 py-3.5 text-[15px] font-medium text-white shadow-xl transition-transform hover:scale-[1.03] focus-ring sm:w-auto dark:bg-white dark:text-[#0a0a0a]"
          >
            Explore courses
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/workshops/register"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#a8d946] px-7 py-3.5 text-[15px] font-semibold text-[#0a0a0a] shadow-xl transition-transform hover:scale-[1.03] focus-ring sm:w-auto"
          >
            AED 100 workshop
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
