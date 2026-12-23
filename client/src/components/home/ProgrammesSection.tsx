import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ACADEMY_INFO, COURSES } from "@/data/academy";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CourseCard } from "@/components/courses/CourseCard";

export function ProgrammesSection() {
  return (
    <section
      id="programmes"
      className="border-b border-[var(--border)] bg-[#FAF9F6] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Foundation Programmes"
            title="Explore Our Programmes"
            description="Four beginner-friendly foundation courses designed to help you learn core tools, production habits and creative storytelling through practical projects."
          />
          <Link
            href="/courses"
            className="inline-flex shrink-0 items-center gap-1.5 text-[14px] font-medium text-[#111214] hover:text-[#B84226] transition-colors"
          >
            Compare all programmes
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {COURSES.map((course) => (
            <CourseCard key={course.slug} course={course} />
          ))}
        </div>

        <p className="mt-6 text-[12.5px] leading-relaxed text-[#767A82]">
          *{ACADEMY_INFO.pricingDisclaimer}
        </p>
      </div>
    </section>
  );
}
