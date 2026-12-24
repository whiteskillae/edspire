import Link from "next/link";

interface LogoProps {
  compact?: boolean;
  dark?: boolean;
}

export function Logo({ compact = false, dark = false }: LogoProps) {
  return (
    <Link
      href="/"
      className="inline-flex items-center gap-2.5 focus-ring rounded-lg group"
      aria-label="EDSPIR Academy Home"
    >
      <span
        className={`relative flex h-8 w-8 items-center justify-center rounded-lg border transition-transform duration-200 group-hover:scale-[1.04] ${
          dark
            ? "bg-white text-[#0a0a0a] border-white/15"
            : "bg-[#171717] text-white border-[#171717]"
        }`}
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M2.5 3.5H13.5V5.7H5V7.1H11.5V9.2H5V10.6H13.5V12.8H2.5V3.5Z" fill="currentColor" />
          <circle cx="13" cy="8.15" r="1.45" fill="#a8d946" />
        </svg>
      </span>
      {!compact && (
        <span
          className={`text-[15.5px] font-semibold tracking-[-0.03em] ${
            dark ? "text-white" : "text-[var(--foreground)]"
          }`}
        >
          edspir<span className="text-[#a8d946]">.</span>
        </span>
      )}
    </Link>
  );
}
