import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RegistrationForm } from "@/components/forms/RegistrationForm";
import { ACADEMY_INFO } from "@/data/academy";

export const metadata: Metadata = {
  title: "Student Enrolment",
  description: "Apply to enrol in an EDSPIR Academy four-week foundation programme.",
};

async function EnrolmentFormLoader({
  searchParams,
}: {
  searchParams: Promise<{ course?: string }>;
}) {
  const { course } = await searchParams;
  return <RegistrationForm mode="enrolment" defaultProgramme={course} />;
}

export default function EnrolmentPage({
  searchParams,
}: {
  searchParams: Promise<{ course?: string }>;
}) {
  return (
    <div className="bg-[#FAF9F6] py-16 lg:py-24">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-5 space-y-6">
          <SectionHeading
            eyebrow="Student Enrolment"
            title="Apply for a foundation programme."
            description="Choose your preferred track below. Live enrolment confirmation and AED checkout open once batch schedules and payment integration are approved."
          />
          <div className="rounded-[18px] hairline-card p-5 space-y-3 text-[13.5px] text-[#52555A]">
            <p>{ACADEMY_INFO.pricingDisclaimer}</p>
            <Link href="/payment" className="inline-block font-medium text-[#B84226] hover:underline">
              View Payment Gateway Interface →
            </Link>
          </div>
        </div>
        <div className="lg:col-span-7">
          <Suspense
            fallback={
              <div className="h-[460px] rounded-[20px] hairline-card p-8 animate-pulse bg-white" />
            }
          >
            <EnrolmentFormLoader searchParams={searchParams} />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
