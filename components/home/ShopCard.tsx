import { HomepageSection } from "@/lib/cms-types";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { imageUrl } from "@/lib/imageUrl";

const card = "flex h-full flex-col rounded-3xl border border-line bg-white p-5";

function CardLink({ href, label }: { href: string; label: string }) {
  return (
    <Link href={href} className="group mt-auto inline-flex items-center gap-1 pt-4 text-sm font-semibold text-brand hover:underline underline-offset-4">
      {label}
      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
    </Link>
  );
}

export default function ShopCard({ section }: { section: HomepageSection }) {
  const { variant, title, items, heroImage, cta, promoCode, promoDiscount, promoSubtext } = section;

  if (variant === "grid") {
    return (
      <div className={card}>
        <h2 className="mb-4 font-display text-lg font-bold text-ink">{title}</h2>
        <ul className="grid flex-grow grid-cols-2 gap-3">
          {items?.slice(0, 4).map((item, idx) => (
            <li key={item._key ?? idx}>
              <Link href={item.href || "#"} className="group flex flex-col gap-1.5">
                <span className="relative block aspect-square w-full overflow-hidden rounded-2xl bg-sand">
                  {item.image && (
                    <Image
                      src={imageUrl(item.image).url()}
                      alt=""
                      fill
                      sizes="(max-width: 640px) 45vw, 160px"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  )}
                </span>
                <span className="line-clamp-1 text-xs font-medium text-ink group-hover:text-brand">{item.label}</span>
              </Link>
            </li>
          ))}
        </ul>
        {cta?.href && <CardLink href={cta.href} label={cta.label || "See more"} />}
      </div>
    );
  }

  if (variant === "hero") {
    return (
      <div className={card}>
        <h2 className="mb-4 font-display text-lg font-bold text-ink">{title}</h2>
        <Link href={cta?.href || "#"} className="group relative block min-h-[220px] flex-grow overflow-hidden rounded-2xl bg-sand" aria-label={title}>
          {heroImage && (
            <Image
              src={imageUrl(heroImage).url()}
              alt=""
              fill
              sizes="(max-width: 640px) 90vw, 320px"
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
          )}
        </Link>
        {cta?.href && <CardLink href={cta.href} label={cta.label || "Shop now"} />}
      </div>
    );
  }

  if (variant === "promo") {
    return (
      <div data-surface="dark" className="relative flex h-full flex-col items-start justify-between overflow-hidden rounded-3xl bg-ink p-6 text-white">
        <div>
          <h2 className="font-display text-xl font-bold">{title}</h2>
          {promoDiscount && (
            <p className="my-3 font-display text-5xl font-extrabold text-sun tabular">
              {promoDiscount}% <span className="text-2xl">off</span>
            </p>
          )}
          {promoSubtext && <p className="max-w-xs text-sm text-white/75">{promoSubtext}</p>}
        </div>
        {promoCode && (
          <p className="mt-5 w-full rounded-xl border-2 border-dashed border-sun/60 px-4 py-2.5 text-center font-mono text-lg font-bold tracking-[0.2em] text-sun">
            <span className="sr-only">Promo code: </span>
            {promoCode}
          </p>
        )}
        {cta?.href && (
          <Link
            href={cta.href}
            className="mt-4 inline-flex h-11 w-full items-center justify-center rounded-full bg-clay text-sm font-semibold text-white hover:bg-clay-hover"
          >
            {cta.label || "Claim offer"}
          </Link>
        )}
      </div>
    );
  }

  return (
    <div className={`${card} items-start justify-center bg-brand-tint`}>
      <h2 className="font-display text-xl font-bold text-ink">{title}</h2>
      {cta?.href && (
        <Link
          href={cta.href}
          className="mt-4 inline-flex h-11 items-center rounded-full bg-brand px-5 text-sm font-semibold text-white hover:bg-brand-ink"
        >
          {cta.label || "Sign in securely"}
        </Link>
      )}
    </div>
  );
}
