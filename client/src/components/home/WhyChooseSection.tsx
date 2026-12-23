import {
  Clapperboard,
  Compass,
  FolderKanban,
  Layers,
  Sparkles,
  Workflow,
} from "lucide-react";
import { WHY_CHOOSE_ITEMS } from "@/data/academy";
import { SectionHeading } from "@/components/ui/SectionHeading";

const ICONS = {
  Clapperboard,
  Layers,
  Compass,
  FolderKanban,
  Sparkles,
  Workflow,
};

export function WhyChooseSection() {
  return (
    <section className="border-b border-[var(--border)] bg-[#FAF9F6] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Why Choose EDSPIR"
          title="Built for beginners who learn by making."
          description="Every element of the academy focuses on practical understanding, accessible entry and structured project outcomes."
        />

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_CHOOSE_ITEMS.map((item) => {
            const Icon = ICONS[item.icon];
            return (
              <div
                key={item.title}
                className="rounded-[18px] hairline-card p-6 transition-colors hover:border-[var(--border-strong)]"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border)] bg-[#FAF9F6] text-[#B84226]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-[17px] font-semibold tracking-[-0.015em] text-[#111214]">
                  {item.title}
                </h3>
                <p className="mt-2 text-[14.5px] leading-[1.6] text-[#52555A]">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
