"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { COURSES } from "@/data/academy";

const HERO_SLIDES = [
  {
    id: "hero",
    label: "Studio",
    image: "/images/hero-studio.jpg",
    alt: "Minimalist cinema camera on tripod inside a sunlit studio",
    caption: "Practical filmmaking, taught in calm focused cohorts.",
  },
  {
    id: "vfx",
    label: "VFX & 3D",
    image: "/images/course-vfx.jpg",
    alt: "VFX workstation with geometric 3D wireframe scene",
    caption: "Compositing, motion graphics & introductory 3D.",
  },
  {
    id: "edit",
    label: "Editing",
    image: "/images/course-editing.jpg",
    alt: "Minimalist video editing desk with colour grading monitor",
    caption: "Pacing, sound cleanup, titles & colour grading.",
  },
  {
    id: "cine",
    label: "Camera",
    image: "/images/course-cinematography.jpg",
    alt: "Cinema prime lens set and softbox lighting in a soundstage",
    caption: "Exposure, prime lenses, framing & soft lighting.",
  },
];

export function HeroSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = HERO_SLIDES[activeIdx];

  return (
    <section className="bg-[var(--background)] pb-20 pt-10 lg:pb-28 lg:pt-14">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-12 px-6 lg:grid-cols-12 lg:gap-10 lg:px-10">
        {/* Left column — calm, authoritative Instrument Sans typography */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6 space-y-6"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-[var(--ui-accent)] px-3.5 py-1.5 text-[12.5px] font-medium text-[var(--ui-ink)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--ui-ink)]" />
            UAE Creative Media &amp; Filmmaking Academy
          </span>

          <h1 className="text-[clamp(2.5rem,5.4vw,4.5rem)] font-medium leading-[1.03] tracking-[-0.035em] text-[var(--foreground)]">
            Create.
            <br />
            Share. Refine.
            <br />
            <span className="text-[var(--muted-foreground)]">
              Real skills, together.
            </span>
          </h1>

          <p className="max-w-lg text-[17px] leading-[1.6] text-[var(--muted-foreground)]">
            Turn your creativity into real skills through practical, project-based
            training in filmmaking, VFX, animation, video editing and
            cinematography.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              href="/courses"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--foreground)] px-6 py-3.5 text-[14.5px] font-medium text-[var(--background)] transition-opacity hover:opacity-88 focus-ring"
            >
              Explore courses
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/workshops/register"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--canvas-surface)] px-6 py-3.5 text-[14.5px] font-medium text-[var(--ui-ink)] transition-opacity hover:opacity-88 focus-ring"
            >
              AED 100 workshop
            </Link>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-3 text-[13px] text-[var(--muted-foreground)]">
            <span>4 Foundation programmes</span>
            <span>·</span>
            <span>4 Weeks proposed</span>
            <span>·</span>
            <span>Beginner-friendly</span>
          </div>
        </motion.div>

        {/* Right column — rounded photography + interactive thumbnail switcher */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6 space-y-4"
        >
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[28px] bg-[var(--scene)]">
            <Image
              src={current.image}
              alt={current.alt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 48vw"
              className="object-cover transition-transform duration-700"
            />
            <div className="absolute inset-x-4 bottom-4 rounded-2xl bg-[var(--note)]/92 backdrop-blur-md px-4 py-3 border border-[var(--border)] flex items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="text-[12px] font-medium text-[var(--note-muted)]">
                  {current.label} · Preview
                </p>
                <p className="text-[13.5px] font-medium text-[var(--note-ink)] truncate">
                  {current.caption}
                </p>
              </div>
              <Link
                href={
                  activeIdx === 0
                    ? "/workshops"
                    : `/courses/${COURSES[activeIdx - 1]?.slug || "vfx-animation"}`
                }
                className="shrink-0 rounded-full bg-[var(--foreground)] px-3.5 py-1.5 text-[12px] font-medium text-[var(--background)] hover:opacity-85"
              >
                Explore
              </Link>
            </div>
          </div>

          {/* Interactive rounded thumbnail strip matching Sparkdesign preload pattern */}
          <div className="flex items-center gap-2.5 overflow-x-auto pb-1">
            {HERO_SLIDES.map((slide, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`group flex items-center gap-2.5 rounded-2xl p-1.5 pr-4 border transition-all shrink-0 focus-ring ${
                    active
                      ? "border-[var(--foreground)] bg-[var(--ui-card)] shadow-[var(--soft-shadow)]"
                      : "border-[var(--border)] bg-[var(--ui-soft)] opacity-75 hover:opacity-100"
                  }`}
                >
                  <span className="relative h-11 w-14 overflow-hidden rounded-xl bg-[var(--scene)]">
                    <Image
                      src={slide.image}
                      alt={slide.label}
                      fill
                      sizes="60px"
                      className="object-cover"
                    />
                  </span>
                  <span className="text-[13px] font-medium text-[var(--foreground)]">
                    {slide.label}
                  </span>
                </button>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
