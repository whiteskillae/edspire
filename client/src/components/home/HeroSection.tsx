"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Clapperboard,
  Film,
  Layers,
  MapPin,
} from "lucide-react";
import { ACADEMY_INFO, COURSES } from "@/data/academy";

const SUPPORTING_POINTS = [
  { label: "Practical Learning", icon: Clapperboard },
  { label: "Project-Based Training", icon: Layers },
  { label: "Four Foundation Programmes", icon: Film },
  { label: "UAE-Based Academy", icon: MapPin },
];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-[var(--border)] bg-[#FAF9F6] studio-grid-bg">
      {/* Subtle architectural vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-gradient-to-b from-[#FFFFFF] via-[#FAF9F6]/70 to-transparent"
      />

      <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-6 sm:pt-16 lg:px-8 lg:pb-24 lg:pt-20">
        {/* Relay-inspired crisp centered hero copy block */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-white px-3.5 py-1.5 shadow-[0_1px_2px_rgba(17,18,20,0.04)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#B84226]" />
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#52555A]">
              {ACADEMY_INFO.eyebrow}
            </span>
          </div>

          <h1 className="mt-6 text-[clamp(2.35rem,5.4vw,4.35rem)] font-semibold leading-[1.06] tracking-[-0.035em] text-[#111214]">
            Turn Your Creativity{" "}
            <span className="text-[#52555A]">Into Real Skills.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-[16.5px] leading-[1.68] text-[#52555A] sm:text-[18px]">
            Discover practical, project-based training in filmmaking, visual
            effects, animation, video editing and cinematography. Learn creative
            skills through hands-on experiences and start building your creative
            journey.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/courses"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#111214] px-6 py-3.5 text-[14.5px] font-medium text-white shadow-[0_2px_8px_rgba(17,18,20,0.16)] transition-all hover:bg-[#23252A] focus-ring sm:w-auto"
            >
              Explore Courses
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/workshops/register"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[var(--border-strong)] bg-white px-6 py-3.5 text-[14.5px] font-medium text-[#111214] shadow-[0_1px_2px_rgba(17,18,20,0.04)] transition-all hover:bg-[#F3F1EC] focus-ring sm:w-auto"
            >
              Register for Workshop
              <span className="rounded-full bg-[#B84226]/10 px-2 py-0.5 font-mono text-[11px] font-medium text-[#B84226]">
                AED 100
              </span>
            </Link>
          </div>

          {/* Supporting info strip */}
          <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 text-[13px] font-medium text-[#52555A]">
            {SUPPORTING_POINTS.map(({ label, icon: Icon }) => (
              <li key={label} className="inline-flex items-center gap-1.5">
                <Icon className="h-3.5 w-3.5 text-[#767A82]" aria-hidden="true" />
                {label}
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Relay-inspired framed studio showcase window */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-12 max-w-6xl lg:mt-16"
        >
          <div className="overflow-hidden rounded-[20px] bg-white shadow-[var(--shadow-frame)]">
            {/* Subtle app/studio chrome bar */}
            <div className="flex items-center justify-between border-b border-[var(--border)] bg-[#F7F6F2] px-4 py-3 sm:px-5">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#D7D5CE]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#D7D5CE]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#D7D5CE]" />
                <span className="ml-3 font-mono text-[11px] text-[#767A82] hidden sm:inline">
                  EDSPIR Academy · Foundation Studio Overview
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-white px-2.5 py-0.5 font-mono text-[11px] text-[#52555A]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#0F5C48]" />
                  4 Tracks · 4 Weeks
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Primary focal studio photograph */}
              <div className="relative min-h-[300px] sm:min-h-[390px] lg:col-span-8 lg:min-h-[460px]">
                <Image
                  src="/images/hero-studio.jpg"
                  alt="Modern cinema camera mounted on a tripod inside a sunlit minimalist creative studio"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111214]/70 via-[#111214]/15 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7 text-white">
                  <div className="flex flex-wrap items-end justify-between gap-4">
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/75">
                        Learn. Create. Inspire.
                      </p>
                      <p className="mt-1.5 max-w-md text-[18px] font-medium leading-snug sm:text-[21px]">
                        Foundation-first creative education built around real
                        production workflows.
                      </p>
                    </div>
                    <Link
                      href="/workshops"
                      className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-4 py-2 text-[12.5px] font-medium text-[#111214] transition hover:bg-white"
                    >
                      View Workshop Agenda
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>

              {/* Clean Notion/Raycast-inspired programme switcher sidebar */}
              <div className="flex flex-col justify-between border-t border-[var(--border)] bg-white p-5 sm:p-6 lg:col-span-4 lg:border-l lg:border-t-0">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#767A82]">
                      Launch Catalogue
                    </span>
                    <span className="font-mono text-[11px] text-[#767A82]">
                      UAE
                    </span>
                  </div>
                  <div className="mt-4 divide-y divide-[var(--border)]">
                    {COURSES.map((course) => (
                      <Link
                        key={course.slug}
                        href={`/courses/${course.slug}`}
                        className="group flex items-start justify-between gap-3 py-3.5 transition-colors first:pt-1 last:pb-1"
                      >
                        <div className="min-w-0">
                          <p className="text-[14px] font-medium text-[#111214] group-hover:text-[#B84226] transition-colors">
                            {course.title}
                          </p>
                          <p className="mt-0.5 text-[12px] text-[#767A82]">
                            {course.level} · {course.duration}
                          </p>
                        </div>
                        <span className="shrink-0 rounded-md bg-[#F3F1EC] px-2 py-1 font-mono text-[11.5px] font-medium text-[#111214] group-hover:bg-[#111214] group-hover:text-white transition-colors">
                          AED {course.offerPriceAED.toLocaleString()}*
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="mt-6 rounded-xl border border-[var(--border)] bg-[#FAF9F6] p-4">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0F5C48]" />
                    <div className="text-[12.5px] leading-relaxed text-[#52555A]">
                      <span className="font-medium text-[#111214]">
                        Introductory Workshop: AED 100
                      </span>
                      <br />
                      Proposed 3-hour live session. Start date:{" "}
                      {ACADEMY_INFO.workshopStartNote}.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <p className="mt-3 text-center font-mono text-[11px] text-[#767A82]">
            *Proposed launch pricing subject to final academy confirmation.
            Editorial photography shown as visual direction preview.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
