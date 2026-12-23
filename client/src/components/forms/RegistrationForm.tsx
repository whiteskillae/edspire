"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Info, Loader2 } from "lucide-react";
import { COURSES } from "@/data/academy";
import {
  registrationSchema,
  RegistrationFormValues,
} from "@/lib/validation";

interface RegistrationFormProps {
  mode: "workshop" | "enrolment";
  defaultProgramme?: string;
}

const COUNTRY_CODES = [
  { code: "+971", label: "UAE (+971)" },
  { code: "+966", label: "KSA (+966)" },
  { code: "+974", label: "Qatar (+974)" },
  { code: "+965", label: "Kuwait (+965)" },
  { code: "+973", label: "Bahrain (+973)" },
  { code: "+968", label: "Oman (+968)" },
  { code: "+91", label: "India (+91)" },
  { code: "+44", label: "UK (+44)" },
];

export function RegistrationForm({
  mode,
  defaultProgramme = "",
}: RegistrationFormProps) {
  const [backendNotice, setBackendNotice] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegistrationFormValues>({
    resolver: zodResolver(registrationSchema),
    defaultValues: {
      fullName: "",
      email: "",
      countryCode: "+971",
      phone: "",
      preferredProgramme:
        defaultProgramme ||
        (mode === "workshop" ? "intro-workshop" : COURSES[0].slug),
      preferredBatch: "",
      previousExperience: "",
      message: "",
      consent: false,
    },
  });

  const onSubmit = async (data: RegistrationFormValues) => {
    setBackendNotice(null);
    // Intentionally do not simulate a completed registration or payment.
    await new Promise((resolve) => setTimeout(resolve, 300));
    setBackendNotice(
      `Your ${
        mode === "workshop" ? "workshop registration" : "course enrolment"
      } details for "${data.fullName}" passed client-side validation. Live submission, database storage and AED payment checkout require Phase 3 backend integration.`
    );
  };

  const inputClass =
    "mt-1.5 block w-full rounded-xl border border-[var(--border-strong)] bg-white px-3.5 py-2.5 text-[14.5px] text-[#111214] placeholder:text-[#9CA0A7] focus:border-[#111214] focus:outline-none focus:ring-2 focus:ring-[#111214]/10";

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="space-y-5 rounded-[20px] hairline-card p-6 sm:p-8"
    >
      <div className="flex items-start gap-3 rounded-xl border border-[var(--border)] bg-[#FAF9F6] p-3.5 text-[13px] text-[#52555A]">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#B84226]" />
        <p>
          <strong>Frontend preview mode:</strong> Form validation is active.
          Submitting does not process real bookings or charge your card until
          the Phase 3 backend & payment gateway are connected.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="fullName" className="block text-[13.5px] font-medium text-[#111214]">
            Full name <span className="text-[#B84226]">*</span>
          </label>
          <input
            id="fullName"
            type="text"
            autoComplete="name"
            placeholder="Your full name"
            {...register("fullName")}
            className={inputClass}
          />
          {errors.fullName && (
            <p className="mt-1.5 text-[12.5px] text-[#B84226]">{errors.fullName.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="block text-[13.5px] font-medium text-[#111214]">
            Email address <span className="text-[#B84226]">*</span>
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            {...register("email")}
            className={inputClass}
          />
          {errors.email && (
            <p className="mt-1.5 text-[12.5px] text-[#B84226]">{errors.email.message}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        <div>
          <label htmlFor="countryCode" className="block text-[13.5px] font-medium text-[#111214]">
            Country code <span className="text-[#B84226]">*</span>
          </label>
          <select id="countryCode" {...register("countryCode")} className={inputClass}>
            {COUNTRY_CODES.map((c) => (
              <option key={c.code} value={c.code}>
                {c.label}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="phone" className="block text-[13.5px] font-medium text-[#111214]">
            Phone number <span className="text-[#B84226]">*</span>
          </label>
          <input
            id="phone"
            type="tel"
            autoComplete="tel-national"
            placeholder="50 000 0000"
            {...register("phone")}
            className={inputClass}
          />
          {errors.phone && (
            <p className="mt-1.5 text-[12.5px] text-[#B84226]">{errors.phone.message}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="preferredProgramme" className="block text-[13.5px] font-medium text-[#111214]">
            Preferred programme <span className="text-[#B84226]">*</span>
          </label>
          <select
            id="preferredProgramme"
            {...register("preferredProgramme")}
            className={inputClass}
          >
            {mode === "workshop" && (
              <option value="intro-workshop">
                Introductory Live Workshop (AED 100)
              </option>
            )}
            {COURSES.map((course) => (
              <option key={course.slug} value={course.slug}>
                {course.title} (4 Weeks)
              </option>
            ))}
          </select>
          {errors.preferredProgramme && (
            <p className="mt-1.5 text-[12.5px] text-[#B84226]">
              {errors.preferredProgramme.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="preferredBatch" className="block text-[13.5px] font-medium text-[#111214]">
            Preferred batch (optional)
          </label>
          <select id="preferredBatch" {...register("preferredBatch")} className={inputClass}>
            <option value="">To be confirmed by academy</option>
            <option value="weekday">Weekday preference (pending confirmation)</option>
            <option value="weekend">Weekend preference (pending confirmation)</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="previousExperience" className="block text-[13.5px] font-medium text-[#111214]">
          Previous experience (optional)
        </label>
        <input
          id="previousExperience"
          type="text"
          placeholder="e.g. Complete beginner, mobile editing, photography hobbyist"
          {...register("previousExperience")}
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="message" className="block text-[13.5px] font-medium text-[#111214]">
          Additional message (optional)
        </label>
        <textarea
          id="message"
          rows={3}
          placeholder="Questions about schedule, tools or learning goals..."
          {...register("message")}
          className={inputClass}
        />
        {errors.message && (
          <p className="mt-1.5 text-[12.5px] text-[#B84226]">{errors.message.message}</p>
        )}
      </div>

      <div className="space-y-1.5">
        <label className="flex items-start gap-2.5 text-[13px] leading-relaxed text-[#52555A] cursor-pointer">
          <input
            type="checkbox"
            {...register("consent")}
            className="mt-1 h-4 w-4 rounded border-[var(--border-strong)] accent-[#111214]"
          />
          <span>
            I agree to the{" "}
            <a href="/privacy-policy" className="underline text-[#111214]">
              Privacy Policy
            </a>{" "}
            and consent to EDSPIR Academy contacting me regarding this{" "}
            {mode === "workshop" ? "workshop registration" : "course enrolment"}.
          </span>
        </label>
        {errors.consent && (
          <p className="text-[12.5px] text-[#B84226]">{errors.consent.message}</p>
        )}
      </div>

      {backendNotice && (
        <div
          role="status"
          className="rounded-xl border border-[#0F5C48]/25 bg-[#0F5C48]/[0.06] p-4 text-[13.5px] leading-relaxed text-[#0F5C48]"
        >
          {backendNotice}
        </div>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#111214] px-6 py-3.5 text-[14.5px] font-medium text-white transition-colors hover:bg-[#23252A] disabled:opacity-60 focus-ring sm:w-auto"
      >
        {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
        {mode === "workshop"
          ? "Validate Workshop Registration"
          : "Validate Enrolment Request"}
      </button>
    </form>
  );
}
