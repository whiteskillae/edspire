import type { Metadata } from "next";

export const metadata: Metadata = { title: "Refund & Cancellation Policy" };

export default function RefundPolicyPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:py-24">
      <p className="font-mono text-[11.5px] uppercase tracking-[0.14em] text-[#B84226]">
        Legal · Draft Pending Approval
      </p>
      <h1 className="mt-3 text-[34px] font-semibold tracking-[-0.025em] text-[#111214]">
        Refund & Cancellation Policy
      </h1>
      <div className="mt-8 space-y-5 text-[15px] leading-[1.75] text-[#52555A]">
        <p className="rounded-xl border border-[var(--border)] bg-white p-4 text-[13.5px]">
          Written refund, transfer and cancellation terms for the AED 100
          workshop and four-week foundation courses must be approved before
          live payments are enabled.
        </p>
        <p>
          Final terms will specify eligibility windows, batch rescheduling
          rules, processing timelines and refund contact procedures once the
          academy&apos;s payment provider is selected.
        </p>
      </div>
    </article>
  );
}
