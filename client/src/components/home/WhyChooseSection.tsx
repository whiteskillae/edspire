const TOOLS = [
  "Adobe After Effects",
  "Cinema 4D",
  "DaVinci Resolve Fusion",
  "Adobe Premiere Pro",
  "Final Cut Pro",
  "Camera & Exposure",
  "Lighting & Composition",
  "Script & Storyboarding",
];

export function WhyChooseSection() {
  return (
    <section className="border-y border-[var(--border)] bg-[var(--surface)]/80 backdrop-blur-[2px] py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-center font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--subtle)] mb-6">
          Core tools &amp; filmmaking disciplines covered across foundation tracks
        </p>
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          {TOOLS.map((tool) => (
            <span
              key={tool}
              className="rounded-full border border-[var(--border)] bg-[var(--card)] px-4 py-2 text-[13px] font-medium text-[var(--foreground)]"
            >
              {tool}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
