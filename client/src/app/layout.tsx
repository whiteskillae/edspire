import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SiteShell } from "@/components/layout/SiteShell";

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "EDSPIR Academy — Creative Media & Filmmaking Academy in the UAE",
    template: "%s | EDSPIR Academy",
  },
  description:
    "Turn your creativity into real skills. Practical, project-based training in filmmaking, VFX, animation, video editing and cinematography in the UAE.",
  openGraph: {
    title: "EDSPIR Academy — Learn. Create. Inspire.",
    description:
      "Four practical 4-week foundation programmes and an AED 100 introductory live workshop in the UAE.",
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
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-[var(--background)] text-[var(--foreground)] font-sans antialiased">
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
