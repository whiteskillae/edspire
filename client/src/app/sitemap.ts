import type { MetadataRoute } from "next";
import { COURSES } from "@/data/academy";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://edspiracademy.com";
  const staticRoutes = [
    "",
    "/about",
    "/courses",
    "/workshops",
    "/workshops/register",
    "/gallery",
    "/blogs",
    "/contact",
    "/enrolment",
    "/payment",
    "/privacy-policy",
    "/terms",
    "/refund-policy",
  ];

  return [
    ...staticRoutes.map((route) => ({
      url: `${baseUrl}${route}`,
      changeFrequency: "weekly" as const,
      priority: route === "" ? 1 : 0.8,
    })),
    ...COURSES.map((course) => ({
      url: `${baseUrl}/courses/${course.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    })),
  ];
}
