"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { GENERAL_FAQS } from "@/data/academy";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="border-t border-[var(--border)] bg-[var(--surface)]/70 backdrop-blur-[2px] py-20 lg:py-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--subtle)]">
            FAQ
          </p>
          <h2 className="mt-3 text-[clamp(2rem,3.6vw,3rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-[var(--foreground)]">
            Everything you need to know
          </h2>
        </div>

        <div className="mt-10 space-y-3">
          {GENERAL_FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={faq.question}
                className="rounded-2xl border border-[var(--border)] bg-[var(--card)] overflow-hidden"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left focus-ring"
                >
                  <span className="text-[15.5px] font-medium text-[var(--foreground)]">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[var(--subtle)] transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-[var(--foreground)]" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-[var(--border)] px-5 pb-5 pt-3.5 text-[14.5px] leading-[1.65] text-[var(--muted-foreground)]">
                    <p>{faq.answer}</p>
                    {faq.statusNote && (
                      <p className="mt-2 inline-block rounded-md bg-[var(--surface-muted)] px-2.5 py-1 font-mono text-[11px] text-[var(--subtle)]">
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
