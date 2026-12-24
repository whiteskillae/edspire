"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { LayoutGroup, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Check, Sparkles } from "lucide-react";
import { TextRotate } from "@/components/ui/text-rotate";
import Floating, { FloatingElement } from "@/components/ui/parallax-floating";
import { COURSES } from "@/data/academy";

const FLOATING_IMAGES = [
  {
    src: "/images/hero-studio.jpg",
    alt: "Minimalist cinema camera on tripod inside a sunlit studio",
  },
  {
    src: "/images/course-vfx.jpg",
    alt: "VFX workstation with geometric 3D wireframe scene",
  },
  {
    src: "/images/course-editing.jpg",
    alt: "Video editing desk with colour-calibrated monitor",
  },
  {
    src: "/images/course-cinematography.jpg",
    alt: "Cinema prime lenses and softbox lighting in a soundstage",
  },
  {
    src: "/images/course-direction.jpg",
    alt: "Film director clapperboard and storyboard sketches on stone table",
  },
];

export function HeroSection() {
  const [selectedSlug, setSelectedSlug] = useState(COURSES[0].slug);
  const selectedCourse =
    COURSES.find((c) => c.slug === selectedSlug) || COURSES[0];

  return (
    <>
      {/* @danielpetho LandingHero with TextRotate + mouse parallax Floating images */}
      <section className="relative flex min-h-[calc(100vh-68px)] w-full flex-col items-center justify-center overflow-hidden bg-[var(--background)] px-4 py-20 dot-grid">
        <Floating sensitivity={-0.5} className="pointer-events-none h-full">
          <FloatingElement
            depth={0.5}
            className="top-[14%] left-[2%] md:top-[22%] md:left-[4%]"
          >
            <motion.img
              src={FLOATING_IMAGES[0].src}
              alt={FLOATING_IMAGES[0].alt}
              className="h-14 w-20 sm:h-20 sm:w-28 md:h-24 md:w-36 lg:h-28 lg:w-40 object-cover -rotate-[3deg] rounded-2xl border border-[var(--border)] shadow-2xl transition-transform duration-200"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.35, duration: 0.45 }}
            />
          </FloatingElement>

          <FloatingElement
            depth={1}
            className="top-[3%] left-[10%] md:top-[6%] md:left-[12%]"
          >
            <motion.img
              src={FLOATING_IMAGES[1].src}
              alt={FLOATING_IMAGES[1].alt}
              className="h-24 w-36 sm:h-32 sm:w-44 md:h-36 md:w-52 lg:h-40 lg:w-56 object-cover -rotate-12 rounded-2xl border border-[var(--border)] shadow-2xl transition-transform duration-200"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5, duration: 0.45 }}
            />
          </FloatingElement>

          <FloatingElement
            depth={3}
            className="bottom-[4%] left-[4%] md:bottom-[8%] md:left-[7%]"
          >
            <motion.img
              src={FLOATING_IMAGES[2].src}
              alt={FLOATING_IMAGES[2].alt}
              className="h-24 w-32 sm:h-36 sm:w-44 md:h-40 md:w-56 lg:h-44 lg:w-60 object-cover -rotate-[4deg] rounded-2xl border border-[var(--border)] shadow-2xl transition-transform duration-200"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.65, duration: 0.45 }}
            />
          </FloatingElement>

          <FloatingElement
            depth={2}
            className="top-[4%] right-[4%] md:top-[6%] md:right-[7%]"
          >
            <motion.img
              src={FLOATING_IMAGES[3].src}
              alt={FLOATING_IMAGES[3].alt}
              className="h-24 w-32 sm:h-32 sm:w-44 md:h-40 md:w-52 lg:h-44 lg:w-56 object-cover rotate-[6deg] rounded-2xl border border-[var(--border)] shadow-2xl transition-transform duration-200"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8, duration: 0.45 }}
            />
          </FloatingElement>

          <FloatingElement
            depth={1}
            className="bottom-[3%] right-[4%] md:bottom-[8%] md:right-[6%]"
          >
            <motion.img
              src={FLOATING_IMAGES[4].src}
              alt={FLOATING_IMAGES[4].alt}
              className="h-28 w-36 sm:h-40 sm:w-52 md:h-44 md:w-60 lg:h-48 lg:w-64 object-cover rotate-[12deg] rounded-2xl border border-[var(--border)] shadow-2xl transition-transform duration-200"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.95, duration: 0.45 }}
            />
          </FloatingElement>
        </Floating>

        {/* Center copy & TextRotate headline */}
        <div className="relative z-20 mx-auto flex max-w-3xl flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--card)]/90 px-3.5 py-1.5 backdrop-blur-md shadow-sm"
          >
            <span className="h-2 w-2 rounded-full bg-[#a8d946]" />
            <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--muted-foreground)]">
              EDSPIR Academy · UAE Creative Media
            </span>
          </motion.div>

          <motion.h1
            className="flex flex-col items-center justify-center text-center text-[clamp(2.5rem,6.5vw,5.25rem)] font-semibold leading-[1.05] tracking-[-0.04em] text-[var(--foreground)]"
            animate={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 18 }}
            transition={{ duration: 0.35, ease: "easeOut", delay: 0.15 }}
          >
            <span>Make your craft</span>
            <LayoutGroup>
              <motion.span
                layout
                className="mt-1 flex flex-wrap items-center justify-center gap-x-3"
              >
                <motion.span
                  layout
                  transition={{ type: "spring", damping: 30, stiffness: 400 }}
                >
                  real in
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
            className="mt-7 max-w-xl text-[16px] leading-[1.65] text-[var(--muted-foreground)] sm:text-[18px] bg-[var(--background)]/75 backdrop-blur-sm rounded-2xl px-4 py-2"
            animate={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.35, ease: "easeOut", delay: 0.3 }}
          >
            Practical, project-based training in filmmaking, visual effects,
            animation, video editing and cinematography.
          </motion.p>

          <motion.div
            className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
            animate={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.35, ease: "easeOut", delay: 0.45 }}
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

      {/* Interactive 5-Card SaaS Bento Overview directly beneath the hero fold */}
      <section className="bg-[var(--background)] pb-20 pt-6 lg:pb-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
            {/* Bento 1 — Interactive Syllabus Switcher */}
            <div className="md:col-span-7 rounded-3xl border border-[var(--border)] bg-[var(--card)] p-5 sm:p-6 shadow-[var(--soft-shadow)] flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--subtle)]">
                      Interactive Syllabus
                    </p>
                    <h2 className="mt-1 text-[20px] font-semibold tracking-[-0.02em] text-[var(--foreground)]">
                      Guided 4-Week Foundation Tracks
                    </h2>
                  </div>
                  <Link
                    href={`/courses/${selectedCourse.slug}`}
                    className="inline-flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-[12px] font-medium text-[var(--foreground)] hover:bg-[var(--surface-muted)]"
                  >
                    Full syllabus <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {COURSES.map((c) => (
                    <button
                      key={c.slug}
                      type="button"
                      onClick={() => setSelectedSlug(c.slug)}
                      className={`rounded-full px-3 py-1.5 text-[12.5px] font-medium transition-colors focus-ring ${
                        c.slug === selectedSlug
                          ? "bg-[#171717] text-white dark:bg-[#a8d946] dark:text-[#0a0a0a]"
                          : "bg-[var(--surface-muted)] text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                      }`}
                    >
                      {c.shortTitle}
                    </button>
                  ))}
                </div>

                <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {selectedCourse.curriculum.map((w) => (
                    <div
                      key={w.week}
                      className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-3.5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-[var(--subtle)]">
                          Week 0{w.week}
                        </span>
                        <span className="h-1.5 w-1.5 rounded-full bg-[#a8d946]" />
                      </div>
                      <p className="mt-1.5 text-[13.5px] font-semibold text-[var(--foreground)]">
                        {w.title}
                      </p>
                      <p className="mt-1 text-[12px] leading-relaxed text-[var(--muted-foreground)] line-clamp-2">
                        {w.summary}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-4 border-t border-[var(--border)] pt-3.5 text-[12.5px] text-[var(--muted-foreground)]">
                <span className="inline-flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-[#a8d946]" />
                  Outcome: {selectedCourse.finalOutcome}
                </span>
              </div>
            </div>

            {/* Bento 2 — Proposed Launch Offer Comparison */}
            <div className="md:col-span-5 rounded-3xl border border-[var(--border)] bg-[var(--card)] p-5 sm:p-6 shadow-[var(--soft-shadow)] flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between">
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--subtle)]">
                    Launch Offer Comparison
                  </p>
                  <span className="rounded-full bg-[#a8d946]/25 px-2.5 py-0.5 font-mono text-[10.5px] font-medium text-[#171717] dark:text-[#a8d946]">
                    AED*
                  </span>
                </div>
                <h3 className="mt-1 text-[20px] font-semibold tracking-[-0.02em] text-[var(--foreground)]">
                  Proposed Launch Pricing
                </h3>

                <div className="mt-5 space-y-3.5">
                  {COURSES.map((c) => {
                    const pct = Math.round((c.offerPriceAED / c.regularPriceAED) * 100);
                    return (
                      <button
                        key={c.slug}
                        type="button"
                        onClick={() => setSelectedSlug(c.slug)}
                        className="block w-full text-left group focus-ring rounded-xl"
                      >
                        <div className="flex items-center justify-between text-[13px]">
                          <span className="font-medium text-[var(--foreground)] group-hover:underline">
                            {c.shortTitle}
                          </span>
                          <span className="font-mono text-[12px]">
                            <strong className="text-[var(--foreground)]">
                              AED {c.offerPriceAED.toLocaleString()}
                            </strong>{" "}
                            <span className="text-[var(--subtle)] line-through">
                              {c.regularPriceAED.toLocaleString()}
                            </span>
                          </span>
                        </div>
                        <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[var(--surface-muted)]">
                          <div
                            className={`h-full rounded-full transition-all duration-500 ${
                              c.slug === selectedSlug
                                ? "bg-[#a8d946]"
                                : "bg-[#171717] dark:bg-white/70"
                            }`}
                            style={{ width: `${Math.max(22, pct)}%` }}
                          />
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <p className="mt-5 text-[11.5px] text-[var(--subtle)]">
                *Proposed Christmas &amp; New Year launch pricing pending final
                confirmation.
              </p>
            </div>

            {/* Bento 3 — Electric Lime Workshop Card */}
            <Link
              href="/workshops/register"
              className="md:col-span-3 rounded-3xl bg-[#a8d946] p-6 text-[#0a0a0a] flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5 focus-ring"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#0a0a0a]/70">
                  Entry Workshop
                </span>
                <Sparkles className="h-4 w-4 text-[#0a0a0a]" />
              </div>
              <div className="mt-6">
                <p className="text-[42px] font-semibold leading-none tracking-[-0.04em]">
                  AED 100
                </p>
                <p className="mt-2 text-[14px] font-medium text-[#0a0a0a]/80">
                  Proposed 3-hour live intro session
                </p>
              </div>
            </Link>

            {/* Bento 4 — Obsidian Track Card */}
            <div className="md:col-span-3 rounded-3xl bg-[#171717] p-6 text-white flex flex-col justify-between">
              <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-white/55">
                Catalogue
              </span>
              <div className="mt-6">
                <p className="text-[42px] font-semibold leading-none tracking-[-0.04em]">
                  4<span className="text-[#a8d946]">×</span>4w
                </p>
                <p className="mt-2 text-[14px] text-white/75">
                  Four foundation tracks, proposed 4 weeks each
                </p>
              </div>
            </div>

            {/* Bento 5 — Photography Strip */}
            <div className="md:col-span-6 rounded-3xl border border-[var(--border)] bg-[var(--card)] p-4 shadow-[var(--soft-shadow)]">
              <div className="grid grid-cols-4 gap-2.5 h-full min-h-[140px]">
                {COURSES.map((c) => (
                  <Link
                    key={c.slug}
                    href={`/courses/${c.slug}`}
                    className="group relative overflow-hidden rounded-2xl bg-[var(--surface-muted)]"
                    title={c.title}
                  >
                    <Image
                      src={c.image}
                      alt={c.imageAlt}
                      fill
                      sizes="(max-width: 768px) 25vw, 15vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end p-2.5">
                      <span className="text-[11px] font-medium text-white leading-tight truncate">
                        {c.shortTitle}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
