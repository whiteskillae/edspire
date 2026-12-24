import Link from "next/link";
import { Logo } from "./Logo";
import { COURSES } from "@/data/academy";

export function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--background)]">
      <div className="mx-auto max-w-[1440px] px-6 py-16 lg:px-10 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-4">
            <Logo />
            <p className="max-w-xs text-[14.5px] leading-relaxed text-[var(--muted-foreground)]">
              Learn. Create. Inspire. A calm, practical filmmaking and creative
              media academy in the United Arab Emirates.
            </p>
            <p className="inline-flex items-center gap-2 rounded-full bg-[var(--canvas-surface)] px-3 py-1 text-[12px] font-medium text-[var(--ui-ink)]">
              AED 100 introductory workshop · UAE
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <p className="text-[12.5px] font-medium text-[var(--muted-foreground)] mb-4">
                Around here
              </p>
              <ul className="space-y-2.5 text-[14px] text-[var(--foreground)]">
                <li><Link href="/#why-edspir" className="hover:opacity-70 transition-opacity">Why EDSPIR</Link></li>
                <li><Link href="/#process" className="hover:opacity-70 transition-opacity">The process</Link></li>
                <li><Link href="/about" className="hover:opacity-70 transition-opacity">About the academy</Link></li>
                <li><Link href="/workshops" className="hover:opacity-70 transition-opacity">Intro workshop</Link></li>
                <li><Link href="/gallery" className="hover:opacity-70 transition-opacity">Creative gallery</Link></li>
                <li><Link href="/contact" className="hover:opacity-70 transition-opacity">Contact us</Link></li>
              </ul>
            </div>

            <div>
              <p className="text-[12.5px] font-medium text-[var(--muted-foreground)] mb-4">
                A few starting points
              </p>
              <ul className="space-y-2.5 text-[14px] text-[var(--foreground)]">
                {COURSES.map((course) => (
                  <li key={course.slug}>
                    <Link
                      href={`/courses/${course.slug}`}
                      className="hover:opacity-70 transition-opacity"
                    >
                      {course.shortTitle}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href="/courses" className="hover:opacity-70 transition-opacity">
                    All programmes
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-[12.5px] font-medium text-[var(--muted-foreground)] mb-4">
                Portals & policies
              </p>
              <ul className="space-y-2.5 text-[14px] text-[var(--foreground)]">
                <li><Link href="/login" className="hover:opacity-70 transition-opacity">Sign in</Link></li>
                <li><Link href="/dashboard" className="hover:opacity-70 transition-opacity">Student dashboard</Link></li>
                <li><Link href="/admin" className="hover:opacity-70 transition-opacity">Admin console</Link></li>
                <li><Link href="/payment" className="hover:opacity-70 transition-opacity">Payment portal</Link></li>
                <li><Link href="/privacy-policy" className="hover:opacity-70 transition-opacity">Privacy</Link></li>
                <li><Link href="/terms" className="hover:opacity-70 transition-opacity">Terms & refund</Link></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-[var(--border)] pt-6 text-[12.5px] text-[var(--muted-foreground)] sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 EDSPIR Academy. All rights reserved.</p>
          <p>Official contact, venue &amp; social details pending confirmation.</p>
        </div>
      </div>
    </footer>
  );
}
