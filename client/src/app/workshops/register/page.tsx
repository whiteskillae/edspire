import type { Metadata } from "next";
import Link from "next/link";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RegistrationForm } from "@/components/forms/RegistrationForm";
import { ACADEMY_INFO } from "@/data/academy";

export const metadata: Metadata = {
  title: "Workshop Registration",
  description: "Register your interest for the AED 100 introductory workshop at EDSPIR Academy.",
};

export default function WorkshopRegisterPage() {
  return (
    <div className="bg-[#FAF9F6] py-16 lg:py-24">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-5 space-y-6">
          <SectionHeading
            eyebrow="Workshop Registration"
            title="Introductory Live Workshop"
            description="Fee: AED 100 per participant. Complete the form to validate your registration details."
          />
          <div className="rounded-[18px] hairline-card p-5 space-y-3 text-[14px] text-[#52555A]">
            <p><strong className="text-[#111214]">Proposed Start:</strong> {ACADEMY_INFO.workshopStartNote}</p>
            <p><strong className="text-[#111214]">Format:</strong> {ACADEMY_INFO.workshopFormat}</p>
            <p><strong className="text-[#111214]">Fee:</strong> AED {ACADEMY_INFO.workshopFeeAED}</p>
            <div className="border-t border-[var(--border)] pt-3">
              <Link href="/payment" className="text-[13.5px] font-medium text-[#B84226] hover:underline">
                Preview AED payment interface →
              </Link>
            </div>
          </div>
        </div>
        <div className="lg:col-span-7">
          <RegistrationForm mode="workshop" />
        </div>
      </div>
    </div>
  );
}
