"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  Menu,
  X,
  ArrowUpRight,
  Clapperboard,
  Film,
  Aperture,
  Sparkles,
} from "lucide-react";
import { Logo } from "./Logo";
import { COURSES } from "@/data/academy";

const COURSE_ICONS: Record<string, React.ReactNode> = {
  "vfx-animation": <Sparkles className="h-4 w-4 text-[#B84226]" />,
  "video-editing": <Film className="h-4 w-4 text-[#B84226]" />,
  cinematography: <Aperture className="h-4 w-4 text-[#B84226]" />,
  "film-direction": <Clapperboard className="h-4 w-4 text-[#B84226]" />,
};

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/courses", label: "Courses", hasDropdown: true },
  { href: "/workshops", label: "Workshops" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact Us" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [coursesOpen, setCoursesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setCoursesOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setCoursesOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setCoursesOpen(false);
  }, [pathname]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-200 ${
        scrolled
          ? "bg-[#FAF9F6]/92 backdrop-blur-md border-b border-[var(--border)] shadow-[0_1px_0_rgba(17,18,20,0.03)]"
          : "bg-[#FAF9F6]/85 backdrop-blur-sm border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Logo />

        {/* Desktop Nav — Relay-inspired centered clean pill/row */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-1 rounded-full border border-[var(--border)] bg-white/80 px-1.5 py-1 shadow-[0_1px_2px_rgba(17,18,20,0.03)]"
        >
          {NAV_LINKS.map((item) => {
            if (item.hasDropdown) {
              return (
                <div
                  key={item.href}
                  ref={dropdownRef}
                  className="relative"
                  onMouseEnter={() => setCoursesOpen(true)}
                  onMouseLeave={() => setCoursesOpen(false)}
                >
                  <button
                    type="button"
                    aria-expanded={coursesOpen}
                    aria-haspopup="menu"
                    onClick={() => setCoursesOpen((prev) => !prev)}
                    className={`inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-[13.5px] font-medium transition-colors focus-ring ${
                      isActive(item.href)
                        ? "bg-[#111214]/6 text-[#111214]"
                        : "text-[#52555A] hover:text-[#111214] hover:bg-[#111214]/[0.04]"
                    }`}
                  >
                    {item.label}
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-150 ${
                        coursesOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {coursesOpen && (
                    <div
                      role="menu"
                      className="absolute left-1/2 top-full z-50 w-[440px] -translate-x-1/2 pt-2"
                    >
                      <div className="rounded-2xl border border-[var(--border)] bg-white p-2 shadow-[0_20px_50px_-15px_rgba(17,18,20,0.16)]">
                        <div className="px-3 py-2 flex items-center justify-between border-b border-[var(--border)]">
                          <span className="text-[11px] font-mono uppercase tracking-[0.1em] text-[#767A82]">
                            Foundation Programmes (4 Weeks)
                          </span>
                          <Link
                            href="/courses"
                            className="inline-flex items-center gap-0.5 text-[12px] font-medium text-[#111214] hover:text-[#B84226]"
                          >
                            View all <ArrowUpRight className="h-3 w-3" />
                          </Link>
                        </div>
                        <div className="mt-1 grid grid-cols-1 gap-0.5">
                          {COURSES.map((course) => (
                            <Link
                              key={course.slug}
                              href={`/courses/${course.slug}`}
                              role="menuitem"
                              className="flex items-start gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-[#FAF9F6] focus-ring"
                            >
                              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--border)] bg-[#FAF9F6]">
                                {COURSE_ICONS[course.slug]}
                              </span>
                              <div className="min-w-0 flex-1">
                                <div className="flex items-center justify-between gap-2">
                                  <span className="text-[13.5px] font-medium text-[#111214]">
                                    {course.title}
                                  </span>
                                  <span className="text-[11px] font-mono text-[#767A82] shrink-0">
                                    AED {course.offerPriceAED.toLocaleString()}*
                                  </span>
                                </div>
                                <p className="mt-0.5 text-[12px] text-[#52555A] line-clamp-1">
                                  {course.summary}
                                </p>
                              </div>
                            </Link>
                          ))}
                        </div>
                        <div className="mt-1.5 rounded-xl bg-[#F3F1EC] px-3 py-2 flex items-center justify-between">
                          <span className="text-[12px] text-[#52555A]">
                            New to filmmaking? Start with the AED 100 workshop.
                          </span>
                          <Link
                            href="/workshops/register"
                            className="text-[12px] font-medium text-[#B84226] hover:underline shrink-0 ml-2"
                          >
                            Book →
                          </Link>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-3.5 py-1.5 text-[13.5px] font-medium transition-colors focus-ring ${
                  isActive(item.href)
                    ? "bg-[#111214]/6 text-[#111214]"
                    : "text-[#52555A] hover:text-[#111214] hover:bg-[#111214]/[0.04]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center gap-2.5">
          <Link
            href="/login"
            className="rounded-full px-3.5 py-2 text-[13.5px] font-medium text-[#52555A] hover:text-[#111214] transition-colors focus-ring"
          >
            Sign in
          </Link>
          <Link
            href="/enrolment"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#111214] px-4 py-2 text-[13.5px] font-medium text-white shadow-[0_1px_2px_rgba(17,18,20,0.2)] transition-all hover:bg-[#23252A] focus-ring"
          >
            Enrol Now
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-white text-[#111214] lg:hidden focus-ring"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[var(--border)] bg-white lg:hidden">
          <div className="mx-auto max-w-7xl px-4 py-4 space-y-1 sm:px-6">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`block rounded-xl px-3.5 py-2.5 text-[15px] font-medium transition-colors ${
                  isActive(item.href)
                    ? "bg-[#F3F1EC] text-[#111214]"
                    : "text-[#52555A] hover:bg-[#FAF9F6] hover:text-[#111214]"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-2 pb-1 px-3.5">
              <p className="text-[11px] font-mono uppercase tracking-[0.1em] text-[#767A82] mb-2">
                Quick Links
              </p>
              <div className="grid grid-cols-2 gap-2">
                {COURSES.map((course) => (
                  <Link
                    key={course.slug}
                    href={`/courses/${course.slug}`}
                    className="rounded-lg border border-[var(--border)] bg-[#FAF9F6] px-2.5 py-2 text-[12.5px] font-medium text-[#111214]"
                  >
                    {course.shortTitle}
                  </Link>
                ))}
              </div>
            </div>
            <div className="pt-3 border-t border-[var(--border)] flex flex-col gap-2">
              <div className="grid grid-cols-2 gap-2">
                <Link
                  href="/login"
                  className="rounded-full border border-[var(--border-strong)] px-4 py-2.5 text-center text-[14px] font-medium text-[#111214]"
                >
                  Sign in
                </Link>
                <Link
                  href="/enrolment"
                  className="rounded-full bg-[#111214] px-4 py-2.5 text-center text-[14px] font-medium text-white"
                >
                  Enrol Now
                </Link>
              </div>
              <Link
                href="/workshops/register"
                className="rounded-full bg-[#B84226]/10 px-4 py-2.5 text-center text-[13.5px] font-medium text-[#B84226]"
              >
                Register for AED 100 Workshop
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
