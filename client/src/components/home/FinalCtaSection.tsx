import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function FinalCtaSection() {
  return (
    <section className="bg-[#FAF9F6] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-[24px] border border-[var(--border)] bg-white px-6 py-14 text-center shadow-[var(--shadow-card)] sm:px-12 lg:py-20">
          <p className="font-mono text-[11.5px] uppercase tracking-[0.14em] text-[#B84226]">
            Start With Foundations
          </p>
          <h2 className="mx-auto mt-3 max-w-2xl text-[clamp(1.9rem,3.6vw,3rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-[#111214]">
            Ready to Create Something Extraordinary?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-[16px] leading-[1.65] text-[#52555A]">
            Explore our four foundation programmes, start with the AED 100
            introductory workshop, or reach out with your questions.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/courses"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#111214] px-6 py-3 text-[14px] font-medium text-white transition-colors hover:bg-[#23252A] focus-ring sm:w-auto"
            >
              Explore Programmes
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/workshops/register"
              className="inline-flex w-full items-center justify-center rounded-full border border-[var(--border-strong)] bg-white px-6 py-3 text-[14px] font-medium text-[#111214] transition-colors hover:bg-[#F3F1EC] focus-ring sm:w-auto"
            >
              Register for Workshop
            </Link>
            <Link
              href="/contact"
              className="inline-flex w-full items-center justify-center rounded-full px-5 py-3 text-[14px] font-medium text-[#52555A] transition-colors hover:text-[#111214] focus-ring sm:w-auto"
            >
              Contact Our Team
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
