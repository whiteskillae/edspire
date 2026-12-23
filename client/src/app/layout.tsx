import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { SiteShell } from "@/components/layout/SiteShell";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "EDSPIR Academy — Creative Media & Filmmaking Academy in the UAE",
    template: "%s | EDSPIR Academy",
  },
  description:
    "Practical, project-based training in filmmaking, visual effects, animation, video editing and cinematography in the United Arab Emirates.",
  keywords: [
    "EDSPIR Academy",
    "filmmaking academy UAE",
    "video editing course UAE",
    "cinematography course",
    "VFX and animation course",
    "film direction workshop",
  ],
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
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="min-h-screen bg-[var(--bg)] text-[var(--ink)] font-sans antialiased">
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
