import Link from "next/link";

interface LogoProps {
  compact?: boolean;
  dark?: boolean;
}

export function Logo({ compact = false, dark = false }: LogoProps) {
  return (
    <Link
      href="/"
      className="inline-flex items-center gap-2.5 focus-ring rounded-md group"
      aria-label="EDSPIR Academy Home"
    >
      <span
        className={`relative flex h-8 w-8 items-center justify-center rounded-lg border transition-transform duration-200 group-hover:scale-[1.03] ${
          dark
            ? "bg-white text-[#111214] border-white/20"
            : "bg-[#111214] text-white border-[#111214]"
        }`}
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden="true"
        >
          <rect x="2" y="2.5" width="12" height="2.4" rx="0.6" fill="currentColor" />
          <rect x="2" y="6.8" width="8.5" height="2.4" rx="0.6" fill="currentColor" />
          <rect x="2" y="11.1" width="12" height="2.4" rx="0.6" fill="currentColor" />
          <circle cx="13" cy="8" r="1.4" fill="#B84226" />
        </svg>
      </span>
      {!compact && (
        <span className="flex flex-col leading-none">
          <span
            className={`text-[15px] font-semibold tracking-[-0.02em] ${
              dark ? "text-white" : "text-[#111214]"
            }`}
          >
            EDSPIR
          </span>
          <span
            className={`text-[10px] font-mono uppercase tracking-[0.14em] ${
              dark ? "text-white/60" : "text-[#767A82]"
            }`}
          >
            Academy
          </span>
        </span>
      )}
    </Link>
  );
}
