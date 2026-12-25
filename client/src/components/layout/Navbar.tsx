"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/courses", label: "Courses" },
  { href: "/workshops", label: "Workshops" },
  { href: "/blogs", label: "Blogs" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header
      className={`sticky top-0 z-40 h-[68px] w-full transition-all duration-200 ${
        scrolled
          ? "bg-[var(--background)]/90 backdrop-blur-md border-b border-[var(--border)]"
          : "bg-[var(--background)]/80 backdrop-blur-sm border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Logo />

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--surface)] px-1.5 py-1"
        >
          {NAV_LINKS.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-3.5 py-1.5 text-[13.5px] font-medium transition-colors focus-ring ${
                  active
                    ? "bg-[var(--card)] text-[var(--foreground)] shadow-sm"
                    : "text-[var(--muted-foreground)] hover:bg-[var(--card)] hover:text-[var(--foreground)]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-2">
          <ThemeToggle />
          <Link
            href="/login"
            className="rounded-full px-3.5 py-2 text-[13.5px] font-medium text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors focus-ring"
          >
            Sign in
          </Link>
          <Link
            href="/enrolment"
            className="inline-flex items-center gap-2 rounded-full bg-[#171717] px-4 py-2 text-[13.5px] font-medium text-white transition-colors hover:bg-black focus-ring dark:bg-[#a8d946] dark:text-[#0a0a0a] dark:hover:bg-[#97c836]"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#a8d946] dark:bg-[#0a0a0a]" />
            Enrol now
          </Link>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] focus-ring"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-b border-[var(--border)] bg-[var(--background)] px-4 py-4 md:hidden">
          <nav className="flex flex-col space-y-1">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2.5 text-[15px] font-medium text-[var(--foreground)] hover:bg-[var(--surface-muted)]"
              >
                {item.label}
              </Link>
            ))}
            <div className="my-2 border-t border-[var(--border)]" />
            <div className="grid grid-cols-2 gap-2 text-[13.5px]">
              <Link href="/about" className="rounded-lg px-3 py-2 text-[var(--muted-foreground)] hover:bg-[var(--surface-muted)]">About</Link>
              <Link href="/courses" className="rounded-lg px-3 py-2 text-[var(--muted-foreground)] hover:bg-[var(--surface-muted)]">Courses</Link>
              <Link href="/workshops" className="rounded-lg px-3 py-2 text-[var(--muted-foreground)] hover:bg-[var(--surface-muted)]">Workshops</Link>
              <Link href="/gallery" className="rounded-lg px-3 py-2 text-[var(--muted-foreground)] hover:bg-[var(--surface-muted)]">Gallery</Link>
              <Link href="/contact" className="rounded-lg px-3 py-2 text-[var(--muted-foreground)] hover:bg-[var(--surface-muted)]">Contact</Link>
              <Link href="/payment" className="rounded-lg px-3 py-2 text-[var(--muted-foreground)] hover:bg-[var(--surface-muted)]">Payment</Link>
            </div>
            <div className="pt-3 grid grid-cols-2 gap-2">
              <Link
                href="/login"
                className="rounded-full border border-[var(--border-strong)] py-2.5 text-center text-[14px] font-medium text-[var(--foreground)]"
              >
                Sign in
              </Link>
              <Link
                href="/enrolment"
                className="rounded-full bg-[#171717] py-2.5 text-center text-[14px] font-medium text-white dark:bg-[#a8d946] dark:text-[#0a0a0a]"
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
