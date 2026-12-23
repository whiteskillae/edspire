"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  BarChart3,
  BookOpen,
  Calendar,
  CreditCard,
  Image as ImageIcon,
  Inbox,
  Info,
  LayoutDashboard,
  Settings,
  Shield,
  Users,
} from "lucide-react";
import { Logo } from "@/components/layout/Logo";
import { COURSES } from "@/data/academy";

const MODULES = [
  { id: "overview", label: "Dashboard Overview", icon: LayoutDashboard },
  { id: "students", label: "Students", icon: Users },
  { id: "courses", label: "Courses & Pricing", icon: BookOpen },
  { id: "workshops", label: "Workshops & Batches", icon: Calendar },
  { id: "enquiries", label: "Enquiries / CRM Leads", icon: Inbox },
  { id: "payments", label: "Payments & Receipts", icon: CreditCard },
  { id: "gallery", label: "Media Gallery", icon: ImageIcon },
  { id: "reports", label: "Reports & Analytics", icon: BarChart3 },
  { id: "permissions", label: "Admin Permissions", icon: Shield },
  { id: "settings", label: "Academy Settings", icon: Settings },
] as const;

export default function AdminConsolePage() {
  const [activeModule, setActiveModule] = useState<string>("overview");

  return (
    <div className="min-h-screen bg-[#FAF9F6] flex flex-col lg:flex-row">
      {/* Admin Sidebar */}
      <aside className="w-full border-b border-[var(--border)] bg-[#111214] text-white lg:w-68 lg:border-b-0 flex flex-col justify-between">
        <div className="p-5">
          <Logo dark />
          <p className="mt-5 font-mono text-[10.5px] uppercase tracking-[0.12em] text-white/45 px-2.5">
            Admin Console
          </p>
          <nav className="mt-2 space-y-0.5 text-[13.5px]">
            {MODULES.map(({ id, label, icon: Icon }) => {
              const active = activeModule === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setActiveModule(id)}
                  className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left font-medium transition-colors ${
                    active
                      ? "bg-white/12 text-white"
                      : "text-white/65 hover:bg-white/6 hover:text-white"
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span className="truncate">{label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="border-t border-white/10 p-4">
          <Link
            href="/"
            className="flex items-center gap-2 rounded-xl px-3 py-2 text-[13.5px] font-medium text-white/70 hover:bg-white/8 hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Exit to Website
          </Link>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 p-5 sm:p-8 lg:p-10 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#B84226]">
              Phase 3 Protected Module Preview
            </p>
            <h1 className="mt-1 text-[26px] font-semibold tracking-[-0.025em] text-[#111214]">
              {MODULES.find((m) => m.id === activeModule)?.label}
            </h1>
          </div>
          <span className="rounded-full border border-[var(--border)] bg-white px-3.5 py-1.5 font-mono text-[11.5px] text-[#52555A]">
            MongoDB + Render API · Pending Connection
          </span>
        </div>

        <div className="flex items-start gap-3 rounded-2xl border border-[var(--border)] bg-white p-4 text-[13.5px] text-[#52555A]">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#B84226]" />
          <p>
            No fake student numbers or revenue figures are displayed here. Once
            Phase 3 backend authentication, RBAC and MongoDB schemas are connected,
            this console will manage live records securely.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[
            { label: "Total Students", value: "0 (live pending)" },
            { label: "Workshop Bookings", value: "0 (live pending)" },
            { label: "Open CRM Leads", value: "0 (live pending)" },
            { label: "Confirmed AED Receipts", value: "AED 0" },
          ].map((kpi) => (
            <div key={kpi.label} className="rounded-[18px] hairline-card p-5">
              <p className="text-[12.5px] font-medium text-[#767A82]">{kpi.label}</p>
              <p className="mt-2 text-[22px] font-semibold tracking-[-0.02em] text-[#111214]">
                {kpi.value}
              </p>
            </div>
          ))}
        </div>

        <section className="rounded-[20px] hairline-card overflow-hidden">
          <div className="flex items-center justify-between border-b border-[var(--border)] px-6 py-4">
            <h2 className="text-[16px] font-semibold text-[#111214]">
              Planned Foundation Catalogue (from Project Description PDF)
            </h2>
            <span className="font-mono text-[11px] text-[#767A82]">4 Courses</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-[13.5px]">
              <thead className="bg-[#FAF9F6] text-[11.5px] font-mono uppercase tracking-[0.08em] text-[#767A82]">
                <tr>
                  <th className="px-6 py-3">Programme</th>
                  <th className="px-6 py-3">Duration</th>
                  <th className="px-6 py-3">Regular*</th>
                  <th className="px-6 py-3">Proposed Offer*</th>
                  <th className="px-6 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)]">
                {COURSES.map((course) => (
                  <tr key={course.slug} className="hover:bg-[#FAF9F6]">
                    <td className="px-6 py-3.5 font-medium text-[#111214]">{course.title}</td>
                    <td className="px-6 py-3.5 text-[#52555A]">{course.duration}</td>
                    <td className="px-6 py-3.5 font-mono text-[#767A82]">
                      AED {course.regularPriceAED.toLocaleString()}
                    </td>
                    <td className="px-6 py-3.5 font-mono font-medium text-[#111214]">
                      AED {course.offerPriceAED.toLocaleString()}
                    </td>
                    <td className="px-6 py-3.5">
                      <span className="rounded-full bg-[#F3F1EC] px-2.5 py-0.5 font-mono text-[11px] text-[#52555A]">
                        Pending Approval
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}
