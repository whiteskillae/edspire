interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  return (
    <div
      className={
        align === "center"
          ? "mx-auto max-w-2xl text-center"
          : "max-w-2xl"
      }
    >
      <p className="font-mono text-[11.5px] uppercase tracking-[0.14em] text-[#B84226] mb-3">
        {eyebrow}
      </p>
      <h2 className="text-[clamp(1.75rem,3vw,2.6rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-[#111214]">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-[16px] leading-[1.65] text-[#52555A]">
          {description}
        </p>
      )}
    </div>
  );
}
