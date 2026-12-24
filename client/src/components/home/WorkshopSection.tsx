import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { ACADEMY_INFO } from "@/data/academy";

export function WorkshopSection() {
  return (
    <section
      id="plans"
      className="bg-[var(--background)] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-[clamp(1.9rem,3.6vw,3rem)] font-medium leading-[1.08] tracking-[-0.03em] text-[var(--foreground)]">
            A fit for the way you learn.
          </h2>
          <p className="mt-3 text-[16.5px] text-[var(--muted-foreground)]">
            Begin with a low-commitment introductory session or step straight into
            a four-week foundation track.
          </p>
        </div>

        <div className="mx-auto mt-12 grid max-w-5xl grid-cols-1 gap-5 md:grid-cols-2">
          {/* Card 1 — Soft sage / neutral (Personal equivalent) */}
          <div className="flex flex-col justify-between rounded-[28px] bg-[var(--ui-soft)] border border-[var(--border)] p-8 sm:p-10">
            <div>
              <span className="inline-block rounded-full bg-[var(--canvas-surface)] px-3 py-1 text-[12px] font-medium text-[var(--ui-ink)]">
                Introductory Workshop
              </span>
              <h3 className="mt-5 text-[28px] font-medium tracking-[-0.025em] text-[var(--foreground)]">
                Workshop
              </h3>
              <p className="mt-2 text-[15px] text-[var(--muted-foreground)]">
                A proposed 3-hour live introduction to editing, VFX, camera craft
                and film direction.
              </p>

              <p className="mt-7 text-[40px] font-medium leading-none tracking-[-0.03em] text-[var(--foreground)]">
                AED {ACADEMY_INFO.workshopFeeAED}
                <span className="ml-2 text-[14px] font-normal text-[var(--muted-foreground)]">
                  / participant
                </span>
              </p>

              <ul className="mt-7 space-y-3 text-[14.5px] text-[var(--foreground)]">
                {[
                  "Academy introduction & pathway walkthrough",
                  "Live editing & VFX demonstrations",
                  "Camera controls, framing & lighting demo",
                  "Mini storytelling & direction exercise",
                  "Open Q&A and guidance on tracks",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--ui-muted)]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Link
              href="/workshops/register"
              className="mt-9 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--foreground)] px-6 py-3.5 text-[14.5px] font-medium text-[var(--background)] hover:opacity-88 focus-ring"
            >
              Register for workshop
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Card 2 — Inverted dark obsidian (Together equivalent) */}
          <div className="flex flex-col justify-between rounded-[28px] bg-[#111111] text-white p-8 sm:p-10">
            <div>
              <span className="inline-block rounded-full bg-white/12 px-3 py-1 text-[12px] font-medium text-white/90">
                4-Week Cohorts
              </span>
              <h3 className="mt-5 text-[28px] font-medium tracking-[-0.025em]">
                Together
              </h3>
              <p className="mt-2 text-[15px] text-white/65">
                Structured four-week foundation programmes with weekly assignments
                and one final project outcome.
              </p>

              <p className="mt-7 text-[40px] font-medium leading-none tracking-[-0.03em]">
                AED 750–1,000*
                <span className="ml-2 text-[14px] font-normal text-white/55">
                  / course
                </span>
              </p>

              <ul className="mt-7 space-y-3 text-[14.5px] text-white/85">
                {[
                  "VFX, 2D & 3D Animation — AED 1,000*",
                  "Video Editing — AED 800*",
                  "Cinematography — AED 1,000*",
                  "Film Direction & Filmmaking — AED 750*",
                  "Instructor feedback & final project review",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#dfe9cf]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Link
              href="/enrolment"
              className="mt-9 inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-[14.5px] font-medium text-[#111111] hover:bg-[#dfe9cf] transition-colors focus-ring"
            >
              Start enrolment
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
