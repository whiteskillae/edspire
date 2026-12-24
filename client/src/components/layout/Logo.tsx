import Link from "next/link";

interface LogoProps {
  compact?: boolean;
  dark?: boolean;
}

export function Logo({ compact = false, dark = false }: LogoProps) {
  return (
    <Link
      href="/"
      className="inline-flex items-center gap-2.5 focus-ring rounded-full group"
      aria-label="EDSPIR Academy Home"
    >
      <span
        className={`relative flex h-8 w-8 items-center justify-center rounded-full transition-transform duration-200 group-hover:scale-[1.04] ${
          dark
            ? "bg-white text-[#111111]"
            : "bg-[var(--foreground)] text-[var(--background)]"
        }`}
      >
        <svg
          width="15"
          height="15"
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M8 1.5C9.4 5.1 10.9 6.6 14.5 8C10.9 9.4 9.4 10.9 8 14.5C6.6 10.9 5.1 9.4 1.5 8C5.1 6.6 6.6 5.1 8 1.5Z"
            fill="currentColor"
          />
        </svg>
      </span>
      {!compact && (
        <span
          className={`text-[16px] font-medium tracking-[-0.025em] ${
            dark ? "text-white" : "text-[var(--foreground)]"
          }`}
        >
          edspir
        </span>
      )}
    </Link>
  );
}
