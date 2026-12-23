import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function IntroSection() {
  return (
    <section className="border-b border-[var(--border)] bg-white py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
        <div className="lg:col-span-6">
          <div className="relative overflow-hidden rounded-[20px] border border-[var(--border)] bg-[#F3F1EC] shadow-[var(--shadow-card)]">
            <div className="relative aspect-[4/3] w-full">
              <Image
                src="/images/course-direction.jpg"
                alt="Film director clapperboard and storyboard sketches on a stone studio table"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="flex items-center justify-between border-t border-[var(--border)] bg-[#FAF9F6] px-5 py-3 text-[12px] text-[#52555A]">
              <span className="font-mono uppercase tracking-[0.08em]">
                Foundation-First Approach
              </span>
              <span className="font-mono text-[#767A82]">AED 100 Entry</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6">
          <SectionHeading
            eyebrow="About EDSPIR Academy"
            title="Where Creativity Meets Practical Learning"
            description="EDSPIR Academy is a practical, affordable creative media and filmmaking academy in the United Arab Emirates. Built for students, aspiring filmmakers, social media creators, freelancers and beginners who want structured, hands-on foundations."
          />

          <p className="mt-4 text-[15.5px] leading-[1.7] text-[#52555A]">
            Every foundation programme follows a clear four-week cycle combining
            instructor-led demonstrations, guided exercises, weekly assignments
            and a final creative project. We focus on honest, practical skill
            building — without presenting short foundation courses as guaranteed
            qualifications or placement promises.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {[
              { value: "4 Tracks", label: "Foundation launch catalogue" },
              { value: "4 Weeks", label: "Proposed duration per course" },
              { value: "AED 100", label: "Introductory live workshop" },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-[var(--border)] bg-[#FAF9F6] p-4"
              >
                <p className="text-[20px] font-semibold tracking-[-0.02em] text-[#111214]">
                  {item.value}
                </p>
                <p className="mt-1 text-[12.5px] leading-snug text-[#767A82]">
                  {item.label}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8">
            <Link
              href="/about"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-white px-5 py-2.5 text-[14px] font-medium text-[#111214] transition-colors hover:bg-[#F3F1EC] focus-ring"
            >
              Learn More About EDSPIR
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
