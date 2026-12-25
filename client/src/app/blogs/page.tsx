"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, BookOpen, Clock, Layers, Sparkles } from "lucide-react";

const BLOG_POSTS = [
  {
    id: "lighting-basics",
    title: "Starting With One Key Light: Practical Framing Habits",
    category: "Cinematography",
    readTime: "4 min read",
    excerpt:
      "How beginners can shape mood and depth using a single soft source, natural window falloff and deliberate camera placement.",
    image: "/images/course-cinematography.jpg",
    alt: "Prime lenses and softbox lighting in a minimalist soundstage",
    href: "/courses/cinematography",
  },
  {
    id: "editing-pacing",
    title: "Cut for Rhythm First: Building Clean Short-Form Timelines",
    category: "Video Editing",
    readTime: "5 min read",
    excerpt:
      "Why media organisation, sound cleanup and clean J/L cuts matter far more than flashy transitions when editing a story.",
    image: "/images/course-editing.jpg",
    alt: "Minimalist video editing suite with color-calibrated monitor",
    href: "/courses/video-editing",
  },
  {
    id: "vfx-foundations",
    title: "Masking, Tracking & Simple 3D Integration Explained",
    category: "VFX & 3D",
    readTime: "6 min read",
    excerpt:
      "A beginner's overview of how compositing layers in After Effects and Fusion connect with introductory Cinema 4D elements.",
    image: "/images/course-vfx.jpg",
    alt: "VFX and 3D animation workstation with geometric wireframe",
    href: "/courses/vfx-animation",
  },
  {
    id: "directing-shotlists",
    title: "From Script Breakdown to Shot List Before Shoot Day",
    category: "Filmmaking",
    readTime: "5 min read",
    excerpt:
      "Simple pre-production habits that help small crews communicate clearly, block actors confidently and stay on schedule.",
    image: "/images/course-direction.jpg",
    alt: "Director clapperboard and storyboard sketches on travertine table",
    href: "/courses/film-direction",
  },
  {
    id: "color-grading-intro",
    title: "Color Correction vs. Creative Grading: First Steps",
    category: "Video Editing",
    readTime: "4 min read",
    excerpt:
      "Understanding exposure balance, skin tones and contrast consistency before applying stylised looks for social or web export.",
    image: "/images/hero-grading.jpg",
    alt: "Boutique color grading suite with trackballs and tungsten glow",
    href: "/courses/video-editing",
  },
  {
    id: "choosing-first-track",
    title: "Which 4-Week Foundation Track Should You Start With?",
    category: "Filmmaking",
    readTime: "3 min read",
    excerpt:
      "Comparing VFX, Editing, Cinematography and Direction—and why the AED 100 introductory workshop helps you decide hands-on.",
    image: "/images/hero-bts.jpg",
    alt: "Filmmaker shooting through a cinema camera rig with golden rim lighting",
    href: "/workshops",
  },
];

const CATEGORIES = [
  "All",
  "Filmmaking",
  "Cinematography",
  "Video Editing",
  "VFX & 3D",
] as const;

export default function BlogsPage() {
  const [category, setCategory] = useState<string>("All");

  const filtered =
    category === "All"
      ? BLOG_POSTS
      : BLOG_POSTS.filter((p) => p.category === category);

  return (
    <div className="bg-[var(--background)]">
      {/* Split Hero ("Hero 43" inspired layout — soft workspace photo + crisp highlight row) */}
      <section className="border-b border-[var(--border)] bg-[var(--surface)]/60 py-14 lg:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
          <div className="lg:col-span-6 space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--card)] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--muted-foreground)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#a8d946]" />
              Journal &amp; Studio Notes
            </span>

            <h1 className="text-[clamp(2.25rem,4.8vw,3.85rem)] font-semibold leading-[1.06] tracking-[-0.035em] text-[var(--foreground)]">
              Practical guides for{" "}
              <span className="text-[var(--subtle)]">visual storytellers.</span>
            </h1>

            <p className="max-w-lg text-[16.5px] leading-[1.65] text-[var(--muted-foreground)]">
              Clear, beginner-friendly articles on cinematography, editing
              rhythm, compositing workflows and on-set directing from EDSPIR
              Academy&apos;s curriculum focus.
            </p>

            {/* Clean highlight row (no fabricated star ratings/reviews) */}
            <div className="flex flex-wrap items-center gap-4 pt-1 text-[13.5px] text-[var(--muted-foreground)]">
              <span className="inline-flex items-center gap-1.5 font-medium text-[var(--foreground)]">
                <BookOpen className="h-4 w-4 text-[#74ac12]" />
                6 starter guides
              </span>
              <span className="text-[var(--border-strong)]">|</span>
              <span className="inline-flex items-center gap-1.5">
                <Layers className="h-4 w-4 text-[var(--subtle)]" />
                4 core disciplines
              </span>
              <span className="text-[var(--border-strong)]">|</span>
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="h-4 w-4 text-[var(--subtle)]" />
                Beginner-friendly
              </span>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="#articles"
                className="inline-flex items-center gap-2 rounded-full bg-[#171717] px-6 py-3 text-[14px] font-medium text-white transition-colors hover:bg-black focus-ring dark:bg-[#a8d946] dark:text-[#0a0a0a]"
              >
                Browse articles
                <ArrowRight className="h-4 w-4" />
              </a>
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
                src="/images/hero-grading.jpg"
                alt="Editorial workspace inside a calm color grading suite"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Classic image-thumbnail blog grid */}
      <section id="articles" className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
            <h2 className="text-[26px] font-semibold tracking-[-0.025em] text-[var(--foreground)]">
              Latest articles
            </h2>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors focus-ring ${
                    category === cat
                      ? "bg-[#171717] text-white dark:bg-[#a8d946] dark:text-[#0a0a0a]"
                      : "border border-[var(--border)] bg-[var(--card)] text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((post) => (
              <article
                key={post.id}
                className="group flex flex-col overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--card)] shadow-[var(--soft-shadow)] transition-transform duration-200 hover:-translate-y-0.5"
              >
                <Link
                  href={post.href}
                  className="relative block aspect-[16/10] w-full overflow-hidden bg-[var(--surface-muted)]"
                >
                  <Image
                    src={post.image}
                    alt={post.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </Link>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between gap-2 text-[12px] text-[var(--subtle)] font-mono">
                    <span className="rounded-full bg-[var(--surface-muted)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--foreground)]">
                      {post.category}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      {post.readTime}
                    </span>
                  </div>

                  <h3 className="mt-3.5 text-[19px] font-semibold leading-snug tracking-[-0.02em] text-[var(--foreground)]">
                    <Link href={post.href} className="hover:opacity-75 transition-opacity">
                      {post.title}
                    </Link>
                  </h3>

                  <p className="mt-2.5 flex-1 text-[14.5px] leading-[1.6] text-[var(--muted-foreground)]">
                    {post.excerpt}
                  </p>

                  <div className="mt-5 flex items-center justify-between border-t border-[var(--border)] pt-4">
                    <Link
                      href={post.href}
                      className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[var(--foreground)] hover:opacity-70"
                    >
                      Explore related track
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-10 text-center text-[12.5px] text-[var(--subtle)]">
            Full CMS-backed blog publishing connects in Phase 3. Articles above
            link to their corresponding foundation programme pages.
          </p>
        </div>
      </section>
    </div>
  );
}
