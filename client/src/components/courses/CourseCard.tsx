import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { Course } from "@/types/academy";

export function CourseCard({ course }: { course: Course }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-[18px] hairline-card transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--border-strong)]">
      <Link
        href={`/courses/${course.slug}`}
        className="relative block aspect-[16/10] w-full overflow-hidden bg-[#F3F1EC]"
      >
        <Image
          src={course.image}
          alt={course.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
        <div className="absolute left-3.5 top-3.5 flex items-center gap-1.5">
          <span className="rounded-full bg-white/95 px-2.5 py-1 font-mono text-[10.5px] font-medium uppercase tracking-[0.06em] text-[#111214] shadow-sm">
            {course.level}
          </span>
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-center justify-between gap-2 text-[12px] text-[#767A82]">
          <span className="font-mono uppercase tracking-[0.08em]">
            {course.accentLabel}
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            {course.duration}
          </span>
        </div>

        <h3 className="mt-3 text-[19px] font-semibold leading-snug tracking-[-0.02em] text-[#111214]">
          <Link
            href={`/courses/${course.slug}`}
            className="hover:text-[#B84226] transition-colors"
          >
            {course.title}
          </Link>
        </h3>

        <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#52555A] flex-1">
          {course.summary}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {course.tools.slice(0, 3).map((tool) => (
            <span
              key={tool}
              className="rounded-md bg-[#F3F1EC] px-2 py-0.5 text-[11.5px] text-[#52555A]"
            >
              {tool}
            </span>
          ))}
        </div>

        <div className="mt-5 flex items-baseline justify-between border-t border-[var(--border)] pt-4">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-[0.06em] text-[#767A82]">
              Proposed offer*
            </span>
            <div className="flex items-baseline gap-2">
              <span className="text-[17px] font-semibold text-[#111214]">
                AED {course.offerPriceAED.toLocaleString()}
              </span>
              <span className="text-[12.5px] text-[#767A82] line-through">
                AED {course.regularPriceAED.toLocaleString()}
              </span>
            </div>
          </div>
          <span className="text-[11px] font-mono text-[#767A82]">4 Weeks</span>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2.5">
          <Link
            href={`/courses/${course.slug}`}
            className="inline-flex items-center justify-center rounded-full border border-[var(--border-strong)] bg-white px-3 py-2 text-[13px] font-medium text-[#111214] transition-colors hover:bg-[#F3F1EC] focus-ring"
          >
            View Course
          </Link>
          <Link
            href={`/enrolment?course=${course.slug}`}
            className="inline-flex items-center justify-center gap-1 rounded-full bg-[#111214] px-3 py-2 text-[13px] font-medium text-white transition-colors hover:bg-[#23252A] focus-ring"
          >
            Enrol
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
