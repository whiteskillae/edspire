import Image from "next/image";
import Link from "next/link";

interface LogoProps {
  compact?: boolean;
  dark?: boolean;
}

export function Logo({ compact = false, dark = false }: LogoProps) {
  return (
    <Link
      href="/"
      className="inline-flex items-center gap-2.5 focus-ring rounded-xl group"
      aria-label="EDSPIR Academy Home"
    >
      <span
        className={`relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl border transition-transform duration-200 group-hover:scale-[1.04] bg-white ${
          dark ? "border-white/20" : "border-[var(--border)]"
        }`}
      >
        <Image
          src="/images/Logo-01.jpg.jpeg"
          alt="EDSPIR Academy logo"
          width={80}
          height={80}
          priority
          className="h-full w-full object-cover object-center scale-[1.85]"
        />
      </span>
      {!compact && (
        <span className="flex flex-col leading-none">
          <span
            className={`text-[15.5px] font-semibold tracking-[-0.025em] ${
              dark ? "text-white" : "text-[var(--foreground)]"
            }`}
          >
            EDSPIR
          </span>
          <span
            className={`mt-0.5 font-mono text-[9.5px] uppercase tracking-[0.18em] ${
              dark ? "text-white/60" : "text-[var(--subtle)]"
            }`}
          >
            Academy
          </span>
        </span>
      )}
    </Link>
  );
}
