"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { GENERAL_FAQS } from "@/data/academy";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="border-b border-[var(--border)] bg-white py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-5">
          <SectionHeading
            eyebrow="Frequently Asked Questions"
            title="Clear answers before you enrol."
            description="Only confirmed academy details are presented here. Pending schedule, venue and equipment notes are transparently marked for approval."
          />
        </div>

        <div className="lg:col-span-7 divide-y divide-[var(--border)] rounded-[18px] border border-[var(--border)] bg-[#FAF9F6] px-5 sm:px-7">
          {GENERAL_FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={faq.question} className="py-4 sm:py-5">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 text-left focus-ring rounded-lg"
                >
                  <span className="text-[15.5px] font-medium text-[#111214]">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[#767A82] transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-[#111214]" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="pt-3 pr-8 text-[14.5px] leading-[1.65] text-[#52555A]">
                    <p>{faq.answer}</p>
                    {faq.statusNote && (
                      <p className="mt-2 inline-block rounded-md bg-white px-2.5 py-1 font-mono text-[11px] text-[#767A82] border border-[var(--border)]">
                        Note: {faq.statusNote}
                      </p>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
