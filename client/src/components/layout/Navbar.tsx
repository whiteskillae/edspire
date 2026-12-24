"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";

const NAV_LINKS = [
  { href: "/#why-edspir", label: "Why EDSPIR" },
  { href: "/#process", label: "The process" },
  { href: "/#programmes", label: "Programmes" },
  { href: "/#plans", label: "Plans" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header
      className={`sticky top-0 z-40 h-[72px] w-full transition-all duration-200 ${
        scrolled
          ? "bg-[var(--background)]/90 backdrop-blur-md border-b border-[var(--border)]"
          : "bg-[var(--background)]/80 backdrop-blur-sm border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between px-6 lg:px-10">
        <Logo />

        {/* Centered clean Sparkdesign navigation */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-[14px] font-medium text-[var(--muted-foreground)] transition-colors hover:text-[var(--foreground)] focus-ring rounded-md"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Right actions */}
        <div className="hidden md:flex items-center gap-2.5">
          <ThemeToggle />
          <Link
            href="/login"
            className="rounded-full px-4 py-2 text-[14px] font-medium text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors focus-ring"
          >
            Sign in
          </Link>
          <Link
            href="/enrolment"
            className="rounded-full bg-[var(--foreground)] px-5 py-2.5 text-[14px] font-medium text-[var(--background)] transition-opacity hover:opacity-88 focus-ring"
          >
            Enrol now
          </Link>
        </div>

        {/* Mobile */}
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--ui-card)] text-[var(--foreground)] focus-ring"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-b border-[var(--border)] bg-[var(--background)] px-6 py-5 md:hidden">
          <nav className="flex flex-col space-y-1">
            {NAV_LINKS.map((item, idx) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-[15px] font-medium text-[var(--foreground)] hover:bg-[var(--ui-soft)]"
              >
                <span className="font-mono text-[11px] text-[var(--muted-foreground)]">
                  0{idx + 1}
                </span>
                {item.label}
              </Link>
            ))}
            <div className="my-2 border-t border-[var(--border)]" />
            <div className="grid grid-cols-2 gap-2 text-[14px]">
              <Link href="/about" className="rounded-lg px-3 py-2 text-[var(--muted-foreground)] hover:bg-[var(--ui-soft)]">About</Link>
              <Link href="/courses" className="rounded-lg px-3 py-2 text-[var(--muted-foreground)] hover:bg-[var(--ui-soft)]">Courses</Link>
              <Link href="/workshops" className="rounded-lg px-3 py-2 text-[var(--muted-foreground)] hover:bg-[var(--ui-soft)]">Workshops</Link>
              <Link href="/gallery" className="rounded-lg px-3 py-2 text-[var(--muted-foreground)] hover:bg-[var(--ui-soft)]">Gallery</Link>
              <Link href="/contact" className="rounded-lg px-3 py-2 text-[var(--muted-foreground)] hover:bg-[var(--ui-soft)]">Contact</Link>
              <Link href="/payment" className="rounded-lg px-3 py-2 text-[var(--muted-foreground)] hover:bg-[var(--ui-soft)]">Payment</Link>
            </div>
            <div className="pt-3 grid grid-cols-2 gap-2">
              <Link
                href="/login"
                className="rounded-full border border-[var(--border)] py-2.5 text-center text-[14px] font-medium text-[var(--foreground)]"
              >
                Sign in
              </Link>
              <Link
                href="/enrolment"
                className="rounded-full bg-[var(--foreground)] py-2.5 text-center text-[14px] font-medium text-[var(--background)]"
              >
                Enrol now
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
