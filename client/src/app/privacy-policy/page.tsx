import type { Metadata } from "next";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPolicyPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:py-24">
      <p className="font-mono text-[11.5px] uppercase tracking-[0.14em] text-[#B84226]">
        Legal · Draft Pending Approval
      </p>
      <h1 className="mt-3 text-[34px] font-semibold tracking-[-0.025em] text-[#111214]">
        Privacy Policy
      </h1>
      <div className="mt-8 space-y-5 text-[15px] leading-[1.75] text-[#52555A]">
        <p className="rounded-xl border border-[var(--border)] bg-white p-4 text-[13.5px]">
          This policy page is a structural placeholder prepared for EDSPIR
          Academy&apos;s Phase 1 frontend review. Final legal wording must be
          reviewed and approved by academy management before public launch.
        </p>
        <p>
          EDSPIR Academy intends to collect only the personal information you
          voluntarily submit during workshop registration, course enrolment or
          enquiry (such as your full name, email address, phone number,
          preferred programme and consent record).
        </p>
        <p>
          Data handling, retention periods, third-party processors (hosting,
          email, CRM and AED payment gateway) and your access/deletion rights
          will be formally documented here prior to production launch.
        </p>
      </div>
    </article>
  );
}
