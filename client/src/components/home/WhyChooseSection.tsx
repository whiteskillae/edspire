import { Clapperboard, MessageSquare, Sparkles } from "lucide-react";

const PILLARS = [
  {
    icon: Clapperboard,
    title: "One place to find your flow",
    description:
      "Clear weekly structure across VFX, video editing, cinematography and direction so beginners never feel lost.",
    bg: "bg-[var(--canvas-surface)]",
  },
  {
    icon: MessageSquare,
    title: "Feedback that moves you forward",
    description:
      "Instructor-led demonstrations, guided practical sessions and constructive review on your final project.",
    bg: "bg-[var(--comment-surface)]",
  },
  {
    icon: Sparkles,
    title: "Space to make it your own",
    description:
      "Start gently with the AED 100 introductory workshop, then choose a four-week track aligned with your creative goals.",
    bg: "bg-[var(--share-surface)]",
  },
];

export function WhyChooseSection() {
  return (
    <section
      id="why-edspir"
      className="bg-[var(--background)] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-[clamp(1.9rem,3.6vw,3rem)] font-medium leading-[1.1] tracking-[-0.03em] text-[var(--foreground)]">
            Less getting in the way.
            <br />
            <span className="text-[var(--muted-foreground)]">
              More getting hands-on.
            </span>
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-3">
          {PILLARS.map(({ icon: Icon, title, description, bg }) => (
            <div
              key={title}
              className={`rounded-[24px] ${bg} p-7 sm:p-8 flex flex-col justify-between min-h-[240px]`}
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--note)] text-[var(--note-ink)] border border-[var(--border)]">
                <Icon className="h-5 w-5" />
              </span>
              <div className="mt-10">
                <h3 className="text-[20px] font-medium tracking-[-0.02em] text-[var(--ui-ink)]">
                  {title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-[1.6] text-[var(--ui-muted)]">
                  {description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
