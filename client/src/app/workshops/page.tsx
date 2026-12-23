import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Calendar, Clock, MapPin } from "lucide-react";
import { ACADEMY_INFO, WORKSHOP_AGENDA } from "@/data/academy";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "Workshops",
  description:
    "Register for EDSPIR Academy's AED 100 introductory live filmmaking and creative media workshop.",
};

export default function WorkshopsPage() {
  return (
    <div className="bg-[#FAF9F6] py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Introductory Workshop"
            title="Start with a live 3-hour session for AED 100."
            description="Experience our practical teaching approach across video editing, VFX, cinematography and film direction before selecting a four-week foundation programme."
          />
          <Link
            href="/workshops/register"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#111214] px-6 py-3 text-[14px] font-medium text-white hover:bg-[#23252A]"
          >
            Register for Workshop
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            { icon: Clock, label: "Duration", value: "3 Hours (proposed)" },
            { icon: Calendar, label: "Start Date", value: ACADEMY_INFO.workshopStartNote },
            { icon: MapPin, label: "Format & Venue", value: ACADEMY_INFO.workshopFormat },
          ].map(({ icon: Icon, label, value }) => (
            <div key={label} className="rounded-[18px] hairline-card p-5">
              <div className="flex items-center gap-2 text-[12px] font-mono uppercase tracking-[0.08em] text-[#767A82]">
                <Icon className="h-4 w-4 text-[#B84226]" />
                {label}
              </div>
              <p className="mt-2 text-[16px] font-semibold text-[#111214]">{value}</p>
            </div>
          ))}
        </div>

        <div className="rounded-[20px] hairline-card p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-4">
            <h2 className="text-[20px] font-semibold text-[#111214]">
              Proposed Workshop Agenda
            </h2>
            <span className="font-mono text-[11px] text-[#767A82]">
              No seat counts or dates fabricated prior to confirmation
            </span>
          </div>
          <div className="mt-4 divide-y divide-[var(--border)]">
            {WORKSHOP_AGENDA.map((item, idx) => (
              <div key={item.title} className="flex items-start gap-4 py-4">
                <span className="w-20 shrink-0 rounded-lg bg-[#F3F1EC] px-2.5 py-1 text-center font-mono text-[12px] font-medium text-[#111214]">
                  {item.duration}
                </span>
                <div>
                  <h3 className="text-[15.5px] font-semibold text-[#111214]">
                    {idx + 1}. {item.title}
                  </h3>
                  <p className="mt-1 text-[14px] text-[#52555A]">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
