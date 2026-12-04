import Link from "next/link";
import { cn } from "@/lib/utils";

/**
 * TumiraThumela wordmark. The mark is two parcel dots joined by the dashed
 * "route line" — the brand's signature motif (sending between ZA and ZW).
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      className={cn("h-9 w-9 shrink-0", className)}
      aria-hidden="true"
      focusable="false"
    >
      <rect width="40" height="40" rx="11" fill="currentColor" />
      <circle cx="11" cy="27" r="4" fill="#F2B33D" />
      <path
        d="M14.5 24.5 C 19 13, 24 12, 28 13"
        fill="none"
        stroke="#FBF7F0"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeDasharray="3.2 3.4"
      />
      <path d="M26 9.5 L31.5 13.2 L26.2 17" fill="none" stroke="#FBF7F0" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Logo({
  className,
  tone = "light",
  showTagline = false,
}: {
  className?: string;
  tone?: "light" | "dark";
  showTagline?: boolean;
}) {
  return (
    <Link
      href="/"
      aria-label="TumiraThumela home"
      className={cn(
        "group inline-flex items-center gap-2.5 rounded-lg focus-visible:outline-offset-4",
        className
      )}
    >
      <LogoMark className={tone === "light" ? "text-clay" : "text-brand"} />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-[1.35rem] font-extrabold tracking-tight",
            tone === "light" ? "text-white" : "text-ink"
          )}
        >
          tumira<span className={tone === "light" ? "text-sun" : "text-clay"}>thumela</span>
        </span>
        {showTagline && (
          <span
            className={cn(
              "mt-1 text-[0.68rem] font-medium uppercase tracking-[0.14em]",
              tone === "light" ? "text-white/70" : "text-ink-muted"
            )}
          >
            Mzansi ⇄ Zimbabwe
          </span>
        )}
      </span>
    </Link>
  );
}
