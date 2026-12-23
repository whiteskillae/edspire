import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ACADEMY_INFO } from "@/data/academy";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about EDSPIR Academy's foundation-first approach to practical filmmaking and creative media education in the UAE.",
};

export default function AboutPage() {
  return (
    <div className="bg-[#FAF9F6] py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="About EDSPIR Academy"
              title="Practical creative media education, grounded in real workflows."
              description="EDSPIR Academy aims to make filmmaking, VFX, animation, video editing and cinematography approachable for beginners in the United Arab Emirates."
            />
            <p className="mt-4 text-[15.5px] leading-[1.7] text-[#52555A]">
              Our launch model starts with affordable introductory live workshops
              (AED 100) and four structured four-week foundation programmes. Each
              course combines instructor demonstrations, guided practice, weekly
              assignments and a final project outcome.
            </p>
            <p className="mt-4 text-[15.5px] leading-[1.7] text-[#52555A]">
              We believe in transparent positioning: we do not invent
              accreditation, employment guarantees, instructor credentials or
              student success statistics.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/courses"
                className="inline-flex items-center gap-2 rounded-full bg-[#111214] px-5 py-2.5 text-[14px] font-medium text-white hover:bg-[#23252A]"
              >
                Explore Courses <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/workshops/register"
                className="inline-flex items-center rounded-full border border-[var(--border-strong)] bg-white px-5 py-2.5 text-[14px] font-medium text-[#111214] hover:bg-[#F3F1EC]"
              >
                Join Introductory Workshop
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[20px] border border-[var(--border)] bg-white shadow-[var(--shadow-card)]">
              <Image
                src="/images/hero-studio.jpg"
                alt="Minimalist filmmaking studio space"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {[
            {
              title: "Vision & Mission",
              body: "Make creative education accessible and practical, helping beginners understand industry workflows and build original portfolio projects.",
            },
            {
              title: "Who It Is For",
              body: "Students, aspiring filmmakers, social media creators, freelancers and career changers starting their creative media journey.",
            },
            {
              title: "Verified Academy Details",
              body: `Based in the ${ACADEMY_INFO.market}. Verified trainer profiles, venue address, batch timings and official contact details will be published once formally approved.`,
            },
          ].map((card) => (
            <div key={card.title} className="rounded-[18px] hairline-card p-6">
              <h2 className="text-[18px] font-semibold text-[#111214]">
                {card.title}
              </h2>
              <p className="mt-2.5 text-[14.5px] leading-[1.65] text-[#52555A]">
                {card.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
