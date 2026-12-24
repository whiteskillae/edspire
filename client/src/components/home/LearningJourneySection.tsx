import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { LEARNING_JOURNEY } from "@/data/academy";

export function LearningJourneySection() {
  return (
    <section
      id="process"
      className="bg-[var(--background)] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-10 space-y-20">
        {/* Split 1 */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6 space-y-6">
            <h2 className="text-[clamp(1.9rem,3.4vw,2.85rem)] font-medium leading-[1.08] tracking-[-0.03em] text-[var(--foreground)]">
              From a first thought
              <br />
              to a finished piece.
            </h2>
            <p className="max-w-lg text-[16px] leading-[1.65] text-[var(--muted-foreground)]">
              Follow a clear progression designed for beginners—starting with
              live demonstrations and finishing with your own reviewed creative
              project.
            </p>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {LEARNING_JOURNEY.map((item) => (
                <div
                  key={item.step}
                  className="rounded-2xl border border-[var(--border)] bg-[var(--ui-soft)] p-4"
                >
                  <span className="font-mono text-[11px] text-[var(--muted-foreground)]">
                    {item.step}
                  </span>
                  <h3 className="mt-1 text-[15px] font-medium text-[var(--foreground)]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-[13px] leading-relaxed text-[var(--muted-foreground)]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-[28px] bg-[var(--canvas-surface)] p-5 sm:p-7 space-y-5">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[20px] bg-[var(--scene)]">
                <Image
                  src="/images/course-cinematography.jpg"
                  alt="Prime lenses and soft lighting in a minimalist soundstage"
                  fill
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover"
                />
              </div>
              <div className="flex items-center justify-between gap-4 px-1">
                <div>
                  <h3 className="text-[18px] font-medium text-[var(--ui-ink)]">
                    Space to slow down.
                  </h3>
                  <p className="text-[13.5px] text-[var(--ui-muted)]">
                    Hands-on demonstrations before independent practice.
                  </p>
                </div>
                <Link
                  href="/workshops"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--foreground)] text-[var(--background)] hover:opacity-85"
                  aria-label="View workshop details"
                >
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
