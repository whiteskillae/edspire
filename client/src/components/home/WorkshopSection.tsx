import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

const PLANS = [
  {
    name: "Starter",
    badge: "Intro Workshop",
    price: "AED 100",
    unit: "/ participant",
    description: "Experience our live teaching approach before committing to a full track.",
    highlighted: false,
    ctaLabel: "Register for workshop",
    ctaHref: "/workshops/register",
    features: [
      "Proposed 3-hour live session",
      "Video editing & VFX live demos",
      "Camera, framing & lighting walkthrough",
      "Mini storytelling & direction exercise",
      "Q&A and track guidance",
    ],
  },
  {
    name: "Foundation",
    badge: "Launch Offer*",
    price: "AED 750–1,000*",
    unit: "/ 4-week track",
    description: "Complete one structured four-week foundation programme with a final project.",
    highlighted: true,
    ctaLabel: "Enrol in a programme",
    ctaHref: "/enrolment",
    features: [
      "VFX, 2D & 3D Animation — AED 1,000*",
      "Video Editing — AED 800*",
      "Cinematography — AED 1,000*",
      "Film Direction & Filmmaking — AED 750*",
      "Weekly exercises & instructor feedback",
    ],
  },
  {
    name: "Future & Groups",
    badge: "Coming Later",
    price: "Custom",
    unit: "/ enquiry",
    description: "Specialised masterclasses, advanced tracks and group cohorts planned post-launch.",
    highlighted: false,
    ctaLabel: "Contact our team",
    ctaHref: "/contact",
    features: [
      "Future advanced filmmaking tracks",
      "Specialised tool masterclasses",
      "Student / creator group enquiries",
      "Schedule & venue updates on request",
      "No unconfirmed commitments advertised",
    ],
  },
];

export function WorkshopSection() {
  return (
    <section id="pricing" className="border-t border-[var(--border)] bg-[var(--background)] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--subtle)]">
            Pricing
          </p>
          <h2 className="mt-3 text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[var(--foreground)]">
            Simple, transparent pricing
          </h2>
          <p className="mt-4 text-[16px] text-[var(--muted-foreground)]">
            Affordable entry through our introductory workshop and proposed
            launch rates for four-week foundation programmes.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {PLANS.map((plan) => (
            <div
              key={plan.name}
              className={`flex flex-col justify-between rounded-3xl p-7 ${
                plan.highlighted
                  ? "border-2 border-[#a8d946] bg-[#171717] text-white shadow-[0_24px_60px_-20px_rgba(0,0,0,0.3)]"
                  : "border border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] shadow-[var(--soft-shadow)]"
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <h3 className="text-[20px] font-semibold tracking-[-0.02em]">
                    {plan.name}
                  </h3>
                  <span
                    className={`rounded-full px-2.5 py-0.5 font-mono text-[10.5px] font-medium ${
                      plan.highlighted
                        ? "bg-[#a8d946] text-[#0a0a0a]"
                        : "bg-[var(--surface-muted)] text-[var(--muted-foreground)]"
                    }`}
                  >
                    {plan.badge}
                  </span>
                </div>
                <p
                  className={`mt-2.5 text-[14px] leading-relaxed ${
                    plan.highlighted ? "text-white/70" : "text-[var(--muted-foreground)]"
                  }`}
                >
                  {plan.description}
                </p>
                <div className="mt-6 flex items-baseline gap-1.5">
                  <span className="text-[34px] font-semibold tracking-[-0.03em]">
                    {plan.price}
                  </span>
                  <span
                    className={`text-[13px] ${
                      plan.highlighted ? "text-white/55" : "text-[var(--subtle)]"
                    }`}
                  >
                    {plan.unit}
                  </span>
                </div>

                <ul className="mt-6 space-y-3 text-[14px]">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <Check
                        className={`mt-0.5 h-4 w-4 shrink-0 ${
                          plan.highlighted ? "text-[#a8d946]" : "text-[var(--foreground)]"
                        }`}
                      />
                      <span className={plan.highlighted ? "text-white/85" : "text-[var(--muted-foreground)]"}>
                        {feat}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                href={plan.ctaHref}
                className={`mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-[14px] font-medium transition-colors focus-ring ${
                  plan.highlighted
                    ? "bg-[#a8d946] text-[#0a0a0a] hover:bg-[#97c836]"
                    : "bg-[#171717] text-white hover:bg-black dark:bg-white dark:text-[#0a0a0a]"
                }`}
              >
                {plan.ctaLabel}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ))}
        </div>

        <p className="mt-6 text-center text-[12px] text-[var(--subtle)]">
          *Proposed Christmas &amp; New Year launch pricing. Confirm offer dates,
          tax treatment and written refund terms prior to public advertising.
        </p>
      </div>
    </section>
  );
}
