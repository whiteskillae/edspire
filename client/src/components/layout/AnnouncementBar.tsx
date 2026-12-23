"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, X } from "lucide-react";
import { ACADEMY_INFO } from "@/data/academy";

export function AnnouncementBar() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div className="relative z-50 bg-[#111214] text-white border-b border-white/10">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2 text-[13px] sm:px-6 lg:px-8">
        <div className="flex flex-1 flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2 py-0.5 text-[11px] font-mono uppercase tracking-[0.06em] text-white/90">
            <span className="h-1.5 w-1.5 rounded-full bg-[#E0684B]" />
            UAE Launch
          </span>
          <span className="text-white/90">{ACADEMY_INFO.announcement}</span>
          <Link
            href="/workshops/register"
            className="inline-flex items-center gap-1 font-medium text-white underline underline-offset-4 decoration-white/40 hover:decoration-white transition-colors"
          >
            Register
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
        <button
          type="button"
          onClick={() => setVisible(false)}
          aria-label="Dismiss announcement"
          className="rounded-md p-1 text-white/60 hover:bg-white/10 hover:text-white transition-colors focus-ring shrink-0"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
