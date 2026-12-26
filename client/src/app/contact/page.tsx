import type { Metadata } from "next";
import {
  Camera,
  Clock,
  Globe,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Play,
  Share2,
} from "lucide-react";
import { EnquiryForm } from "@/components/forms/EnquiryForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Send a general or course enquiry to EDSPIR Academy in the United Arab Emirates.",
};

const SOCIAL_LINKS = [
  { label: "Instagram", icon: Camera, note: "Pending handle" },
  { label: "YouTube", icon: Play, note: "Pending handle" },
  { label: "LinkedIn", icon: Share2, note: "Pending handle" },
  { label: "Website", icon: Globe, note: "Pending domain" },
];

export default function ContactPage() {
  return (
    <div className="bg-[var(--background)] px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div className="mx-auto max-w-[1400px] space-y-12">
        {/* Section — Light-theme Aura-inspired rounded curved-ribbon frame */}
        <section className="relative overflow-hidden rounded-[2.5rem] border border-[var(--border)] bg-[var(--card)] shadow-[0_24px_64px_-24px_rgba(0,0,0,0.12)] min-h-[600px] flex flex-col justify-between">
          {/* Curved Ribbon SVG (Light theme lime + soft amber/emerald accent) */}
          <div className="pointer-events-none absolute inset-0 z-0">
            <svg
              viewBox="0 0 1440 760"
              preserveAspectRatio="none"
              className="h-full w-full"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="contactRibbonGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#a8d946" stopOpacity="0.45" />
                  <stop offset="45%" stopColor="#d9f99d" stopOpacity="0.42" />
                  <stop offset="100%" stopColor="#e4ebf2" stopOpacity="0.65" />
                </linearGradient>
                <linearGradient id="contactRibbonSide" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#f5f5f5" stopOpacity="0.2" />
                  <stop offset="100%" stopColor="#a8d946" stopOpacity="0.14" />
                </linearGradient>
              </defs>
              <path
                d="M520 -80 Q 520 180, 820 180 L 1220 180 Q 1420 180, 1420 320 Q 1420 420, 1120 420 L 820 420 Q 520 420, 520 640 L 520 860 L 1540 860 L 1540 -80 Z"
                fill="url(#contactRibbonGrad)"
              />
              <path
                d="M520 560 Q 520 420, 820 420 L 1120 420 Q 1420 420, 1420 560 L 1420 860 L 520 860 Z"
                fill="url(#contactRibbonSide)"
              />
            </svg>
          </div>

          {/* Main Grid */}
          <div className="relative z-10 grid flex-grow grid-cols-1 gap-10 p-8 sm:p-12 lg:grid-cols-12 lg:items-center">
            {/* Left Side Dot Indicators */}
            <div
              aria-hidden="true"
              className="hidden lg:flex lg:col-span-1 flex-col items-center justify-center gap-5 opacity-40"
            >
              <span className="h-2.5 w-2.5 rounded-full bg-[#a8d946]" />
              <span className="h-2.5 w-2.5 rounded-full border border-[var(--foreground)]" />
              <span className="h-2.5 w-2.5 rounded-full border border-[var(--foreground)]" />
              <span className="h-2.5 w-2.5 rounded-full border border-[var(--foreground)]" />
            </div>

            {/* Headline Column */}
            <div className="lg:col-span-6 space-y-5">
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--background)]/90 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--muted-foreground)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#a8d946]" />
                Contact EDSPIR Academy
              </span>
              <h1 className="text-[clamp(2.8rem,6.4vw,5.25rem)] font-semibold leading-[0.94] tracking-[-0.04em] text-[var(--foreground)]">
                <span className="block">Start a</span>
                <span className="block text-[var(--muted-foreground)]">Creative</span>
                <span className="block">Conversation</span>
              </h1>
              <p className="max-w-md text-[16px] leading-[1.65] text-[var(--muted-foreground)]">
                Ask about our four foundation programmes, the AED 100 introductory
                workshop, schedules, equipment or group enquiries.
              </p>
            </div>

            {/* Right Info Blocks */}
            <div className="lg:col-span-5 grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--background)]/85 p-5 backdrop-blur-md">
                <h2 className="text-[17px] font-semibold text-[var(--foreground)]">
                  General Enquiries
                </h2>
                <p className="mt-2 text-[13.5px] leading-relaxed text-[var(--muted-foreground)]">
                  Questions about academy launch dates, venues, or beginner
                  readiness.
                </p>
              </div>
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--background)]/85 p-5 backdrop-blur-md">
                <h2 className="text-[17px] font-semibold text-[var(--foreground)]">
                  Course Guidance
                </h2>
                <p className="mt-2 text-[13.5px] leading-relaxed text-[var(--muted-foreground)]">
                  Get help choosing between VFX, Editing, Cinematography or
                  Direction.
                </p>
              </div>
            </div>
          </div>

          {/* Bottom Floating Social & Quick-Info Dock */}
          <div className="relative z-10 mx-4 mb-4 flex flex-col items-center justify-between gap-4 rounded-3xl border border-[var(--border)] bg-[var(--background)]/90 px-5 py-3.5 shadow-lg backdrop-blur-xl sm:mx-8 sm:mb-8 lg:flex-row">
            <div className="flex flex-wrap items-center gap-2">
              {SOCIAL_LINKS.map(({ label, icon: Icon, note }) => (
                <div
                  key={label}
                  title={`${label} — ${note}`}
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--card)] px-3 py-2 text-[12.5px] font-medium text-[var(--foreground)]"
                >
                  <Icon className="h-4 w-4 text-[#5c8f0e]" />
                  <span>{label}</span>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap items-center justify-center gap-5 text-[12.5px] text-[var(--muted-foreground)]">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#5c8f0e]" />
                United Arab Emirates
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-[#5c8f0e]" />
                Hours pending confirmation
              </span>
            </div>
          </div>
        </section>

        {/* Form + Official Contact Details Grid */}
        <section className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-3xl border border-[var(--border)] bg-[var(--card)] p-6 sm:p-7 shadow-[var(--soft-shadow)] space-y-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#5c8f0e]">
                Official Contact — Pending Approval
              </p>
              {[
                {
                  icon: Mail,
                  label: "Official Email",
                  value: "To be confirmed before public launch",
                },
                {
                  icon: Phone,
                  label: "Telephone",
                  value: "Official UAE number pending approval",
                },
                {
                  icon: MessageCircle,
                  label: "WhatsApp",
                  value: "Approved WhatsApp number to be added",
                },
                {
                  icon: MapPin,
                  label: "Campus / Venue",
                  value: "United Arab Emirates (map pin pending)",
                },
                {
                  icon: Clock,
                  label: "Business Hours",
                  value: "To be confirmed before launch",
                },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--surface-muted)] text-[var(--foreground)]">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-[13px] font-medium text-[var(--foreground)]">
                      {label}
                    </p>
                    <p className="text-[13px] text-[var(--muted-foreground)]">
                      {value}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <EnquiryForm />
          </div>
        </section>
      </div>
    </div>
  );
}
