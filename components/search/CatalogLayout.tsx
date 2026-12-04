import { Suspense } from "react";
import { PackageSearch } from "lucide-react";
import Link from "next/link";
import { Product } from "@/lib/cms-types";
import ProductThumbnail from "@/components/ProductThumbnail";
import MobileFilters from "@/components/search/MobileFilters";
import { cn } from "@/lib/utils";

/**
 * Shared shell for every product listing (search, category, deals, best
 * sellers): page banner, sticky filter column, toolbar and product grid.
 */
export default function CatalogLayout({
  eyebrow,
  title,
  description,
  tone = "plain",
  products,
  sidebar,
  toolbarEnd,
  activeFilterCount = 0,
  emptyTitle = "Nothing here yet",
  emptyBody = "Try a different search, or browse our best sellers.",
}: {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  tone?: "plain" | "deal" | "brand";
  products: Product[];
  sidebar?: React.ReactNode;
  toolbarEnd?: React.ReactNode;
  activeFilterCount?: number;
  emptyTitle?: string;
  emptyBody?: string;
}) {
  const banner = {
    plain: "bg-white border border-line text-ink",
    deal: "bg-sun-soft text-ink",
    brand: "bg-brand-ink text-white",
  }[tone];

  return (
    <div className="container-page py-4 md:py-6">
      <header data-surface={tone === "brand" ? "dark" : undefined} className={cn("relative mb-5 overflow-hidden rounded-3xl px-6 py-7 md:px-8", banner)}>
        {eyebrow && (
          <p className={cn("mb-1 text-xs font-bold uppercase tracking-[0.14em]", tone === "brand" ? "text-sun" : "text-clay")}>
            {eyebrow}
          </p>
        )}
        <h1 className="font-display text-3xl font-extrabold leading-tight md:text-4xl">{title}</h1>
        {description && (
          <p className={cn("mt-2 max-w-2xl text-sm md:text-base", tone === "brand" ? "text-white/80" : "text-ink-muted")}>
            {description}
          </p>
        )}
        <div className={cn("route-line absolute bottom-5 right-6 hidden w-40 md:block", tone === "brand" ? "text-white/25" : "text-brand/25")} aria-hidden />
      </header>

      <div className="flex items-start gap-6">
        {sidebar && (
          <div className="sticky top-20 hidden max-h-[calc(100vh-6rem)] w-60 shrink-0 overflow-y-auto rounded-3xl border border-line bg-white p-5 md:block lg:top-32 lg:max-h-[calc(100vh-9rem)]">
            <Suspense fallback={<div className="h-64 animate-pulse rounded-2xl bg-sand" />}>{sidebar}</Suspense>
          </div>
        )}

        <div className="min-w-0 flex-1">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              {sidebar && (
                <MobileFilters activeCount={activeFilterCount}>
                  <Suspense fallback={null}>{sidebar}</Suspense>
                </MobileFilters>
              )}
              <p className="text-sm text-ink-muted" aria-live="polite">
                <span className="font-semibold text-ink tabular">{products.length}</span> product{products.length === 1 ? "" : "s"}
              </p>
            </div>
            {toolbarEnd}
          </div>

          {products.length === 0 ? (
            <div className="flex flex-col items-center rounded-3xl border border-dashed border-line-strong bg-white px-6 py-16 text-center">
              <span className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-tint text-brand">
                <PackageSearch className="h-7 w-7" aria-hidden />
              </span>
              <h2 className="font-display text-xl font-bold text-ink">{emptyTitle}</h2>
              <p className="mt-1 max-w-sm text-sm text-ink-muted">{emptyBody}</p>
              <Link href="/best-sellers" className="mt-5 inline-flex h-11 items-center rounded-full bg-ink px-5 text-sm font-semibold text-white hover:bg-brand-ink">
                Browse best sellers
              </Link>
            </div>
          ) : (
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-4 lg:grid-cols-4 xl:grid-cols-5">
              {products.map((product, i) => (
                <li key={product._id}>
                  <ProductThumbnail product={product} priority={i < 4} />
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
