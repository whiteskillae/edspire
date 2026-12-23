"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Info, Loader2 } from "lucide-react";
import { COURSES } from "@/data/academy";
import { enquirySchema, EnquiryFormValues } from "@/lib/validation";

export function EnquiryForm({
  defaultType = "general",
}: {
  defaultType?: "general" | "course";
}) {
  const [notice, setNotice] = useState<string | null>(null);

  const {
    register,
    watch,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryFormValues>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      enquiryType: defaultType,
      fullName: "",
      email: "",
      phone: "",
      courseSlug: COURSES[0].slug,
      message: "",
      consent: false,
    },
  });

  const enquiryType = watch("enquiryType");

  const onSubmit = async (data: EnquiryFormValues) => {
    setNotice(null);
    await new Promise((resolve) => setTimeout(resolve, 250));
    setNotice(
      `Your ${data.enquiryType} enquiry passed client-side validation. Live email and CRM lead routing require Phase 3 backend integration.`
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
          <strong>Frontend preview:</strong> Messages are validated locally and
          not transmitted until backend API integration is enabled.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-2 rounded-xl bg-[#F3F1EC] p-1">
        {(["general", "course"] as const).map((type) => (
          <label
            key={type}
            className={`cursor-pointer rounded-lg py-2 text-center text-[13.5px] font-medium transition-colors ${
              enquiryType === type
                ? "bg-white text-[#111214] shadow-sm"
                : "text-[#52555A] hover:text-[#111214]"
            }`}
          >
            <input
              type="radio"
              value={type}
              {...register("enquiryType")}
              className="sr-only"
            />
            {type === "general" ? "General Enquiry" : "Course Enquiry"}
          </label>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="enq-name" className="block text-[13.5px] font-medium text-[#111214]">
            Full name *
          </label>
          <input id="enq-name" type="text" {...register("fullName")} className={inputClass} />
          {errors.fullName && (
            <p className="mt-1.5 text-[12.5px] text-[#B84226]">{errors.fullName.message}</p>
          )}
        </div>
        <div>
          <label htmlFor="enq-email" className="block text-[13.5px] font-medium text-[#111214]">
            Email address *
          </label>
          <input id="enq-email" type="email" {...register("email")} className={inputClass} />
          {errors.email && (
            <p className="mt-1.5 text-[12.5px] text-[#B84226]">{errors.email.message}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="enq-phone" className="block text-[13.5px] font-medium text-[#111214]">
            Phone (optional)
          </label>
          <input id="enq-phone" type="tel" placeholder="+971 ..." {...register("phone")} className={inputClass} />
        </div>
        {enquiryType === "course" && (
          <div>
            <label htmlFor="enq-course" className="block text-[13.5px] font-medium text-[#111214]">
              Programme of interest
            </label>
            <select id="enq-course" {...register("courseSlug")} className={inputClass}>
              {COURSES.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.title}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      <div>
        <label htmlFor="enq-message" className="block text-[13.5px] font-medium text-[#111214]">
          Message *
        </label>
        <textarea
          id="enq-message"
          rows={4}
          placeholder="How can our team help you?"
          {...register("message")}
          className={inputClass}
        />
        {errors.message && (
          <p className="mt-1.5 text-[12.5px] text-[#B84226]">{errors.message.message}</p>
        )}
      </div>

      <div>
        <label className="flex items-start gap-2.5 text-[13px] text-[#52555A] cursor-pointer">
          <input
            type="checkbox"
            {...register("consent")}
            className="mt-1 h-4 w-4 rounded accent-[#111214]"
          />
          <span>I agree to be contacted regarding my enquiry in line with the Privacy Policy.</span>
        </label>
        {errors.consent && (
          <p className="mt-1 text-[12.5px] text-[#B84226]">{errors.consent.message}</p>
        )}
      </div>

      {notice && (
        <div
          role="status"
          className="rounded-xl border border-[#0F5C48]/25 bg-[#0F5C48]/[0.06] p-4 text-[13.5px] text-[#0F5C48]"
        >
          {notice}
        </div>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex items-center justify-center gap-2 rounded-full bg-[#111214] px-6 py-3 text-[14px] font-medium text-white transition-colors hover:bg-[#23252A] disabled:opacity-60 focus-ring"
      >
        {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
        Validate Enquiry
      </button>
    </form>
  );
}
