import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

/** Section title with the brand's dashed "route line" underneath. */
export default function SectionHeading({
  title,
  eyebrow,
  href,
  linkLabel = "See all",
  className,
  id,
}: {
  title: string;
  eyebrow?: string;
  href?: string;
  linkLabel?: string;
  className?: string;
  id?: string;
}) {
  return (
    <div className={cn("mb-5 flex items-end justify-between gap-4", className)}>
      <div>
        {eyebrow && (
          <p className="mb-1 text-xs font-bold uppercase tracking-[0.14em] text-clay">{eyebrow}</p>
        )}
        <h2 id={id} className="font-display text-2xl font-bold text-ink md:text-[1.75rem]">
          {title}
        </h2>
        <div className="route-line mt-2 w-16 text-brand/40" aria-hidden />
      </div>
      {href && (
        <Link
          href={href}
          className="group inline-flex shrink-0 items-center gap-1 rounded-full px-3 py-2 text-sm font-semibold text-brand hover:bg-brand-tint"
        >
          {linkLabel}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
        </Link>
      )}
    </div>
  );
}
