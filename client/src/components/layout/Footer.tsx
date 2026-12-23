import Link from "next/link";
import { Logo } from "./Logo";
import { ACADEMY_INFO, COURSES } from "@/data/academy";

export function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[#FFFFFF]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <Logo />
            <p className="max-w-sm text-[14px] leading-relaxed text-[#52555A]">
              {ACADEMY_INFO.tagline} A practical, beginner-friendly creative media
              and filmmaking academy based in the {ACADEMY_INFO.market}.
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[#FAF9F6] px-3 py-1.5 text-[12px] text-[#52555A]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#0F5C48]" />
              Phase 1 Frontend Preview — Official contact details pending approval
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-[12px] font-mono uppercase tracking-[0.09em] text-[#767A82] mb-4">
              Academy
            </h3>
            <ul className="space-y-2.5 text-[14px] text-[#52555A]">
              <li><Link href="/" className="hover:text-[#111214] transition-colors">Home</Link></li>
              <li><Link href="/about" className="hover:text-[#111214] transition-colors">About Us</Link></li>
              <li><Link href="/workshops" className="hover:text-[#111214] transition-colors">Workshops</Link></li>
              <li><Link href="/gallery" className="hover:text-[#111214] transition-colors">Gallery</Link></li>
              <li><Link href="/contact" className="hover:text-[#111214] transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Programmes */}
          <div>
            <h3 className="text-[12px] font-mono uppercase tracking-[0.09em] text-[#767A82] mb-4">
              Programmes
            </h3>
            <ul className="space-y-2.5 text-[14px] text-[#52555A]">
              {COURSES.map((course) => (
                <li key={course.slug}>
                  <Link
                    href={`/courses/${course.slug}`}
                    className="hover:text-[#111214] transition-colors"
                  >
                    {course.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/workshops/register"
                  className="font-medium text-[#B84226] hover:underline"
                >
                  AED 100 Workshop →
                </Link>
              </li>
            </ul>
          </div>

          {/* Portal & Legal */}
          <div>
            <h3 className="text-[12px] font-mono uppercase tracking-[0.09em] text-[#767A82] mb-4">
              Portals & Policies
            </h3>
            <ul className="space-y-2.5 text-[14px] text-[#52555A]">
              <li><Link href="/login" className="hover:text-[#111214] transition-colors">Student / Staff Login</Link></li>
              <li><Link href="/dashboard" className="hover:text-[#111214] transition-colors">Student Dashboard</Link></li>
              <li><Link href="/admin" className="hover:text-[#111214] transition-colors">Admin Console</Link></li>
              <li><Link href="/payment" className="hover:text-[#111214] transition-colors">Payment Portal</Link></li>
              <li><Link href="/privacy-policy" className="hover:text-[#111214] transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-[#111214] transition-colors">Terms & Conditions</Link></li>
              <li><Link href="/refund-policy" className="hover:text-[#111214] transition-colors">Refund Policy</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-[var(--border)] pt-6 text-[12.5px] text-[#767A82] sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {ACADEMY_INFO.name}. All rights reserved.</p>
          <p>
            Official email, phone, WhatsApp, location & social links will be published once confirmed.
          </p>
        </div>
      </div>
    </footer>
  );
}
