import type { Metadata } from "next";
import { ACADEMY_INFO, COURSES } from "@/data/academy";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CourseCard } from "@/components/courses/CourseCard";

export const metadata: Metadata = {
  title: "Courses",
  description:
    "Explore EDSPIR Academy's four 4-week foundation programmes in VFX, Video Editing, Cinematography and Film Direction.",
};

export default function CoursesPage() {
  return (
    <div className="bg-[#FAF9F6] py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Foundation Catalogue"
          title="Four practical programmes to launch your creative skills."
          description="Every launch course follows a proposed four-week structure designed for beginners, combining demonstrations, guided practice and a final creative outcome."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {COURSES.map((course) => (
            <CourseCard key={course.slug} course={course} />
          ))}
        </div>

        <div className="mt-10 rounded-2xl border border-[var(--border)] bg-white p-5 text-[13px] leading-relaxed text-[#52555A]">
          <strong className="text-[#111214]">Pricing note:</strong>{" "}
          {ACADEMY_INFO.pricingDisclaimer}
        </div>
      </div>
    </div>
  );
}
