"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, X, Expand } from "lucide-react";
import { GALLERY_ITEMS } from "@/data/academy";
import { GalleryItem } from "@/types/academy";
import { SectionHeading } from "@/components/ui/SectionHeading";

const CATEGORIES = [
  "All",
  "Filmmaking",
  "Cinematography",
  "Animation",
  "Video Editing",
  "Workshops",
  "Behind the Scenes",
] as const;

interface GallerySectionProps {
  compact?: boolean;
}

export function GallerySection({ compact = false }: GallerySectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxItem(null);
    };
    if (lightboxItem) {
      document.addEventListener("keydown", onKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [lightboxItem]);

  const filtered =
    selectedCategory === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  const visibleItems = compact ? filtered.slice(0, 6) : filtered;

  return (
    <section className="border-b border-[var(--border)] bg-[#FAF9F6] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Creative Gallery"
            title="Inside the visual discipline."
            description="Browse editorial studio direction across filmmaking, cinematography, animation and editing. Approved academy and student media will replace previews after launch."
          />
          {compact && (
            <Link
              href="/gallery"
              className="inline-flex shrink-0 items-center gap-1.5 text-[14px] font-medium text-[#111214] hover:text-[#B84226] transition-colors"
            >
              Open full gallery
              <ArrowRight className="h-4 w-4" />
            </Link>
          )}
        </div>

        {/* Filter pills */}
        <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Gallery categories">
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors focus-ring ${
                  active
                    ? "bg-[#111214] text-white"
                    : "border border-[var(--border)] bg-white text-[#52555A] hover:text-[#111214]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Grid */}
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visibleItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxItem(item)}
              className="group overflow-hidden rounded-[18px] hairline-card text-left transition-all hover:border-[var(--border-strong)] focus-ring"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F3F1EC]">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <span className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#111214] opacity-0 transition-opacity group-hover:opacity-100">
                  <Expand className="h-4 w-4" />
                </span>
              </div>
              <div className="p-4">
                <span className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-[#767A82]">
                  {item.category}
                </span>
                <p className="mt-1 text-[15px] font-semibold text-[#111214]">
                  {item.title}
                </p>
                <p className="mt-1 text-[12px] text-[#767A82]">
                  Visual direction preview
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Accessible Lightbox */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          onClick={() => setLightboxItem(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#111214]/85 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-white shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              aria-label="Close preview"
              className="absolute right-3 top-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-[#111214] shadow-md hover:bg-white focus-ring"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="relative aspect-[16/10] w-full bg-[#111214]">
              <Image
                src={lightboxItem.image}
                alt={lightboxItem.alt}
                fill
                className="object-cover"
                sizes="100vw"
              />
            </div>
            <div className="p-5 sm:p-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#B84226]">
                {lightboxItem.category}
              </p>
              <h3 className="mt-1 text-[19px] font-semibold text-[#111214]">
                {lightboxItem.title}
              </h3>
              <p className="mt-1.5 text-[13.5px] text-[#52555A]">
                {lightboxItem.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
