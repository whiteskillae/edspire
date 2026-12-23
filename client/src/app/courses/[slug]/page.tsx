import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, Clock } from "lucide-react";
import { ACADEMY_INFO, COURSES } from "@/data/academy";
import { CourseCard } from "@/components/courses/CourseCard";

export function generateStaticParams() {
  return COURSES.map((course) => ({ slug: course.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const course = COURSES.find((c) => c.slug === slug);
  if (!course) return { title: "Course Not Found" };
  return {
    title: course.title,
    description: course.summary,
  };
}

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const course = COURSES.find((c) => c.slug === slug);
  if (!course) notFound();

  const related = COURSES.filter((c) => c.slug !== course.slug).slice(0, 3);

  return (
    <div className="bg-[#FAF9F6] py-12 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/courses"
          className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#52555A] hover:text-[#111214]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to all programmes
        </Link>

        {/* Hero */}
        <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-white px-3 py-1 font-mono text-[11px] uppercase tracking-[0.1em] text-[#B84226]">
              {course.category} · {course.level}
            </div>
            <h1 className="mt-4 text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-[#111214]">
              {course.title}
            </h1>
            <p className="mt-4 text-[16.5px] leading-[1.65] text-[#52555A]">
              {course.overview}
            </p>

            <div className="mt-6 flex flex-wrap gap-3 text-[13px] text-[#52555A]">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-white px-3.5 py-1.5">
                <Clock className="h-3.5 w-3.5 text-[#B84226]" />
                Proposed duration: {course.duration}
              </span>
              <span className="rounded-full border border-[var(--border)] bg-white px-3.5 py-1.5 font-mono text-[12px]">
                Proposed offer: AED {course.offerPriceAED.toLocaleString()}*
              </span>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href={`/enrolment?course=${course.slug}`}
                className="inline-flex items-center gap-2 rounded-full bg-[#111214] px-6 py-3 text-[14px] font-medium text-white hover:bg-[#23252A]"
              >
                Enrol in Programme
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/workshops/register"
                className="inline-flex items-center rounded-full border border-[var(--border-strong)] bg-white px-6 py-3 text-[14px] font-medium text-[#111214] hover:bg-[#F3F1EC]"
              >
                Try AED 100 Workshop First
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] overflow-hidden rounded-[20px] border border-[var(--border)] bg-white shadow-[var(--shadow-card)]">
              <Image
                src={course.image}
                alt={course.imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        {/* Details Grid */}
        <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8 space-y-8">
            <section className="rounded-[20px] hairline-card p-6 sm:p-8">
              <h2 className="text-[21px] font-semibold tracking-[-0.02em] text-[#111214]">
                Proposed 4-Week Curriculum Overview
              </h2>
              <div className="mt-5 divide-y divide-[var(--border)]">
                {course.curriculum.map((w) => (
                  <div key={w.week} className="flex items-start gap-4 py-4 first:pt-1 last:pb-1">
                    <span className="shrink-0 rounded-lg bg-[#F3F1EC] px-2.5 py-1 font-mono text-[11.5px] font-medium text-[#111214]">
                      Week {w.week}
                    </span>
                    <div>
                      <h3 className="text-[15.5px] font-semibold text-[#111214]">
                        {w.title}
                      </h3>
                      <p className="mt-1 text-[14.5px] text-[#52555A]">
                        {w.summary}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 rounded-xl bg-[#FAF9F6] border border-[var(--border)] p-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#B84226]">
                  Final Outcome
                </p>
                <p className="mt-1 text-[14.5px] font-medium text-[#111214]">
                  {course.finalOutcome}
                </p>
              </div>
            </section>

            <section className="rounded-[20px] hairline-card p-6 sm:p-8">
              <h2 className="text-[21px] font-semibold tracking-[-0.02em] text-[#111214]">
                Learning Objectives
              </h2>
              <ul className="mt-4 space-y-3">
                {course.objectives.map((obj) => (
                  <li key={obj} className="flex items-start gap-2.5 text-[14.5px] text-[#52555A]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0F5C48]" />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-[20px] hairline-card p-6 sm:p-8">
              <h2 className="text-[21px] font-semibold tracking-[-0.02em] text-[#111214]">
                Course FAQs
              </h2>
              <div className="mt-4 space-y-4">
                {course.faqs.map((faq) => (
                  <div key={faq.question} className="rounded-xl bg-[#FAF9F6] p-4 border border-[var(--border)]">
                    <p className="text-[14.5px] font-semibold text-[#111214]">
                      {faq.question}
                    </p>
                    <p className="mt-1 text-[14px] text-[#52555A]">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <div className="rounded-[20px] hairline-card p-6 space-y-5">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#767A82]">
                  Tools & Focus
                </p>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {course.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-md bg-[#F3F1EC] px-2.5 py-1 text-[12.5px] font-medium text-[#111214]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
                {course.toolsNote && (
                  <p className="mt-2 text-[12.5px] text-[#767A82]">
                    {course.toolsNote}
                  </p>
                )}
              </div>

              <div className="border-t border-[var(--border)] pt-5">
                <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#767A82]">
                  Who Should Join
                </p>
                <ul className="mt-2.5 space-y-2 text-[13.5px] text-[#52555A]">
                  {course.audience.map((a) => (
                    <li key={a}>• {a}</li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-[var(--border)] pt-5">
                <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#767A82]">
                  Prerequisites
                </p>
                <p className="mt-2 text-[13.5px] text-[#52555A]">
                  {course.prerequisites}
                </p>
              </div>

              <div className="border-t border-[var(--border)] pt-5">
                <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#767A82]">
                  Upcoming Batches
                </p>
                <p className="mt-2 text-[13.5px] text-[#52555A]">
                  Batch dates and total contact hours will be published once
                  confirmed by the academy.
                </p>
              </div>

              <div className="border-t border-[var(--border)] pt-5 text-[12px] text-[#767A82]">
                *{ACADEMY_INFO.pricingDisclaimer}
              </div>
            </div>
          </aside>
        </div>

        {/* Related Programmes */}
        <section className="mt-20">
          <h2 className="text-[24px] font-semibold tracking-[-0.02em] text-[#111214]">
            Related Foundation Programmes
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
            {related.map((c) => (
              <CourseCard key={c.slug} course={c} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
