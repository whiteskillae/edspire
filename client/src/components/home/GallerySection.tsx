"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { COURSES } from "@/data/academy";

const FILTERS = ["All", "Digital Production", "Film Production"] as const;

export function GallerySection({ compact = false }: { compact?: boolean }) {
  const [filter, setFilter] = useState<string>("All");

  const items =
    filter === "All"
      ? COURSES
      : COURSES.filter((c) => c.category === filter);

  return (
    <section className="bg-[var(--background)] py-20 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <h2 className="text-[clamp(1.9rem,3.4vw,2.85rem)] font-medium leading-[1.08] tracking-[-0.03em] text-[var(--foreground)]">
              Find your starting point.
            </h2>
            <p className="mt-3 max-w-xl text-[16px] text-[var(--muted-foreground)]">
              Filter by creative discipline and explore each four-week syllabus,
              tools list and final project outcome.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                className={`rounded-full px-4 py-2 text-[13.5px] font-medium transition-colors focus-ring ${
                  filter === f
                    ? "bg-[var(--foreground)] text-[var(--background)]"
                    : "border border-[var(--border)] bg-[var(--ui-soft)] text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((course) => (
            <Link
              key={course.slug}
              href={`/courses/${course.slug}`}
              className="group flex flex-col overflow-hidden rounded-[24px] hairline-card p-3 transition-transform duration-200 hover:-translate-y-0.5 focus-ring"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[18px] bg-[var(--scene)]">
                <Image
                  src={course.image}
                  alt={course.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-3 pt-4">
                <div>
                  <div className="flex items-center justify-between text-[12px] text-[var(--muted-foreground)]">
                    <span>{course.category}</span>
                    <span>{course.duration}</span>
                  </div>
                  <h3 className="mt-2 text-[18px] font-medium tracking-[-0.02em] text-[var(--foreground)]">
                    {course.title}
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-relaxed text-[var(--muted-foreground)] line-clamp-2">
                    {course.summary}
                  </p>
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-[var(--border)] pt-3">
                  <span className="font-mono text-[13px] font-medium text-[var(--foreground)]">
                    AED {course.offerPriceAED.toLocaleString()}*
                  </span>
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[var(--ui-soft)] text-[var(--foreground)] group-hover:bg-[var(--foreground)] group-hover:text-[var(--background)] transition-colors">
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {compact && (
          <p className="mt-6 text-[12.5px] text-[var(--muted-foreground)]">
            *Proposed Christmas &amp; New Year launch pricing. Offer dates and
            final terms will be confirmed before enrolment opens.
          </p>
        )}
      </div>
    </section>
  );
}
