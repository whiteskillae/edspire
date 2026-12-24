import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

const FEATURE_CARDS = [
  {
    surface: "bg-[var(--canvas-surface)]",
    eyebrow: "01 / VFX, 2D & 3D",
    title: "A place for your next good idea. One canvas. More possibilities.",
    description:
      "After Effects, Cinema 4D & DaVinci Resolve Fusion introductory workflows with compositing and a short 3D outcome.",
    image: "/images/course-vfx.jpg",
    href: "/courses/vfx-animation",
  },
  {
    surface: "bg-[var(--share-surface)]",
    eyebrow: "02 / Video Editing",
    title: "Let the story breathe. Clean cuts, sound and pacing.",
    description:
      "Orientation across DaVinci Resolve, Premiere Pro & Final Cut Pro, finishing with a complete short-form video.",
    image: "/images/course-editing.jpg",
    href: "/courses/video-editing",
  },
  {
    surface: "bg-[var(--comment-surface)]",
    eyebrow: "03 / Cinematography",
    title: "A conversation with light. Keep the framing in focus.",
    description:
      "Exposure triangle, lenses, shot sizes, camera movement and practical lighting setups reviewed on set.",
    image: "/images/course-cinematography.jpg",
    href: "/courses/cinematography",
  },
  {
    surface: "bg-[var(--history-surface)]",
    eyebrow: "04 / Film Direction",
    title: "Every scene has a story. Plan, block and direct.",
    description:
      "Script breakdown, storyboards, shot lists, blocking and filming a collaborative short scene.",
    image: "/images/course-direction.jpg",
    href: "/courses/film-direction",
  },
];

export function ProgrammesSection() {
  return (
    <section
      id="programmes"
      className="bg-[var(--background)] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
        <div className="max-w-2xl">
          <h2 className="text-[clamp(1.9rem,3.6vw,3rem)] font-medium leading-[1.08] tracking-[-0.03em] text-[var(--foreground)]">
            Good ideas need a little room to grow.
          </h2>
          <p className="mt-4 text-[16.5px] leading-[1.6] text-[var(--muted-foreground)]">
            Four focused four-week foundation tracks—each built around guided
            exercises and one finished project.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
          {FEATURE_CARDS.map((card) => (
            <Link
              key={card.href}
              href={card.href}
              className={`group flex flex-col justify-between overflow-hidden rounded-[26px] ${card.surface} p-6 sm:p-8 transition-transform duration-200 hover:-translate-y-0.5 focus-ring`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11.5px] uppercase tracking-[0.08em] text-[var(--ui-muted)]">
                    {card.eyebrow}
                  </span>
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--note)] text-[var(--note-ink)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
                <h3 className="mt-4 text-[22px] font-medium leading-[1.2] tracking-[-0.02em] text-[var(--ui-ink)]">
                  {card.title}
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[var(--ui-muted)]">
                  {card.description}
                </p>
              </div>
              <div className="relative mt-6 aspect-[16/9] w-full overflow-hidden rounded-[18px] bg-[var(--scene)]">
                <Image
                  src={card.image}
                  alt={card.eyebrow}
                  fill
                  sizes="(max-width: 768px) 100vw, 45vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
