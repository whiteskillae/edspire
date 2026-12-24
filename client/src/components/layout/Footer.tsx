import Link from "next/link";
import { Logo } from "./Logo";
import { COURSES } from "@/data/academy";

export function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--background)]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-4">
            <Logo />
            <p className="max-w-xs text-[14px] leading-relaxed text-[var(--muted-foreground)]">
              Learn. Create. Inspire. Practical filmmaking, VFX, editing and
              cinematography education in the United Arab Emirates.
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 font-mono text-[11px] text-[var(--muted-foreground)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#a8d946]" />
              AED 100 Workshop · Launch Draft
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8">
            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--subtle)] mb-4">
                Menu
              </h3>
              <ul className="space-y-2.5 text-[14px] text-[var(--muted-foreground)]">
                <li><Link href="/" className="hover:text-[var(--foreground)]">Home</Link></li>
                <li><Link href="/about" className="hover:text-[var(--foreground)]">About Us</Link></li>
                <li><Link href="/courses" className="hover:text-[var(--foreground)]">Courses</Link></li>
                <li><Link href="/workshops" className="hover:text-[var(--foreground)]">Workshops</Link></li>
                <li><Link href="/gallery" className="hover:text-[var(--foreground)]">Gallery</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--subtle)] mb-4">
                Company
              </h3>
              <ul className="space-y-2.5 text-[14px] text-[var(--muted-foreground)]">
                {COURSES.map((c) => (
                  <li key={c.slug}>
                    <Link href={`/courses/${c.slug}`} className="hover:text-[var(--foreground)]">
                      {c.shortTitle}
                    </Link>
                  </li>
                ))}
                <li><Link href="/contact" className="hover:text-[var(--foreground)]">Contact</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--subtle)] mb-4">
                Portals &amp; Legal
              </h3>
              <ul className="space-y-2.5 text-[14px] text-[var(--muted-foreground)]">
                <li><Link href="/login" className="hover:text-[var(--foreground)]">Sign in</Link></li>
                <li><Link href="/dashboard" className="hover:text-[var(--foreground)]">Student Dashboard</Link></li>
                <li><Link href="/admin" className="hover:text-[var(--foreground)]">Admin Console</Link></li>
                <li><Link href="/payment" className="hover:text-[var(--foreground)]">Payment Portal</Link></li>
                <li><Link href="/privacy-policy" className="hover:text-[var(--foreground)]">Privacy Policy</Link></li>
                <li><Link href="/refund-policy" className="hover:text-[var(--foreground)]">Refund Policy</Link></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-[var(--border)] pt-6 text-[12.5px] text-[var(--subtle)] sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 EDSPIR Academy. All rights reserved.</p>
          <p>Official email, phone, WhatsApp, venue &amp; social links pending confirmation.</p>
        </div>
      </div>
    </footer>
  );
}
