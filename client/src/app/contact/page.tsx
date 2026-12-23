import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { EnquiryForm } from "@/components/forms/EnquiryForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Send a general or course enquiry to EDSPIR Academy.",
};

export default function ContactPage() {
  return (
    <div className="bg-[#FAF9F6] py-16 lg:py-24">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-5 space-y-6">
          <SectionHeading
            eyebrow="Contact & Enquiries"
            title="Speak with the academy team."
            description="Have questions about the four-week programmes, equipment, schedules or the AED 100 introductory workshop?"
          />

          <div className="rounded-[20px] hairline-card p-6 space-y-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#B84226]">
              Official Details — Pending Approval
            </p>
            {[
              { icon: Mail, label: "Email", value: "Official academy email to be confirmed" },
              { icon: Phone, label: "Telephone", value: "Official UAE number to be confirmed" },
              { icon: MessageCircle, label: "WhatsApp", value: "Approved WhatsApp number to be added" },
              { icon: MapPin, label: "Location", value: "United Arab Emirates (venue pin pending)" },
              { icon: Clock, label: "Business Hours", value: "To be confirmed before launch" },
            ].map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#F3F1EC] text-[#52555A]">
                  <Icon className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[12.5px] font-medium text-[#111214]">{label}</p>
                  <p className="text-[13px] text-[#767A82]">{value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7">
          <EnquiryForm />
        </div>
      </div>
    </div>
  );
}
