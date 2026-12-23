"use client";

import Link from "next/link";
import {
  ArrowLeft,
  BookOpen,
  Calendar,
  CreditCard,
  FileText,
  Info,
  LayoutDashboard,
  Settings,
} from "lucide-react";
import { Logo } from "@/components/layout/Logo";
import { COURSES } from "@/data/academy";

export default function StudentDashboardPage() {
  return (
    <div className="min-h-screen bg-[#FAF9F6] flex flex-col lg:flex-row">
      {/* Sidebar */}
      <aside className="w-full border-b border-[var(--border)] bg-white lg:w-64 lg:border-b-0 lg:border-r flex flex-col justify-between">
        <div className="p-5">
          <Logo />
          <p className="mt-5 font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#767A82] px-2.5">
            Student Portal
          </p>
          <nav className="mt-2 space-y-1 text-[14px]">
            {[
              { label: "Overview", icon: LayoutDashboard, active: true, href: "/dashboard" },
              { label: "My Programmes", icon: BookOpen, href: "/courses" },
              { label: "Workshop Schedule", icon: Calendar, href: "/workshops" },
              { label: "Payments & Receipts", icon: CreditCard, href: "/payment" },
              { label: "Resources", icon: FileText, href: "/dashboard" },
              { label: "Account Settings", icon: Settings, href: "/dashboard" },
            ].map(({ label, icon: Icon, active, href }) => (
              <Link
                key={label}
                href={href}
                className={`flex items-center gap-2.5 rounded-xl px-3 py-2 font-medium transition-colors ${
                  active
                    ? "bg-[#F3F1EC] text-[#111214]"
                    : "text-[#52555A] hover:bg-[#FAF9F6] hover:text-[#111214]"
                }`}
              >
                <Icon className="h-4 w-4" />
                {label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="border-t border-[var(--border)] p-4">
          <Link
            href="/"
            className="flex items-center gap-2 rounded-xl px-3 py-2 text-[13.5px] font-medium text-[#52555A] hover:bg-[#FAF9F6] hover:text-[#111214]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Website
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-5 sm:p-8 lg:p-10 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-[26px] font-semibold tracking-[-0.025em] text-[#111214]">
              Student Dashboard
            </h1>
            <p className="mt-1 text-[14.5px] text-[#52555A]">
              Track your enrolled foundation programmes, workshop bookings and receipts.
            </p>
          </div>
          <Link
            href="/enrolment"
            className="rounded-full bg-[#111214] px-4 py-2 text-[13.5px] font-medium text-white hover:bg-[#23252A]"
          >
            Enrol in a Programme
          </Link>
        </div>

        <div className="flex items-start gap-3 rounded-2xl border border-[var(--border)] bg-white p-4 text-[13.5px] text-[#52555A]">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#B84226]" />
          <p>
            <strong>Frontend shell ready:</strong> Authenticated student data,
            attendance records, assignments and payment receipts will load from
            MongoDB via the Render API after Phase 3 integration.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            { label: "Active Enrolments", value: "—", note: "Connects in Phase 3" },
            { label: "Workshop Bookings", value: "—", note: "AED 100 introductory session" },
            { label: "Verified Receipts", value: "—", note: "Pending gateway setup" },
          ].map((stat) => (
            <div key={stat.label} className="rounded-[18px] hairline-card p-5">
              <p className="text-[12.5px] font-medium text-[#767A82]">{stat.label}</p>
              <p className="mt-2 text-[28px] font-semibold text-[#111214]">{stat.value}</p>
              <p className="mt-1 text-[12px] text-[#767A82]">{stat.note}</p>
            </div>
          ))}
        </div>

        <section className="rounded-[20px] hairline-card p-6">
          <h2 className="text-[17px] font-semibold text-[#111214]">
            Available Foundation Tracks
          </h2>
          <div className="mt-4 divide-y divide-[var(--border)]">
            {COURSES.map((course) => (
              <div
                key={course.slug}
                className="flex flex-col justify-between gap-3 py-3.5 sm:flex-row sm:items-center"
              >
                <div>
                  <p className="text-[14.5px] font-medium text-[#111214]">
                    {course.title}
                  </p>
                  <p className="text-[12.5px] text-[#767A82]">
                    {course.level} · {course.duration} · Final outcome included
                  </p>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-[12px] text-[#52555A]">
                    AED {course.offerPriceAED.toLocaleString()}*
                  </span>
                  <Link
                    href={`/courses/${course.slug}`}
                    className="rounded-full border border-[var(--border-strong)] px-3.5 py-1.5 text-[12.5px] font-medium text-[#111214] hover:bg-[#F3F1EC]"
                  >
                    View Syllabus
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
