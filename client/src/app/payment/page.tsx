"use client";

import { useState } from "react";
import Link from "next/link";
import { CreditCard, Info, Lock, Receipt } from "lucide-react";
import { ACADEMY_INFO, COURSES } from "@/data/academy";
import { SectionHeading } from "@/components/ui/SectionHeading";

export default function PaymentPage() {
  const [selectedItem, setSelectedItem] = useState("workshop");

  const options = [
    {
      id: "workshop",
      title: "Introductory Live Workshop",
      subtitle: "Proposed 3-hour session · AED 100",
      amount: ACADEMY_INFO.workshopFeeAED,
    },
    ...COURSES.map((c) => ({
      id: c.slug,
      title: c.title,
      subtitle: `4 Weeks · Proposed offer (regular AED ${c.regularPriceAED.toLocaleString()})`,
      amount: c.offerPriceAED,
    })),
  ];

  const active = options.find((o) => o.id === selectedItem) || options[0];

  return (
    <div className="bg-[#FAF9F6] py-16 lg:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="AED Payment Portal"
          title="Payment gateway interface — ready for Phase 3."
          description="Live card processing is intentionally disabled during Phase 1 frontend review. Select an item below to preview the checkout summary layout."
        />

        <div className="mt-8 flex items-start gap-3 rounded-2xl border border-[var(--border)] bg-white p-4 text-[13.5px] text-[#52555A]">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#B84226]" />
          <p>
            <strong>No real charges:</strong> Connect a UAE-supported provider
            (Stripe UAE, Telr, PayTabs, Ziina or Network International) and
            webhook verification on the Render backend before enabling live
            payments.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-3">
            {options.map((item) => {
              const selected = item.id === selectedItem;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedItem(item.id)}
                  className={`flex w-full items-center justify-between gap-4 rounded-[16px] border p-4 text-left transition-all focus-ring ${
                    selected
                      ? "border-[#111214] bg-white shadow-[var(--shadow-card)]"
                      : "border-[var(--border)] bg-white/70 hover:bg-white"
                  }`}
                >
                  <div>
                    <p className="text-[15px] font-semibold text-[#111214]">
                      {item.title}
                    </p>
                    <p className="mt-0.5 text-[12.5px] text-[#767A82]">
                      {item.subtitle}
                    </p>
                  </div>
                  <span className="shrink-0 font-mono text-[14px] font-semibold text-[#111214]">
                    AED {item.amount.toLocaleString()}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-[20px] hairline-card p-6 space-y-5">
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-4">
                <span className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#111214]">
                  <Receipt className="h-4 w-4 text-[#B84226]" />
                  Order Summary
                </span>
                <span className="font-mono text-[11px] text-[#767A82]">AED</span>
              </div>

              <div className="space-y-2.5 text-[14px]">
                <div className="flex justify-between gap-3">
                  <span className="text-[#52555A]">{active.title}</span>
                  <span className="font-mono font-medium text-[#111214]">
                    AED {active.amount.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between gap-3 text-[13px] text-[#767A82]">
                  <span>VAT / Tax treatment</span>
                  <span>To be confirmed</span>
                </div>
                <div className="flex justify-between border-t border-[var(--border)] pt-3 text-[16px] font-semibold text-[#111214]">
                  <span>Total (preview)</span>
                  <span className="font-mono">
                    AED {active.amount.toLocaleString()}
                  </span>
                </div>
              </div>

              <div className="rounded-xl border border-dashed border-[var(--border-strong)] bg-[#FAF9F6] p-4 text-center">
                <CreditCard className="mx-auto h-5 w-5 text-[#767A82]" />
                <p className="mt-2 text-[13px] font-medium text-[#111214]">
                  Payment Gateway Slot
                </p>
                <p className="mt-1 text-[12px] text-[#767A82]">
                  Hosted checkout / Apple Pay / Card fields mount here once provider keys are configured.
                </p>
              </div>

              <button
                type="button"
                disabled
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#111214]/40 px-5 py-3 text-[14px] font-medium text-white cursor-not-allowed"
              >
                <Lock className="h-4 w-4" />
                Checkout Disabled (Phase 1 Preview)
              </button>

              <p className="text-center text-[12px] text-[#767A82]">
                Review{" "}
                <Link href="/refund-policy" className="underline text-[#111214]">
                  Refund Policy
                </Link>{" "}
                &{" "}
                <Link href="/terms" className="underline text-[#111214]">
                  Terms
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
