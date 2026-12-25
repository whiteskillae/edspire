import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Logo } from "./Logo";
import { COURSES } from "@/data/academy";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-[var(--border)] bg-[var(--background)]">
      <div className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8 lg:pt-20">
        {/* Full Sitemap Columns ("Footer 9" inspired layout) */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-5">
            <Logo />
            <p className="max-w-xs text-[14.5px] leading-relaxed text-[var(--muted-foreground)]">
              Learn. Create. Inspire. Practical filmmaking, VFX, editing and
              cinematography education in the United Arab Emirates.
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1.5 font-mono text-[11px] text-[var(--muted-foreground)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#a8d946]" />
              Introductory Workshop · AED 100
            </div>
            <div>
              <Link
                href="/workshops/register"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#171717] px-5 py-2.5 text-[13.5px] font-medium text-white hover:bg-black focus-ring dark:bg-[#a8d946] dark:text-[#0a0a0a]"
              >
                Register for workshop
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--subtle)] mb-4">
                Academy
              </h3>
              <ul className="space-y-2.5 text-[14px] text-[var(--muted-foreground)]">
                <li><Link href="/" className="hover:text-[var(--foreground)]">Home</Link></li>
                <li><Link href="/about" className="hover:text-[var(--foreground)]">About Us</Link></li>
                <li><Link href="/workshops" className="hover:text-[var(--foreground)]">Workshops</Link></li>
                <li><Link href="/gallery" className="hover:text-[var(--foreground)]">Gallery</Link></li>
                <li><Link href="/blogs" className="hover:text-[var(--foreground)]">Blogs</Link></li>
                <li><Link href="/contact" className="hover:text-[var(--foreground)]">Contact</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--subtle)] mb-4">
                Programmes
              </h3>
              <ul className="space-y-2.5 text-[14px] text-[var(--muted-foreground)]">
                <li><Link href="/courses" className="hover:text-[var(--foreground)]">All Courses</Link></li>
                {COURSES.map((c) => (
                  <li key={c.slug}>
                    <Link href={`/courses/${c.slug}`} className="hover:text-[var(--foreground)]">
                      {c.shortTitle}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--subtle)] mb-4">
                Portals
              </h3>
              <ul className="space-y-2.5 text-[14px] text-[var(--muted-foreground)]">
                <li><Link href="/login" className="hover:text-[var(--foreground)]">Sign in</Link></li>
                <li><Link href="/enrolment" className="hover:text-[var(--foreground)]">Enrolment</Link></li>
                <li><Link href="/dashboard" className="hover:text-[var(--foreground)]">Student Dashboard</Link></li>
                <li><Link href="/admin" className="hover:text-[var(--foreground)]">Admin Console</Link></li>
                <li><Link href="/payment" className="hover:text-[var(--foreground)]">Payment Portal</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--subtle)] mb-4">
                Legal
              </h3>
              <ul className="space-y-2.5 text-[14px] text-[var(--muted-foreground)]">
                <li><Link href="/privacy-policy" className="hover:text-[var(--foreground)]">Privacy Policy</Link></li>
                <li><Link href="/terms" className="hover:text-[var(--foreground)]">Terms &amp; Conditions</Link></li>
                <li><Link href="/refund-policy" className="hover:text-[var(--foreground)]">Refund Policy</Link></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Utility bar */}
        <div className="mt-14 flex flex-col gap-2 border-t border-[var(--border)] pt-6 text-[12.5px] text-[var(--subtle)] sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 EDSPIR Academy. All rights reserved.</p>
          <p>Official email, phone, WhatsApp, venue &amp; social links pending confirmation.</p>
        </div>

        {/* Giant full-width wordmark */}
        <div
          aria-hidden="true"
          className="mt-8 select-none overflow-hidden text-center leading-[0.82]"
        >
          <span className="block font-semibold uppercase tracking-[-0.055em] text-[var(--foreground)]/[0.085] text-[clamp(4.8rem,20vw,18rem)]">
            EDSPIR
          </span>
        </div>
      </div>
    </footer>
  );
}
