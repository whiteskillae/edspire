import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Clapperboard, Compass, Layers } from "lucide-react";
import { ACADEMY_INFO, COURSES } from "@/data/academy";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about EDSPIR Academy's foundation-first approach to practical filmmaking and creative media education in the UAE.",
};

export default function AboutPage() {
  return (
    <div className="bg-[var(--background)]">
      {/* Split Hero */}
      <section className="border-b border-[var(--border)] bg-[var(--surface)]/60 py-14 lg:py-22">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6 space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--card)] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--muted-foreground)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#a8d946]" />
              About EDSPIR Academy
            </span>

            <h1 className="text-[clamp(2.25rem,4.8vw,3.9rem)] font-semibold leading-[1.06] tracking-[-0.035em] text-[var(--foreground)]">
              Practical creative education,{" "}
              <span className="text-[var(--subtle)]">built for beginners.</span>
            </h1>

            <p className="max-w-lg text-[16.5px] leading-[1.68] text-[var(--muted-foreground)]">
              EDSPIR Academy is a practical, affordable creative media and
              filmmaking academy in the {ACADEMY_INFO.market}. We help students,
              aspiring filmmakers, creators and freelancers develop real skills
              through guided training and project-based learning.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/courses"
                className="inline-flex items-center gap-2 rounded-full bg-[#171717] px-6 py-3 text-[14px] font-medium text-white hover:bg-black focus-ring dark:bg-[#a8d946] dark:text-[#0a0a0a]"
              >
                Explore programmes
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/workshops/register"
                className="inline-flex items-center rounded-full border border-[var(--border-strong)] bg-[var(--card)] px-6 py-3 text-[14px] font-medium text-[var(--foreground)] hover:bg-[var(--surface-muted)] focus-ring"
              >
                AED 100 workshop
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[28px] border border-[var(--border)] bg-[var(--surface-muted)] shadow-[var(--soft-shadow)]">
              <Image
                src="/images/hero-gimbal.jpg"
                alt="Cinematographer holding a gimbal stabilizer in sunlit studio"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Core Pillars */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--subtle)]">
              Our Philosophy
            </p>
            <h2 className="mt-3 text-[clamp(1.85rem,3.4vw,2.75rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-[var(--foreground)]">
              Honest foundations before advanced mastery.
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {[
              {
                icon: Compass,
                title: "Accessible Entry",
                body: "Experience our teaching approach through an AED 100 live introductory workshop before choosing a four-week course.",
              },
              {
                icon: Clapperboard,
                title: "Hands-On Practice",
                body: "Every track combines instructor demonstrations, weekly guided exercises and a tangible final creative project.",
              },
              {
                icon: Layers,
                title: "Transparent Positioning",
                body: "We do not invent accreditation, placement guarantees, instructor credentials or student success statistics.",
              },
            ].map(({ icon: Icon, title, body }) => (
              <div
                key={title}
                className="rounded-3xl border border-[var(--border)] bg-[var(--card)] p-7 shadow-[var(--soft-shadow)]"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#a8d946]/25 text-[#171717] dark:text-[#a8d946]">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-5 text-[19px] font-semibold tracking-[-0.02em] text-[var(--foreground)]">
                  {title}
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-[1.65] text-[var(--muted-foreground)]">
                  {body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Four Launch Tracks Summary */}
      <section className="border-t border-[var(--border)] bg-[var(--surface)]/60 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--subtle)]">
                Launch Catalogue
              </p>
              <h2 className="mt-2 text-[28px] font-semibold tracking-[-0.025em] text-[var(--foreground)]">
                Four 4-week foundation tracks
              </h2>
            </div>
            <Link
              href="/courses"
              className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[var(--foreground)] hover:opacity-75"
            >
              View full catalogue <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {COURSES.map((c) => (
              <Link
                key={c.slug}
                href={`/courses/${c.slug}`}
                className="group rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5 transition-colors hover:border-[var(--border-strong)]"
              >
                <div className="flex items-center gap-2 text-[12px] font-mono text-[var(--subtle)]">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#74ac12]" />
                  {c.duration}
                </div>
                <h3 className="mt-3 text-[16.5px] font-semibold text-[var(--foreground)] group-hover:underline">
                  {c.title}
                </h3>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-[var(--muted-foreground)] line-clamp-2">
                  {c.summary}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
