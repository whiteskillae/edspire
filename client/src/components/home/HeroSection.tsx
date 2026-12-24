"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Check, Sparkles } from "lucide-react";
import { COURSES } from "@/data/academy";

export function HeroSection() {
  const [selectedSlug, setSelectedSlug] = useState(COURSES[0].slug);
  const selectedCourse =
    COURSES.find((c) => c.slug === selectedSlug) || COURSES[0];

  return (
    <section className="relative overflow-hidden bg-[var(--background)] pb-16 pt-12 sm:pt-16 lg:pb-24 lg:pt-20 dot-grid">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-gradient-to-b from-[var(--background)] via-[var(--background)]/80 to-transparent"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Centered sharp Geist hero headline */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--card)] px-3.5 py-1.5 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-[#a8d946]" />
            <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--muted-foreground)]">
              Creative Media &amp; Filmmaking Academy · UAE
            </span>
          </div>

          <h1 className="mt-6 text-[clamp(2.5rem,6vw,4.75rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-[var(--foreground)]">
            Turn Creativity
            <br />
            <span className="text-[var(--subtle)]">Into Real Skills</span>
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-[16.5px] leading-[1.65] text-[var(--muted-foreground)] sm:text-[18px]">
            Practical, project-based training in filmmaking, VFX, animation, video
            editing and cinematography. Start with our AED 100 live workshop.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/courses"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#171717] px-6 py-3.5 text-[14.5px] font-medium text-white transition-all hover:bg-black focus-ring sm:w-auto dark:bg-[#a8d946] dark:text-[#0a0a0a] dark:hover:bg-[#97c836]"
            >
              Explore courses
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/workshops/register"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--card)] px-6 py-3.5 text-[14.5px] font-medium text-[var(--foreground)] transition-colors hover:bg-[var(--surface-muted)] focus-ring sm:w-auto"
            >
              <span className="h-2 w-2 rounded-full bg-[#a8d946]" />
              Register for AED 100 workshop
            </Link>
          </div>
        </motion.div>

        {/* Signature 5-Card Interactive Bento Grid (inspired by rbp-saas-template) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-12 lg:mt-16"
        >
          {/* Bento 1 (7 cols) — Interactive Guided 4-Week Track Switcher */}
          <div className="md:col-span-7 rounded-3xl border border-[var(--border)] bg-[var(--card)] p-5 sm:p-6 shadow-[var(--soft-shadow)] flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--subtle)]">
                    Interactive Syllabus
                  </p>
                  <h3 className="mt-1 text-[20px] font-semibold tracking-[-0.02em] text-[var(--foreground)]">
                    Guided 4-Week Foundation Tracks
                  </h3>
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

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] pt-3.5 text-[12.5px] text-[var(--muted-foreground)]">
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5 text-[#a8d946]" />
                Outcome: {selectedCourse.finalOutcome}
              </span>
            </div>
          </div>

          {/* Bento 2 (5 cols) — Real-time Programme Pricing Bars */}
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
                            c.slug === selectedSlug ? "bg-[#a8d946]" : "bg-[#171717] dark:bg-white/70"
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
              *Proposed Christmas &amp; New Year launch pricing. Offer dates and
              terms pending final confirmation.
            </p>
          </div>

          {/* Bento 3 (3 cols) — Electric Lime Highlight Card */}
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

          {/* Bento 4 (3 cols) — Dark Obsidian Highlight Card */}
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

          {/* Bento 5 (6 cols) — Editorial Photography Strip */}
          <div className="md:col-span-6 rounded-3xl border border-[var(--border)] bg-[var(--card)] p-4 shadow-[var(--soft-shadow)] flex flex-col justify-between">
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
        </motion.div>
      </div>
    </section>
  );
}
