import type { Metadata } from "next";

export const metadata: Metadata = { title: "Terms & Conditions" };

export default function TermsPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:py-24">
      <p className="font-mono text-[11.5px] uppercase tracking-[0.14em] text-[#B84226]">
        Legal · Draft Pending Approval
      </p>
      <h1 className="mt-3 text-[34px] font-semibold tracking-[-0.025em] text-[#111214]">
        Terms & Conditions
      </h1>
      <div className="mt-8 space-y-5 text-[15px] leading-[1.75] text-[#52555A]">
        <p className="rounded-xl border border-[var(--border)] bg-white p-4 text-[13.5px]">
          This draft outlines the sections required prior to live enrolments.
          Official UAE regulatory, tax and academy policy wording must be
          approved by management before public advertising.
        </p>
        <p>
          All launch programmes are beginner-friendly foundation courses with no
          guarantee of employment, income or advanced professional accreditation.
        </p>
        <p>
          Proposed pricing, batch schedules, venue details, equipment access
          and offer conditions will be confirmed in writing before payments are
          accepted.
        </p>
      </div>
    </article>
  );
}
