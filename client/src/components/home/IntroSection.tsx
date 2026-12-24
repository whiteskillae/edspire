"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const TABS = [
  {
    id: "beginners",
    label: "Beginners & Students",
    heading: "For every creative mind.",
    body: "No advanced software experience required. Learn camera basics, timelines, compositing and storytelling from the ground up with guided exercises.",
    points: [
      "Step-by-step orientation in Week 1",
      "Small practical assignments every week",
      "Complete one portfolio-ready project outcome",
    ],
    image: "/images/course-direction.jpg",
    ctaLabel: "Explore foundation tracks",
    ctaHref: "/courses",
  },
  {
    id: "creators",
    label: "Creators & Freelancers",
    heading: "Sharper workflows, cleaner output.",
    body: "Bring structure to your content production—from pre-production shot lists and lighting choices to pacing, audio cleanup and colour grading.",
    points: [
      "Hands-on orientation across editing & VFX tools",
      "Practical cinematography & directing workflows",
      "Affordable AED 100 live preview workshop",
    ],
    image: "/images/course-editing.jpg",
    ctaLabel: "Book the AED 100 workshop",
    ctaHref: "/workshops/register",
  },
];

export function IntroSection() {
  const [active, setActive] = useState(TABS[0].id);
  const tab = TABS.find((t) => t.id === active) || TABS[0];

  return (
    <section className="bg-[var(--background)] py-20 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <h2 className="text-[clamp(1.9rem,3.4vw,2.85rem)] font-medium leading-[1.1] tracking-[-0.03em] text-[var(--foreground)]">
            {tab.heading}
          </h2>
          <div className="inline-flex rounded-full border border-[var(--border)] bg-[var(--ui-soft)] p-1">
            {TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setActive(t.id)}
                className={`rounded-full px-4 py-2 text-[13.5px] font-medium transition-all focus-ring ${
                  active === t.id
                    ? "bg-[var(--ui-card)] text-[var(--foreground)] shadow-sm"
                    : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 items-center gap-10 rounded-[28px] bg-[var(--history-surface)] p-6 sm:p-10 lg:grid-cols-12 lg:p-12">
          <div className="lg:col-span-6 space-y-6">
            <p className="text-[17px] leading-[1.65] text-[var(--ui-ink)]">
              {tab.body}
            </p>
            <ul className="space-y-3 text-[15px] text-[var(--ui-muted)]">
              {tab.points.map((point) => (
                <li key={point} className="flex items-center gap-3">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--ui-ink)] shrink-0" />
                  {point}
                </li>
              ))}
            </ul>
            <Link
              href={tab.ctaHref}
              className="inline-flex items-center gap-2 rounded-full bg-[var(--foreground)] px-5 py-3 text-[14px] font-medium text-[var(--background)] hover:opacity-88 focus-ring"
            >
              {tab.ctaLabel}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[22px] bg-[var(--scene)]">
              <Image
                src={tab.image}
                alt={tab.label}
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
