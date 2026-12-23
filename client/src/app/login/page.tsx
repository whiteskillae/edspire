"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, Info, ShieldCheck } from "lucide-react";
import { Logo } from "@/components/layout/Logo";
import { loginSchema, LoginFormValues } from "@/lib/validation";

export default function LoginPage() {
  const [role, setRole] = useState<"student" | "admin">("student");
  const [notice, setNotice] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = (data: LoginFormValues) => {
    setNotice(
      `Credentials for ${data.email} passed client-side validation. Live ${role} authentication connects in Phase 3 (JWT/HTTP-only cookies + MongoDB). Use the preview links below to inspect the UI.`
    );
  };

  return (
    <div className="min-h-[82vh] bg-[#FAF9F6] flex items-center justify-center px-4 py-14">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center">
          <div className="inline-flex justify-center">
            <Logo />
          </div>
          <h1 className="mt-5 text-[26px] font-semibold tracking-[-0.025em] text-[#111214]">
            Sign in to EDSPIR Portal
          </h1>
          <p className="mt-1.5 text-[14.5px] text-[#52555A]">
            Access your courses, workshop registrations or academy admin console.
          </p>
        </div>

        <div className="rounded-[20px] hairline-card p-6 sm:p-7 space-y-5">
          <div className="grid grid-cols-2 gap-1.5 rounded-xl bg-[#F3F1EC] p-1">
            {(["student", "admin"] as const).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRole(r)}
                className={`rounded-lg py-2 text-[13.5px] font-medium transition-colors ${
                  role === r
                    ? "bg-white text-[#111214] shadow-sm"
                    : "text-[#52555A] hover:text-[#111214]"
                }`}
              >
                {r === "student" ? "Student" : "Admin / Staff"}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
            <div>
              <label htmlFor="login-email" className="block text-[13.5px] font-medium text-[#111214]">
                Email address
              </label>
              <input
                id="login-email"
                type="email"
                autoComplete="email"
                placeholder={role === "admin" ? "admin@edspiracademy.com" : "student@example.com"}
                {...register("email")}
                className="mt-1.5 block w-full rounded-xl border border-[var(--border-strong)] bg-white px-3.5 py-2.5 text-[14.5px] text-[#111214] focus:border-[#111214] focus:outline-none focus:ring-2 focus:ring-[#111214]/10"
              />
              {errors.email && (
                <p className="mt-1 text-[12.5px] text-[#B84226]">{errors.email.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="login-password" className="block text-[13.5px] font-medium text-[#111214]">
                Password
              </label>
              <input
                id="login-password"
                type="password"
                autoComplete="current-password"
                placeholder="••••••••"
                {...register("password")}
                className="mt-1.5 block w-full rounded-xl border border-[var(--border-strong)] bg-white px-3.5 py-2.5 text-[14.5px] text-[#111214] focus:border-[#111214] focus:outline-none focus:ring-2 focus:ring-[#111214]/10"
              />
              {errors.password && (
                <p className="mt-1 text-[12.5px] text-[#B84226]">{errors.password.message}</p>
              )}
            </div>

            {notice && (
              <div className="flex items-start gap-2.5 rounded-xl border border-[#0F5C48]/25 bg-[#0F5C48]/[0.06] p-3.5 text-[12.5px] text-[#0F5C48]">
                <Info className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{notice}</span>
              </div>
            )}

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#111214] px-5 py-3 text-[14px] font-medium text-white hover:bg-[#23252A] focus-ring"
            >
              Sign in as {role === "student" ? "Student" : "Admin"}
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          <div className="border-t border-[var(--border)] pt-4 space-y-2">
            <p className="flex items-center gap-1.5 text-[11.5px] font-mono uppercase tracking-[0.08em] text-[#767A82]">
              <ShieldCheck className="h-3.5 w-3.5" />
              Phase 1 UI Preview Links
            </p>
            <div className="grid grid-cols-2 gap-2">
              <Link
                href="/dashboard"
                className="rounded-xl border border-[var(--border)] bg-[#FAF9F6] px-3 py-2 text-center text-[12.5px] font-medium text-[#111214] hover:bg-[#F3F1EC]"
              >
                Student Dashboard
              </Link>
              <Link
                href="/admin"
                className="rounded-xl border border-[var(--border)] bg-[#FAF9F6] px-3 py-2 text-center text-[12.5px] font-medium text-[#111214] hover:bg-[#F3F1EC]"
              >
                Admin Console
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
