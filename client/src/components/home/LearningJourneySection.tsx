import Link from "next/link";
import { ArrowRight, Calendar, Layers, Sparkles } from "lucide-react";

const STEPS = [
  {
    number: "01",
    icon: Calendar,
    title: "Attend the AED 100 workshop",
    description:
      "Start with a proposed 3-hour live session featuring editing, VFX, camera, lighting and storytelling demonstrations plus open Q&A.",
    cta: "Book workshop",
    href: "/workshops/register",
  },
  {
    number: "02",
    icon: Layers,
    title: "Choose your 4-week track",
    description:
      "Pick VFX & Animation, Video Editing, Cinematography or Film Direction. No advanced prior software experience is required.",
    cta: "Compare tracks",
    href: "/courses",
  },
  {
    number: "03",
    icon: Sparkles,
    title: "Build & review your project",
    description:
      "Work through weekly guided exercises, receive instructor feedback and export your original foundation portfolio outcome.",
    cta: "Start enrolment",
    href: "/enrolment",
  },
];

export function LearningJourneySection() {
  return (
    <section id="how-it-works" className="bg-[var(--background)] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--subtle)]">
            How it works
          </p>
          <h2 className="mt-3 text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[var(--foreground)]">
            From beginner to finished project
          </h2>
          <p className="mt-4 text-[16px] text-[var(--muted-foreground)]">
            Three clear steps connecting our introductory workshop to hands-on
            foundation training.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
          {STEPS.map(({ number, icon: Icon, title, description, cta, href }) => (
            <div
              key={number}
              className="flex flex-col justify-between rounded-3xl border border-[var(--border)] bg-[var(--card)] p-7 shadow-[var(--soft-shadow)]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--surface-muted)] text-[var(--foreground)]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="font-mono text-[12px] font-medium text-[var(--subtle)]">
                    {number}
                  </span>
                </div>
                <h3 className="mt-6 text-[20px] font-semibold tracking-[-0.02em] text-[var(--foreground)]">
                  {title}
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-[1.65] text-[var(--muted-foreground)]">
                  {description}
                </p>
              </div>
              <Link
                href={href}
                className="mt-7 inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[var(--foreground)] hover:opacity-70"
              >
                {cta}
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
