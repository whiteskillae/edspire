import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function FinalCtaSection() {
  return (
    <section className="bg-[var(--background)] pb-20 pt-8 lg:pb-28">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
        <div className="rounded-[32px] bg-[var(--canvas-surface)] px-6 py-16 text-center sm:px-12 lg:py-24">
          <h2 className="mx-auto max-w-3xl text-[clamp(2rem,4vw,3.35rem)] font-medium leading-[1.06] tracking-[-0.03em] text-[var(--ui-ink)]">
            A good idea is just the start.
            <br />
            Let&apos;s make something of it.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-[16.5px] leading-[1.6] text-[var(--ui-muted)]">
            Join the AED 100 introductory workshop or explore our four-week
            foundation programmes in the UAE.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/workshops/register"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--foreground)] px-6 py-3.5 text-[14.5px] font-medium text-[var(--background)] hover:opacity-88 focus-ring sm:w-auto"
            >
              Register for workshop
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/courses"
              className="inline-flex w-full items-center justify-center rounded-full bg-[var(--note)] px-6 py-3.5 text-[14.5px] font-medium text-[var(--note-ink)] border border-[var(--border)] hover:opacity-90 focus-ring sm:w-auto"
            >
              Explore programmes
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
