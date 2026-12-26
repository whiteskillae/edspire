"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ArrowRight,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Mail,
  ShieldCheck,
  User,
} from "lucide-react";
import { Logo } from "@/components/layout/Logo";
import { loginSchema, LoginFormValues } from "@/lib/validation";
import { apiFetch, setToken, StudentUser } from "@/lib/api";

declare global {
  interface Window {
    google?: {
      accounts: {
        id: {
          initialize: (cfg: {
            client_id: string;
            callback: (res: { credential: string }) => void;
          }) => void;
          renderButton: (
            el: HTMLElement,
            opts: Record<string, string | number>
          ) => void;
        };
      };
    };
  }
}

const GOOGLE_CLIENT_ID = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || "";

export default function LoginPage() {
  const router = useRouter();
  const googleBtnRef = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [fullName, setFullName] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const redirectAfterAuth = (user: StudentUser) => {
    if (!user.profileCompleted) {
      router.push("/onboarding");
    } else {
      router.push("/dashboard");
    }
  };

  useEffect(() => {
    if (!GOOGLE_CLIENT_ID || !googleBtnRef.current) return;

    const initGoogle = () => {
      if (!window.google || !googleBtnRef.current) return;
      window.google.accounts.id.initialize({
        client_id: GOOGLE_CLIENT_ID,
        callback: async (response) => {
          setError(null);
          setLoading(true);
          try {
            const res = await apiFetch<{ token: string; user: StudentUser }>(
              "/auth/google",
              {
                method: "POST",
                body: JSON.stringify({ credential: response.credential }),
              }
            );
            setToken(res.token);
            redirectAfterAuth(res.user);
          } catch (err) {
            setError(err instanceof Error ? err.message : "Google sign-in failed.");
          } finally {
            setLoading(false);
          }
        },
      });
      window.google.accounts.id.renderButton(googleBtnRef.current, {
        theme: "outline",
        size: "large",
        shape: "pill",
        width: 360,
        text: "continue_with",
      });
    };

    if (window.google) {
      initGoogle();
      return;
    }

    const script = document.createElement("script");
    script.src = "https://accounts.google.com/gsi/client";
    script.async = true;
    script.defer = true;
    script.onload = initGoogle;
    document.body.appendChild(script);
    return () => {
      script.remove();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onSubmit = async (data: LoginFormValues) => {
    setError(null);
    if (mode === "signup" && fullName.trim().length < 2) {
      setError("Please enter your full name.");
      return;
    }

    setLoading(true);
    try {
      const endpoint = mode === "signup" ? "/auth/register" : "/auth/login";
      const payload =
        mode === "signup"
          ? { fullName: fullName.trim(), email: data.email, password: data.password }
          : { email: data.email, password: data.password };

      const res = await apiFetch<{ token: string; user: StudentUser }>(endpoint, {
        method: "POST",
        body: JSON.stringify(payload),
      });
      setToken(res.token);
      redirectAfterAuth(res.user);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Authentication failed.");
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "block w-full rounded-xl border border-[var(--border-strong)] bg-[var(--background)] pl-10 pr-4 py-2.5 text-[14.5px] text-[var(--foreground)] placeholder:text-[var(--subtle)] focus:border-[var(--foreground)] focus:outline-none focus:ring-2 focus:ring-[#a8d946]/40";

  return (
    <div className="min-h-[calc(100vh-68px)] bg-[var(--background)]">
      <div className="mx-auto grid min-h-[calc(100vh-68px)] max-w-7xl grid-cols-1 lg:grid-cols-12">
        {/* Left Auth Column */}
        <div className="flex flex-col justify-center px-4 py-12 sm:px-8 lg:col-span-6 lg:px-14">
          <div className="mx-auto w-full max-w-md space-y-6">
            <div>
              <Logo />
              <h1 className="mt-6 text-[28px] font-semibold tracking-[-0.03em] text-[var(--foreground)]">
                {mode === "signin" ? "Student Sign In" : "Create Student Account"}
              </h1>
              <p className="mt-1.5 text-[14.5px] text-[var(--muted-foreground)]">
                {mode === "signin"
                  ? "Sign in with Google or your email to access your student dashboard."
                  : "Register once, complete your profile and unlock your dashboard."}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-1 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-1">
              {(["signin", "signup"] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => {
                    setMode(m);
                    setError(null);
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

            {/* Google OAuth */}
            <div className="flex flex-col items-center">
              {GOOGLE_CLIENT_ID ? (
                <div ref={googleBtnRef} className="w-full flex justify-center" />
              ) : (
                <button
                  type="button"
                  onClick={() =>
                    setError(
                      "Add NEXT_PUBLIC_GOOGLE_CLIENT_ID in Vercel and GOOGLE_CLIENT_ID in Render to activate live Google Sign-In."
                    )
                  }
                  className="inline-flex w-full items-center justify-center gap-2.5 rounded-full border border-[var(--border-strong)] bg-[var(--card)] px-4 py-2.5 text-[14px] font-medium text-[var(--foreground)] transition-colors hover:bg-[var(--surface-muted)] focus-ring"
                >
                  <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1Z" />
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23Z" />
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84Z" />
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53Z" />
                  </svg>
                  Continue with Google
                </button>
              )}
            </div>

            <div className="relative flex items-center py-1">
              <div className="flex-grow border-t border-[var(--border)]" />
              <span className="mx-3 shrink-0 font-mono text-[10.5px] uppercase tracking-[0.12em] text-[var(--subtle)]">
                or email &amp; password
              </span>
              <div className="flex-grow border-t border-[var(--border)]" />
            </div>

            <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
              {mode === "signup" && (
                <div>
                  <label htmlFor="signup-name" className="block text-[13.5px] font-medium text-[var(--foreground)] mb-1.5">
                    Full name
                  </label>
                  <div className="relative">
                    <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--subtle)]" />
                    <input
                      id="signup-name"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Your full name"
                      className={inputClass}
                    />
                  </div>
                </div>
              )}

              <div>
                <label htmlFor="login-email" className="block text-[13.5px] font-medium text-[var(--foreground)] mb-1.5">
                  Email address
                </label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--subtle)]" />
                  <input
                    id="login-email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    {...register("email")}
                    className={inputClass}
                  />
                </div>
                {errors.email && (
                  <p className="mt-1 text-[12.5px] text-red-600 dark:text-red-400">
                    {errors.email.message}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="login-password" className="block text-[13.5px] font-medium text-[var(--foreground)] mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--subtle)]" />
                  <input
                    id="login-password"
                    type={showPassword ? "text" : "password"}
                    autoComplete={mode === "signin" ? "current-password" : "new-password"}
                    placeholder="••••••••"
                    {...register("password")}
                    className={`${inputClass} pr-10`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--subtle)] hover:text-[var(--foreground)]"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                {errors.password && (
                  <p className="mt-1 text-[12.5px] text-red-600 dark:text-red-400">
                    {errors.password.message}
                  </p>
                )}
              </div>

              {error && (
                <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-3.5 text-[13px] text-red-700 dark:text-red-300">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#171717] px-5 py-3 text-[14.5px] font-medium text-white transition-colors hover:bg-black disabled:opacity-60 focus-ring dark:bg-[#a8d946] dark:text-[#0a0a0a]"
              >
                {loading && <Loader2 className="h-4 w-4 animate-spin" />}
                {mode === "signin" ? "Sign in" : "Create account"}
                {!loading && <ArrowRight className="h-4 w-4" />}
              </button>
            </form>

            <p className="flex items-center justify-center gap-1.5 text-[12px] text-[var(--subtle)]">
              <ShieldCheck className="h-3.5 w-3.5 text-[#5c8f0e]" />
              Secured with hashed passwords &amp; verified Google tokens
            </p>
          </div>
        </div>

        {/* Right Editorial Panel */}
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
                EDSPIR Academy · Student Portal
              </span>
              <h2 className="max-w-md text-[32px] font-semibold leading-[1.12] tracking-[-0.03em]">
                Learn. Create. Inspire.
              </h2>
              <p className="max-w-md text-[15px] leading-relaxed text-white/75">
                Sign in, complete your student profile and manage your workshop
                and four-week foundation courses from one place.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
