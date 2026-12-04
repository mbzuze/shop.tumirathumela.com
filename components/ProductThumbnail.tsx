"use client";

import { imageUrl } from "@/lib/imageUrl";
import { Product } from "@/lib/cms-types";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Check, Plus, Truck, ImageOff } from "lucide-react";
import useLocationStore from "@/store/locationStore";
import useBasketStore from "@/store/store";
import { cn, formatPrice } from "@/lib/utils";
import { deliveryPromiseFor } from "@/lib/delivery";
import { StarRating } from "@/components/ui/StarRating";

type ProductWithRefs = Product & { brand?: { name?: string } };

function Badge({ product, discountPct }: { product: Product; discountPct: number }) {
  // One badge per card, chosen by priority, so cards stay calm and scannable.
  if (discountPct >= 5)
    return <span className="rounded-full bg-sun px-2.5 py-1 text-[11px] font-bold text-ink tabular">−{discountPct}%</span>;
  if (product.dealBadge === "limited-time")
    return <span className="rounded-full bg-sun px-2.5 py-1 text-[11px] font-bold text-ink">Limited deal</span>;
  if (product.dealBadge === "new")
    return <span className="rounded-full bg-brand px-2.5 py-1 text-[11px] font-bold text-white">New</span>;
  if (product.isBestSeller)
    return <span className="rounded-full bg-white px-2.5 py-1 text-[11px] font-bold text-brand ring-1 ring-brand/20">Best seller</span>;
  return null;
}

function ProductThumbnail({ product, priority = false }: { product: Product; priority?: boolean }) {
  const { currency, country, city } = useLocationStore();
  const addItem = useBasketStore((s) => s.addItem);
  const [hydrated, setHydrated] = useState(false);
  const [added, setAdded] = useState(false);
  useEffect(() => setHydrated(true), []);
  useEffect(() => {
    if (!added) return;
    const t = setTimeout(() => setAdded(false), 1600);
    return () => clearTimeout(t);
  }, [added]);

  const p = product as ProductWithRefs;
  const isOutOfStock = product.stockCount != null && product.stockCount <= 0;
  const price = product.price ?? 0;
  const hasDiscount = product.compareAtPrice != null && product.compareAtPrice > price;
  const discountPct = hasDiscount ? Math.round(((product.compareAtPrice! - price) / product.compareAtPrice!) * 100) : 0;
  const lowStock = !isOutOfStock && product.stockCount != null && product.stockCount <= 5;
  const promise = deliveryPromiseFor(country, city);
  const href = `/product/${product.slug?.current}`;
  const cur = hydrated ? currency : "ZAR";

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white transition-shadow duration-200 hover:shadow-lift focus-within:shadow-lift">
      <div className="relative aspect-square bg-sand/60">
        <div className="absolute left-2.5 top-2.5 z-10">
          {isOutOfStock ? (
            <span className="rounded-full bg-ink px-2.5 py-1 text-[11px] font-bold text-white">Sold out</span>
          ) : (
            <Badge product={product} discountPct={discountPct} />
          )}
        </div>
        {product.images?.[0] ? (
          <Image
            className={cn(
              "object-contain p-4 mix-blend-multiply transition-transform duration-300 group-hover:scale-[1.04]",
              isOutOfStock && "opacity-50 grayscale"
            )}
            src={imageUrl(product.images[0]).url()}
            alt=""
            fill
            priority={priority}
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 240px"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-line-strong">
            <ImageOff className="h-10 w-10" aria-hidden />
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-1.5 p-3 sm:p-4">
        {p.brand?.name && (
          <p className="truncate text-[11px] font-semibold uppercase tracking-[0.08em] text-ink-muted">{p.brand.name}</p>
        )}
        <h3 className="line-clamp-2 min-h-[2.5rem] text-sm font-medium leading-5 text-ink">
          <Link href={href} className="after:absolute after:inset-0 after:z-0 after:rounded-2xl focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-brand focus-visible:after:ring-offset-2">
            {product.name}
          </Link>
        </h3>

        {product.rating != null && product.rating > 0 && (
          <StarRating rating={product.rating} count={product.reviewCount ?? undefined} size="sm" />
        )}

        <div className="mt-auto flex items-baseline gap-2 pt-1">
          <p className="font-display text-lg font-bold text-ink tabular">
            {formatPrice(price, cur)}
          </p>
          {hasDiscount && (
            <p className="text-xs text-ink-muted line-through tabular">
              <span className="sr-only">Was </span>
              {formatPrice(product.compareAtPrice!, cur)}
            </p>
          )}
        </div>

        {lowStock ? (
          <p className="text-xs font-semibold text-warn">Only {product.stockCount} left</p>
        ) : (
          <p className="flex items-center gap-1.5 text-xs text-ink-muted">
            <Truck className="h-3.5 w-3.5 shrink-0 text-success" aria-hidden />
            <span className="truncate">
              {hydrated ? (
                <>
                  {promise.costZAR === 0 ? <span className="font-semibold text-success">Free delivery</span> : "Delivers"}
                  {` in ${promise.days[0]}–${promise.days[1]} days`}
                </>
              ) : (
                "Delivery to SA & Zim"
              )}
            </span>
          </p>
        )}
      </div>

      {!isOutOfStock && (
        <button
          type="button"
          onClick={() => {
            addItem(product);
            setAdded(true);
          }}
          aria-label={added ? `${product.name} added to cart` : `Add ${product.name} to cart`}
          className={cn(
            "absolute right-2.5 top-2.5 z-10 flex h-10 w-10 items-center justify-center rounded-full shadow-card transition-all",
            added ? "bg-success text-white" : "bg-white text-ink ring-1 ring-line hover:bg-clay hover:text-white hover:ring-clay",
            "[@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:hover)]:group-focus-within:opacity-100",
            added && "[@media(hover:hover)]:opacity-100"
          )}
        >
          {added ? <Check className="h-5 w-5" aria-hidden /> : <Plus className="h-5 w-5" aria-hidden />}
        </button>
      )}
      <span role="status" aria-live="polite" className="sr-only">
        {added ? "Added to cart" : ""}
      </span>
    </article>
  );
}
export default ProductThumbnail;
