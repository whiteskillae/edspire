"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, Info, ShieldCheck } from "lucide-react";
import { Logo } from "@/components/layout/Logo";
import { loginSchema, LoginFormValues } from "@/lib/validation";

export default function LoginPage() {
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [role, setRole] = useState<"student" | "admin">("student");
  const [fullName, setFullName] = useState("");
  const [notice, setNotice] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const handleOAuth = (provider: string) => {
    setNotice(
      `${provider} OAuth button is ready for Phase 3. Connect your ${provider} OAuth client keys on the Render backend to enable live sign-in.`
    );
  };

  const onSubmit = (data: LoginFormValues) => {
    setNotice(
      mode === "signup"
        ? `Account details for ${fullName || data.email} passed validation. Live student registration connects in Phase 3 (MongoDB + JWT HTTP-only cookies).`
        : `Credentials for ${data.email} passed validation. Live ${role} sign-in connects in Phase 3. Use the preview links below to explore the portals.`
    );
  };

  const inputClass =
    "mt-1.5 block w-full rounded-xl border border-[var(--border-strong)] bg-[var(--background)] px-3.5 py-2.5 text-[14.5px] text-[var(--foreground)] placeholder:text-[var(--subtle)] focus:border-[var(--foreground)] focus:outline-none focus:ring-2 focus:ring-[#a8d946]/40";

  return (
    <div className="min-h-[calc(100vh-68px)] bg-[var(--background)]">
      <div className="mx-auto grid min-h-[calc(100vh-68px)] max-w-7xl grid-cols-1 lg:grid-cols-12">
        {/* Left Auth Column — Split Sign-in / Sign-up with OAuth */}
        <div className="flex flex-col justify-center px-4 py-12 sm:px-8 lg:col-span-6 lg:px-14">
          <div className="mx-auto w-full max-w-md space-y-6">
            <div>
              <Logo />
              <h1 className="mt-6 text-[28px] font-semibold tracking-[-0.03em] text-[var(--foreground)]">
                {mode === "signin" ? "Welcome back" : "Create your account"}
              </h1>
              <p className="mt-1.5 text-[14.5px] text-[var(--muted-foreground)]">
                {mode === "signin"
                  ? "Sign in to access your courses, workshop bookings or admin console."
                  : "Register a student profile for upcoming cohorts and workshops."}
              </p>
            </div>

            {/* Sign in / Sign up toggle */}
            <div className="grid grid-cols-2 gap-1 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-1">
              {(["signin", "signup"] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => {
                    setMode(m);
                    setNotice(null);
                  }}
                  className={`rounded-lg py-2 text-[13.5px] font-medium transition-colors focus-ring ${
                    mode === m
                      ? "bg-[var(--card)] text-[var(--foreground)] shadow-sm"
                      : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                  }`}
                >
                  {m === "signin" ? "Sign in" : "Create account"}
                </button>
              ))}
            </div>

            {/* OAuth buttons */}
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => handleOAuth("Google")}
                className="inline-flex items-center justify-center gap-2.5 rounded-xl border border-[var(--border-strong)] bg-[var(--card)] px-4 py-2.5 text-[13.5px] font-medium text-[var(--foreground)] transition-colors hover:bg-[var(--surface-muted)] focus-ring"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1Z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23Z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84Z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53Z"
                  />
                </svg>
                Google
              </button>
              <button
                type="button"
                onClick={() => handleOAuth("Apple")}
                className="inline-flex items-center justify-center gap-2.5 rounded-xl border border-[var(--border-strong)] bg-[var(--card)] px-4 py-2.5 text-[13.5px] font-medium text-[var(--foreground)] transition-colors hover:bg-[var(--surface-muted)] focus-ring"
              >
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43Zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45Z" />
                </svg>
                Apple
              </button>
            </div>

            <div className="relative flex items-center py-1">
              <div className="flex-grow border-t border-[var(--border)]" />
              <span className="mx-3 shrink-0 font-mono text-[10.5px] uppercase tracking-[0.12em] text-[var(--subtle)]">
                or continue with email
              </span>
              <div className="flex-grow border-t border-[var(--border)]" />
            </div>

            {/* Email form */}
            <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
              {mode === "signin" && (
                <div className="flex items-center gap-2 text-[12.5px]">
                  <span className="text-[var(--subtle)]">Portal:</span>
                  {(["student", "admin"] as const).map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setRole(r)}
                      className={`rounded-full px-3 py-1 font-medium transition-colors ${
                        role === r
                          ? "bg-[#a8d946] text-[#0a0a0a]"
                          : "bg-[var(--surface-muted)] text-[var(--muted-foreground)]"
                      }`}
                    >
                      {r === "student" ? "Student" : "Admin / Staff"}
                    </button>
                  ))}
                </div>
              )}

              {mode === "signup" && (
                <div>
                  <label htmlFor="signup-name" className="block text-[13.5px] font-medium text-[var(--foreground)]">
                    Full name
                  </label>
                  <input
                    id="signup-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your full name"
                    className={inputClass}
                  />
                </div>
              )}

              <div>
                <label htmlFor="login-email" className="block text-[13.5px] font-medium text-[var(--foreground)]">
                  Email address
                </label>
                <input
                  id="login-email"
                  type="email"
                  autoComplete="email"
                  placeholder={role === "admin" ? "admin@edspiracademy.com" : "you@example.com"}
                  {...register("email")}
                  className={inputClass}
                />
                {errors.email && (
                  <p className="mt-1 text-[12.5px] text-red-600 dark:text-red-400">
                    {errors.email.message}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="login-password" className="block text-[13.5px] font-medium text-[var(--foreground)]">
                  Password
                </label>
                <input
                  id="login-password"
                  type="password"
                  autoComplete={mode === "signin" ? "current-password" : "new-password"}
                  placeholder="••••••••"
                  {...register("password")}
                  className={inputClass}
                />
                {errors.password && (
                  <p className="mt-1 text-[12.5px] text-red-600 dark:text-red-400">
                    {errors.password.message}
                  </p>
                )}
              </div>

              {notice && (
                <div className="flex items-start gap-2.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3.5 text-[12.5px] leading-relaxed text-[var(--foreground)]">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#74ac12]" />
                  <span>{notice}</span>
                </div>
              )}

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#171717] px-5 py-3 text-[14.5px] font-medium text-white transition-colors hover:bg-black focus-ring dark:bg-[#a8d946] dark:text-[#0a0a0a]"
              >
                {mode === "signin"
                  ? `Sign in as ${role === "student" ? "Student" : "Admin"}`
                  : "Validate & Create Account"}
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>

            {/* UI Preview Links */}
            <div className="border-t border-[var(--border)] pt-5 space-y-2.5">
              <p className="flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.1em] text-[var(--subtle)]">
                <ShieldCheck className="h-3.5 w-3.5" />
                Phase 1 Portal Previews
              </p>
              <div className="grid grid-cols-2 gap-2.5">
                <Link
                  href="/dashboard"
                  className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-center text-[13px] font-medium text-[var(--foreground)] hover:bg-[var(--surface-muted)]"
                >
                  Student Dashboard
                </Link>
                <Link
                  href="/admin"
                  className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-center text-[13px] font-medium text-[var(--foreground)] hover:bg-[var(--surface-muted)]"
                >
                  Admin Console
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Right Editorial Media Column */}
        <div className="hidden lg:block lg:col-span-6 p-4">
          <div className="relative h-full min-h-[600px] w-full overflow-hidden rounded-[28px] bg-[#171717]">
            <Image
              src="/images/hero-bts.jpg"
              alt="Filmmaker shooting through an anamorphic cinema camera lens"
              fill
              priority
              sizes="50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-10 text-white space-y-4">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/12 backdrop-blur-md px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.12em]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#a8d946]" />
                EDSPIR Academy · UAE
              </span>
              <h2 className="max-w-md text-[32px] font-semibold leading-[1.12] tracking-[-0.03em]">
                Learn. Create. Inspire.
              </h2>
              <p className="max-w-md text-[15px] leading-relaxed text-white/75">
                Track your AED 100 introductory workshop, four-week foundation
                cohort schedule, project feedback and receipts in one calm portal.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
