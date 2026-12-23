import Link from "next/link";
import { ArrowRight, Calendar, Clock, MapPin } from "lucide-react";
import { ACADEMY_INFO, WORKSHOP_AGENDA } from "@/data/academy";

export function WorkshopSection() {
  return (
    <section className="border-b border-[var(--border)] bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-[24px] bg-[#111214] text-white shadow-[0_24px_60px_-24px_rgba(17,18,20,0.35)]">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Copy Column */}
            <div className="p-7 sm:p-10 lg:col-span-6 lg:p-12 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-white/80">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#E0684B]" />
                  Introductory Live Workshop
                </div>

                <h2 className="mt-6 text-[clamp(1.85rem,3.4vw,2.75rem)] font-semibold leading-[1.1] tracking-[-0.025em]">
                  Your Creative Journey Starts Here.
                </h2>

                <p className="mt-4 max-w-lg text-[15.5px] leading-[1.65] text-white/75">
                  Before committing to a four-week programme, experience EDSPIR
                  Academy live. Watch practical demonstrations across editing,
                  VFX, cinematography and direction, participate in a guided
                  exercise, and ask questions about the right track for you.
                </p>

                <div className="mt-7 flex flex-wrap gap-3">
                  <div className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2 text-[13px] text-white/85">
                    <Clock className="h-4 w-4 text-[#E0684B]" />
                    3-hour proposed session
                  </div>
                  <div className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2 text-[13px] text-white/85">
                    <Calendar className="h-4 w-4 text-[#E0684B]" />
                    {ACADEMY_INFO.workshopStartNote}
                  </div>
                  <div className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2 text-[13px] text-white/85">
                    <MapPin className="h-4 w-4 text-[#E0684B]" />
                    Venue to be confirmed
                  </div>
                </div>
              </div>

              <div className="mt-9 flex flex-col gap-4 border-t border-white/10 pt-7 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-white/55">
                    Registration fee
                  </span>
                  <p className="text-[28px] font-semibold leading-none mt-1">
                    AED {ACADEMY_INFO.workshopFeeAED}
                    <span className="ml-2 text-[13px] font-normal text-white/55">
                      per participant
                    </span>
                  </p>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  <Link
                    href="/workshops/register"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-[14px] font-medium text-[#111214] transition-colors hover:bg-[#F3F1EC] focus-ring"
                  >
                    Register Now
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/contact?type=general"
                    className="inline-flex items-center justify-center rounded-full border border-white/20 px-4 py-3 text-[14px] font-medium text-white transition-colors hover:bg-white/10 focus-ring"
                  >
                    Enquire
                  </Link>
                </div>
              </div>
            </div>

            {/* Right Agenda Timeline */}
            <div className="border-t border-white/10 bg-white/[0.03] p-7 sm:p-10 lg:col-span-6 lg:border-l lg:border-t-0 lg:p-12">
              <div className="flex items-center justify-between mb-6">
                <p className="font-mono text-[11.5px] uppercase tracking-[0.12em] text-white/60">
                  Proposed 3-Hour Session Agenda
                </p>
                <span className="font-mono text-[11px] text-white/45">
                  Subject to confirmation
                </span>
              </div>

              <div className="divide-y divide-white/10">
                {WORKSHOP_AGENDA.map((item, idx) => (
                  <div
                    key={item.title}
                    className="flex items-start gap-4 py-3.5 first:pt-0 last:pb-0"
                  >
                    <span className="mt-0.5 w-16 shrink-0 rounded-md bg-white/10 px-2 py-1 text-center font-mono text-[11.5px] text-white/90">
                      {item.duration}
                    </span>
                    <div className="min-w-0">
                      <p className="text-[14.5px] font-medium text-white">
                        {idx + 1}. {item.title}
                      </p>
                      <p className="mt-0.5 text-[13px] leading-relaxed text-white/65">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
