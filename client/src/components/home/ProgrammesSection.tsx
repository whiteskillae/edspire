"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { COURSES } from "@/data/academy";

const FILTERS = ["All", "Digital Production", "Film Production"] as const;

export function ProgrammesSection() {
  const [filter, setFilter] = useState<string>("All");
  const visible =
    filter === "All" ? COURSES : COURSES.filter((c) => c.category === filter);

  return (
    <section id="programmes" className="border-t border-[var(--border)] bg-[var(--surface)]/70 backdrop-blur-[2px] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--subtle)]">
              Foundation Catalogue
            </p>
            <h2 className="mt-3 text-[clamp(2rem,3.8vw,3rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-[var(--foreground)]">
              Four practical programmes.
            </h2>
          </div>

          <div className="inline-flex rounded-full border border-[var(--border)] bg-[var(--card)] p-1">
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                className={`rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors focus-ring ${
                  filter === f
                    ? "bg-[#171717] text-white dark:bg-[#a8d946] dark:text-[#0a0a0a]"
                    : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {visible.map((course) => (
            <article
              key={course.slug}
              className="group overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--card)] shadow-[var(--soft-shadow)] flex flex-col"
            >
              <Link
                href={`/courses/${course.slug}`}
                className="relative block aspect-[16/9] w-full overflow-hidden bg-[var(--surface-muted)]"
              >
                <Image
                  src={course.image}
                  alt={course.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </Link>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between text-[12px] text-[var(--subtle)] font-mono">
                  <span>{course.category}</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" /> {course.duration}
                  </span>
                </div>
                <h3 className="mt-3 text-[22px] font-semibold tracking-[-0.02em] text-[var(--foreground)]">
                  {course.title}
                </h3>
                <p className="mt-2 text-[14.5px] leading-[1.6] text-[var(--muted-foreground)] flex-1">
                  {course.summary}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {course.tools.map((t) => (
                    <span
                      key={t}
                      className="rounded-md bg-[var(--surface-muted)] px-2.5 py-1 text-[11.5px] text-[var(--muted-foreground)]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-[var(--border)] pt-4">
                  <div>
                    <span className="text-[18px] font-semibold text-[var(--foreground)]">
                      AED {course.offerPriceAED.toLocaleString()}*
                    </span>
                    <span className="ml-2 text-[13px] text-[var(--subtle)] line-through">
                      AED {course.regularPriceAED.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <Link
                      href={`/courses/${course.slug}`}
                      className="rounded-full border border-[var(--border-strong)] px-3.5 py-2 text-[13px] font-medium text-[var(--foreground)] hover:bg-[var(--surface-muted)]"
                    >
                      Syllabus
                    </Link>
                    <Link
                      href={`/enrolment?course=${course.slug}`}
                      className="inline-flex items-center gap-1 rounded-full bg-[#171717] px-4 py-2 text-[13px] font-medium text-white hover:bg-black dark:bg-[#a8d946] dark:text-[#0a0a0a]"
                    >
                      Enrol <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
