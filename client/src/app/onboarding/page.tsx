"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Loader2 } from "lucide-react";
import { Logo } from "@/components/layout/Logo";
import { COURSES } from "@/data/academy";
import { apiFetch, getToken, StudentUser } from "@/lib/api";

interface FieldErrors {
  fullName?: string;
  phone?: string;
  city?: string;
  goals?: string;
}

export default function OnboardingPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [preferredProgramme, setPreferredProgramme] = useState<string>(COURSES[0].slug);
  const [experienceLevel, setExperienceLevel] = useState("Beginner");
  const [goals, setGoals] = useState("");

  useEffect(() => {
    const token = getToken();
    if (!token) {
      router.replace("/login");
      return;
    }

    apiFetch<{ user: StudentUser }>("/auth/me")
      .then(({ user }) => {
        setFullName(user.fullName || "");
        setPhone(user.phone || "");
        setCity(user.city || "");
        setPreferredProgramme(user.preferredProgramme || COURSES[0].slug);
        setExperienceLevel(user.experienceLevel || "Beginner");
        setGoals(user.goals || "");
      })
      .catch(() => {
        router.replace("/login");
      })
      .finally(() => setLoading(false));
  }, [router]);

  const validate = (): boolean => {
    const next: FieldErrors = {};
    if (fullName.trim().length < 2) {
      next.fullName = "Full name must be at least 2 characters.";
    }
    if (!/^\+?[0-9\s\-()]{7,20}$/.test(phone.trim())) {
      next.phone = "Enter a valid phone number (e.g. +971 50 000 0000).";
    }
    if (city.trim().length < 2) {
      next.city = "Please enter your city or emirate.";
    }
    if (goals.length > 600) {
      next.goals = "Learning goals must be under 600 characters.";
    }
    setFieldErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!validate()) return;

    setSaving(true);
    try {
      await apiFetch<{ user: StudentUser }>("/student/profile", {
        method: "PUT",
        body: JSON.stringify({
          fullName: fullName.trim(),
          phone: phone.trim(),
          city: city.trim(),
          preferredProgramme,
          experienceLevel,
          goals: goals.trim(),
        }),
      });
      router.push("/dashboard");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not save profile.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-[var(--muted-foreground)]" />
      </div>
    );
  }

  const inputClass =
    "mt-1.5 block w-full rounded-xl border border-[var(--border-strong)] bg-[var(--background)] px-3.5 py-2.5 text-[14.5px] text-[var(--foreground)] placeholder:text-[var(--subtle)] focus:border-[var(--foreground)] focus:outline-none focus:ring-2 focus:ring-[#a8d946]/40";

  return (
    <div className="min-h-[calc(100vh-68px)] bg-[var(--background)] py-14 px-4 sm:px-6">
      <div className="mx-auto max-w-xl space-y-6">
        <div className="text-center space-y-2">
          <div className="inline-flex justify-center">
            <Logo />
          </div>
          <h1 className="pt-2 text-[28px] font-semibold tracking-[-0.03em] text-[var(--foreground)]">
            Complete your student profile
          </h1>
          <p className="text-[14.5px] text-[var(--muted-foreground)]">
            All required details must be validated before opening your dashboard.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="rounded-3xl border border-[var(--border)] bg-[var(--card)] p-6 sm:p-8 shadow-[var(--soft-shadow)] space-y-5"
        >
          <div>
            <label htmlFor="ob-name" className="block text-[13.5px] font-medium text-[var(--foreground)]">
              Full name <span className="text-red-500">*</span>
            </label>
            <input
              id="ob-name"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Your full name"
              className={inputClass}
            />
            {fieldErrors.fullName && (
              <p className="mt-1 text-[12.5px] text-red-600 dark:text-red-400">
                {fieldErrors.fullName}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="ob-phone" className="block text-[13.5px] font-medium text-[var(--foreground)]">
                Phone number <span className="text-red-500">*</span>
              </label>
              <input
                id="ob-phone"
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+971 50 000 0000"
                className={inputClass}
              />
              {fieldErrors.phone && (
                <p className="mt-1 text-[12.5px] text-red-600 dark:text-red-400">
                  {fieldErrors.phone}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="ob-city" className="block text-[13.5px] font-medium text-[var(--foreground)]">
                City / Emirate <span className="text-red-500">*</span>
              </label>
              <input
                id="ob-city"
                required
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="e.g. Dubai, Sharjah, Abu Dhabi"
                className={inputClass}
              />
              {fieldErrors.city && (
                <p className="mt-1 text-[12.5px] text-red-600 dark:text-red-400">
                  {fieldErrors.city}
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="ob-prog" className="block text-[13.5px] font-medium text-[var(--foreground)]">
                Preferred programme <span className="text-red-500">*</span>
              </label>
              <select
                id="ob-prog"
                value={preferredProgramme}
                onChange={(e) => setPreferredProgramme(e.target.value)}
                className={inputClass}
              >
                {COURSES.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.title}
                  </option>
                ))}
                <option value="intro-workshop">Introductory Workshop (AED 100)</option>
              </select>
            </div>

            <div>
              <label htmlFor="ob-exp" className="block text-[13.5px] font-medium text-[var(--foreground)]">
                Experience level <span className="text-red-500">*</span>
              </label>
              <select
                id="ob-exp"
                value={experienceLevel}
                onChange={(e) => setExperienceLevel(e.target.value)}
                className={inputClass}
              >
                <option value="Beginner">Beginner (No prior experience)</option>
                <option value="Intermediate">Intermediate (Some editing/camera practice)</option>
                <option value="Creator">Content Creator / Freelancer</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="ob-goals" className="block text-[13.5px] font-medium text-[var(--foreground)]">
              Learning goals (optional)
            </label>
            <textarea
              id="ob-goals"
              rows={3}
              value={goals}
              onChange={(e) => setGoals(e.target.value)}
              placeholder="What do you want to create or learn?"
              className={inputClass}
            />
            {fieldErrors.goals && (
              <p className="mt-1 text-[12.5px] text-red-600 dark:text-red-400">
                {fieldErrors.goals}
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
            disabled={saving}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#171717] px-6 py-3.5 text-[14.5px] font-medium text-white hover:bg-black disabled:opacity-60 focus-ring dark:bg-[#a8d946] dark:text-[#0a0a0a]"
          >
            {saving && <Loader2 className="h-4 w-4 animate-spin" />}
            Save &amp; Open Dashboard
            {!saving && <ArrowRight className="h-4 w-4" />}
          </button>
        </form>
      </div>
    </div>
  );
}
