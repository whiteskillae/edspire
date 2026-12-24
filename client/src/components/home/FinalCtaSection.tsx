import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function FinalCtaSection() {
  return (
    <section className="bg-[var(--background)] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-[32px] bg-[#171717] px-6 py-16 text-center text-white sm:px-12 lg:py-24">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-white/80">
          <span className="h-1.5 w-1.5 rounded-full bg-[#a8d946]" />
          EDSPIR Academy · UAE
        </span>
        <h2 className="mx-auto mt-5 max-w-3xl text-[clamp(2rem,4.5vw,3.5rem)] font-semibold leading-[1.06] tracking-[-0.035em]">
          Start building something truly amazing today
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-[16px] text-white/70">
          Book your AED 100 introductory workshop seat or explore our four-week
          foundation tracks in filmmaking, VFX, editing and cinematography.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/workshops/register"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#a8d946] px-6 py-3.5 text-[14.5px] font-semibold text-[#0a0a0a] transition-colors hover:bg-[#97c836] focus-ring sm:w-auto"
          >
            Register for AED 100 workshop
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/courses"
            className="inline-flex w-full items-center justify-center rounded-full border border-white/20 px-6 py-3.5 text-[14.5px] font-medium text-white transition-colors hover:bg-white/10 focus-ring sm:w-auto"
          >
            Explore courses
          </Link>
        </div>
      </div>
    </section>
  );
}
