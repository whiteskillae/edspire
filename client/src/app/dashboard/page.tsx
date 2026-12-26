"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  BookOpen,
  Calendar,
  CreditCard,
  LayoutDashboard,
  Loader2,
  LogOut,
  MapPin,
  Phone,
  Settings,
  User,
} from "lucide-react";
import { Logo } from "@/components/layout/Logo";
import { COURSES } from "@/data/academy";
import { apiFetch, clearToken, getToken, StudentUser } from "@/lib/api";

export default function StudentDashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<StudentUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = getToken();
    if (!token) {
      router.replace("/login");
      return;
    }

    apiFetch<{ user: StudentUser }>("/auth/me")
      .then(({ user }) => {
        if (!user.profileCompleted) {
          router.replace("/onboarding");
          return;
        }
        setUser(user);
      })
      .catch(() => {
        clearToken();
        router.replace("/login");
      })
      .finally(() => setLoading(false));
  }, [router]);

  const handleLogout = () => {
    clearToken();
    router.push("/login");
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--background)]">
        <Loader2 className="h-6 w-6 animate-spin text-[var(--muted-foreground)]" />
      </div>
    );
  }

  if (!user) return null;

  const programmeTitle =
    user.preferredProgramme === "intro-workshop"
      ? "Introductory Workshop (AED 100)"
      : COURSES.find((c) => c.slug === user.preferredProgramme)?.title ||
        user.preferredProgramme;

  return (
    <div className="min-h-screen bg-[var(--surface)] flex flex-col lg:flex-row">
      {/* Sidebar */}
      <aside className="w-full border-b border-[var(--border)] bg-[var(--card)] lg:w-64 lg:border-b-0 lg:border-r flex flex-col justify-between">
        <div className="p-5">
          <Logo />
          <p className="mt-5 font-mono text-[10.5px] uppercase tracking-[0.12em] text-[var(--subtle)] px-2.5">
            Student Portal
          </p>
          <nav className="mt-2 space-y-1 text-[14px]">
            {[
              { label: "Profile Dashboard", icon: LayoutDashboard, active: true, href: "/dashboard" },
              { label: "Browse Courses", icon: BookOpen, href: "/courses" },
              { label: "Workshops", icon: Calendar, href: "/workshops" },
              { label: "Payments", icon: CreditCard, href: "/payment" },
              { label: "Edit Profile", icon: Settings, href: "/onboarding" },
            ].map(({ label, icon: Icon, active, href }) => (
              <Link
                key={label}
                href={href}
                className={`flex items-center gap-2.5 rounded-xl px-3 py-2 font-medium transition-colors ${
                  active
                    ? "bg-[#a8d946]/25 text-[var(--foreground)]"
                    : "text-[var(--muted-foreground)] hover:bg-[var(--surface-muted)] hover:text-[var(--foreground)]"
                }`}
              >
                <Icon className="h-4 w-4" />
                {label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="border-t border-[var(--border)] p-4 space-y-1">
          <Link
            href="/"
            className="flex items-center gap-2 rounded-xl px-3 py-2 text-[13.5px] font-medium text-[var(--muted-foreground)] hover:bg-[var(--surface-muted)] hover:text-[var(--foreground)]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Website
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-[13.5px] font-medium text-red-600 dark:text-red-400 hover:bg-red-500/10"
          >
            <LogOut className="h-4 w-4" />
            Sign out
          </button>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 p-5 sm:p-8 lg:p-10 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#74ac12]">
              Welcome back
            </p>
            <h1 className="mt-1 text-[28px] font-semibold tracking-[-0.025em] text-[var(--foreground)]">
              {user.fullName}
            </h1>
            <p className="mt-0.5 text-[14px] text-[var(--muted-foreground)]">
              {user.email}
            </p>
          </div>
          <Link
            href="/onboarding"
            className="rounded-full border border-[var(--border-strong)] bg-[var(--card)] px-4 py-2 text-[13.5px] font-medium text-[var(--foreground)] hover:bg-[var(--surface-muted)]"
          >
            Edit Profile
          </Link>
        </div>

        {/* Saved Profile Details */}
        <section className="rounded-3xl border border-[var(--border)] bg-[var(--card)] p-6 shadow-[var(--soft-shadow)]">
          <h2 className="text-[16px] font-semibold text-[var(--foreground)] flex items-center gap-2">
            <User className="h-4 w-4 text-[#74ac12]" />
            Your Student Profile
          </h2>
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 text-[14px]">
            <div className="rounded-2xl bg-[var(--surface)] p-4 border border-[var(--border)]">
              <p className="text-[12px] text-[var(--subtle)] flex items-center gap-1.5">
                <Phone className="h-3.5 w-3.5" /> Phone
              </p>
              <p className="mt-1.5 font-medium text-[var(--foreground)]">{user.phone}</p>
            </div>
            <div className="rounded-2xl bg-[var(--surface)] p-4 border border-[var(--border)]">
              <p className="text-[12px] text-[var(--subtle)] flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5" /> City / Emirate
              </p>
              <p className="mt-1.5 font-medium text-[var(--foreground)]">{user.city}</p>
            </div>
            <div className="rounded-2xl bg-[var(--surface)] p-4 border border-[var(--border)]">
              <p className="text-[12px] text-[var(--subtle)]">Preferred Programme</p>
              <p className="mt-1.5 font-medium text-[var(--foreground)]">{programmeTitle}</p>
            </div>
            <div className="rounded-2xl bg-[var(--surface)] p-4 border border-[var(--border)]">
              <p className="text-[12px] text-[var(--subtle)]">Experience Level</p>
              <p className="mt-1.5 font-medium text-[var(--foreground)]">{user.experienceLevel}</p>
            </div>
          </div>
          {user.goals && (
            <div className="mt-4 rounded-2xl bg-[var(--surface)] p-4 border border-[var(--border)]">
              <p className="text-[12px] text-[var(--subtle)]">Learning Goals</p>
              <p className="mt-1 text-[14px] text-[var(--foreground)]">{user.goals}</p>
            </div>
          )}
        </section>

        {/* Clean Empty Dashboard Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            { label: "Active Courses", value: "0", note: "Enrol when batch dates open" },
            { label: "Workshop Bookings", value: "0", note: "AED 100 live session" },
            { label: "Payment Receipts", value: "0", note: "No payments yet" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-3xl border border-[var(--border)] bg-[var(--card)] p-6 shadow-[var(--soft-shadow)]"
            >
              <p className="text-[13px] font-medium text-[var(--subtle)]">{stat.label}</p>
              <p className="mt-2 text-[32px] font-semibold text-[var(--foreground)]">
                {stat.value}
              </p>
              <p className="mt-1 text-[12.5px] text-[var(--muted-foreground)]">{stat.note}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
