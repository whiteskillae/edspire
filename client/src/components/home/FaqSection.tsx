"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { GENERAL_FAQS } from "@/data/academy";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-[var(--background)] py-20 lg:py-28">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 px-6 lg:grid-cols-12 lg:px-10">
        <div className="lg:col-span-5">
          <h2 className="text-[clamp(1.9rem,3.4vw,2.75rem)] font-medium leading-[1.1] tracking-[-0.03em] text-[var(--foreground)]">
            A few good answers.
          </h2>
          <p className="mt-4 max-w-sm text-[15.5px] leading-[1.6] text-[var(--muted-foreground)]">
            Confirmed details are answered directly; pending venue, schedule and
            equipment items are transparently marked.
          </p>
        </div>

        <div className="lg:col-span-7 divide-y divide-[var(--border)] border-t border-b border-[var(--border)]">
          {GENERAL_FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={faq.question} className="py-5">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 text-left focus-ring rounded-lg"
                >
                  <h3 className="text-[17px] font-medium text-[var(--foreground)]">
                    {faq.question}
                  </h3>
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--ui-soft)] text-[var(--foreground)]">
                    {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  </span>
                </button>
                {isOpen && (
                  <div className="pt-3 pr-10 text-[15px] leading-[1.65] text-[var(--muted-foreground)]">
                    <p>{faq.answer}</p>
                    {faq.statusNote && (
                      <p className="mt-2 inline-block rounded-full bg-[var(--ui-soft)] px-3 py-1 text-[12px] text-[var(--ui-muted)]">
                        {faq.statusNote}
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
