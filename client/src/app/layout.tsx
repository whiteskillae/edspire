import type { Metadata } from "next";
import { Instrument_Sans } from "next/font/google";
import "./globals.css";
import { SiteShell } from "@/components/layout/SiteShell";

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-instrument-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "EDSPIR Academy — Creative Media & Filmmaking Academy in the UAE",
    template: "%s | EDSPIR Academy",
  },
  description:
    "Create. Share. Refine. Practical, project-based training in filmmaking, VFX, animation, video editing and cinematography in the United Arab Emirates.",
  openGraph: {
    title: "EDSPIR Academy — Learn. Create. Inspire.",
    description:
      "Turn your creativity into real skills with four foundation programmes and an AED 100 introductory workshop.",
    type: "website",
    locale: "en_AE",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={instrumentSans.variable} suppressHydrationWarning>
      <body className="min-h-screen bg-[var(--background)] text-[var(--foreground)] font-sans antialiased">
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
