import { LEARNING_JOURNEY } from "@/data/academy";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function LearningJourneySection() {
  return (
    <section className="border-b border-[var(--border)] bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Learning Journey"
          title="Six clear steps from curiosity to portfolio."
          description="A structured progression showing how a complete beginner can move from an introductory workshop into practical creative projects."
          align="center"
        />

        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {LEARNING_JOURNEY.map((item) => (
            <div
              key={item.step}
              className="relative rounded-[18px] border border-[var(--border)] bg-[#FAF9F6] p-6"
            >
              <span className="font-mono text-[12px] font-medium text-[#B84226]">
                STEP {item.step}
              </span>
              <h3 className="mt-3 text-[17.5px] font-semibold tracking-[-0.015em] text-[#111214]">
                {item.title}
              </h3>
              <p className="mt-2 text-[14.5px] leading-[1.6] text-[#52555A]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
