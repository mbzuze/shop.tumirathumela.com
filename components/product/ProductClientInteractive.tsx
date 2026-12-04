"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Truck, MapPin, ShieldCheck, RotateCcw, Store } from "lucide-react";
import { imageUrl } from "@/lib/imageUrl";
import AddToBasketButton from "@/components/AddToBasketButton";
import BuyNowButton from "@/components/product/BuyNowButton";
import useLocationStore from "@/store/locationStore";
import useUIStore from "@/store/uiStore";
import { cn, formatPrice } from "@/lib/utils";
import { deliveryPromiseFor, deliveryWindowLabel } from "@/lib/delivery";

interface Variant {
  id?: string;
  title?: string;
  sku?: string;
  price?: number;
  stockCount?: number;
  images?: unknown[];
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export default function ProductClientInteractive({ product }: { product: any }) {
  const { currency, country, city } = useLocationStore();
  const toggleLocationModal = useUIStore((s) => s.toggleLocationModal);
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);

  const variants: Variant[] = product.variants ?? [];
  const [selectedVariant, setSelectedVariant] = useState<Variant | null>(variants[0] || null);

  const price: number = selectedVariant?.price ?? product.price ?? 0;
  const compareAtPrice: number | undefined = product.compareAtPrice;
  const sku = selectedVariant?.sku ?? product.sku;
  const stockCount: number | undefined = selectedVariant?.stockCount ?? product.stockCount;
  const isOutOfStock = stockCount != null && stockCount <= 0;
  const lowStock = !isOutOfStock && stockCount != null && stockCount <= 5;

  const hasDiscount = compareAtPrice != null && compareAtPrice > price;
  const discountPct = hasDiscount ? Math.round(((compareAtPrice! - price) / compareAtPrice!) * 100) : 0;
  const cur = hydrated ? currency : "ZAR";

  const activeProduct = selectedVariant
    ? {
        ...product,
        name: `${product.name} (${selectedVariant.title})`,
        price,
        sku,
      }
    : product;

  const promise = deliveryPromiseFor(country, city);

  return (
    <div className="space-y-5">
      {/* Price */}
      <div>
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <p className="font-display text-4xl font-extrabold text-ink tabular">{formatPrice(price, cur)}</p>
          {hasDiscount && (
            <>
              <p className="text-base text-ink-muted line-through tabular">
                <span className="sr-only">Was </span>
                {formatPrice(compareAtPrice!, cur)}
              </p>
              <span className="rounded-full bg-sun px-2.5 py-1 text-xs font-bold text-ink tabular">Save {discountPct}%</span>
            </>
          )}
        </div>
        <p className="mt-1 text-xs text-ink-muted">
          VAT included{cur === "USD" ? ". USD prices are a guide; card payments settle in rand." : "."}
        </p>
      </div>

      {/* Variant selector */}
      {variants.length > 0 && (
        <fieldset>
          <legend className="mb-2 text-sm font-semibold text-ink">
            Option: <span className="font-normal text-ink-muted">{selectedVariant?.title || "Default"}</span>
          </legend>
          <div className="flex flex-wrap gap-2">
            {variants.map((variant, idx) => {
              const selected = (selectedVariant?.id ?? selectedVariant?.sku) === (variant.id ?? variant.sku);
              const soldOut = variant.stockCount != null && variant.stockCount <= 0;
              return (
                <button
                  key={variant.id ?? idx}
                  type="button"
                  onClick={() => setSelectedVariant(variant)}
                  aria-pressed={selected}
                  className={cn(
                    "flex items-center gap-2 rounded-xl border bg-white p-2 pr-3 text-left text-xs transition-colors",
                    selected ? "border-brand ring-2 ring-brand/25" : "border-line hover:border-line-strong",
                    soldOut && "opacity-60"
                  )}
                >
                  {variant.images?.[0] ? (
                    <span className="relative h-9 w-9 shrink-0 overflow-hidden rounded-lg bg-sand">
                      {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                      <Image src={imageUrl(variant.images[0] as any).url()} alt="" fill sizes="36px" className="object-cover" />
                    </span>
                  ) : null}
                  <span>
                    <span className="block font-semibold text-ink">{variant.title}</span>
                    <span className="text-ink-muted tabular">
                      {soldOut ? "Sold out" : formatPrice(variant.price ?? product.price ?? 0, cur)}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </fieldset>
      )}

      {/* Delivery promise */}
      <div className="rounded-2xl border border-line bg-paper p-4">
        <div className="flex items-start gap-3">
          <Truck className="mt-0.5 h-5 w-5 shrink-0 text-success" aria-hidden />
          <div className="min-w-0 flex-1 text-sm">
            {hydrated ? (
              <>
                <p className="font-semibold text-ink">
                  {promise.costZAR === 0 ? (
                    <span className="text-success">Free delivery</span>
                  ) : (
                    <>Delivery {formatPrice(promise.costZAR, cur)}</>
                  )}{" "}
                  · arrives {deliveryWindowLabel(promise)}
                </p>
                <p className="text-ink-muted">
                  {promise.crossBorder ? "Cross-border delivery from South Africa." : "Order before 14:00 for same-day dispatch."}
                </p>
              </>
            ) : (
              <p className="text-ink-muted">Calculating delivery…</p>
            )}
            <button
              type="button"
              onClick={toggleLocationModal}
              className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-brand hover:underline"
            >
              <MapPin className="h-3.5 w-3.5" aria-hidden />
              {hydrated ? `Delivering to ${city ?? "your area"}` : "Choose location"}, change
            </button>
          </div>
        </div>
      </div>

      {/* Stock */}
      <p className={cn("text-sm font-semibold", isOutOfStock ? "text-clay" : lowStock ? "text-warn" : "text-success")}>
        {isOutOfStock ? "Out of stock" : lowStock ? `Only ${stockCount} left in stock` : "In stock, ready to ship"}
      </p>

      {/* Actions */}
      {!isOutOfStock && (
        <div className="space-y-2.5">
          <AddToBasketButton product={activeProduct} maxQuantity={variants.length > 0 ? undefined : stockCount} />
          <BuyNowButton product={activeProduct} />
        </div>
      )}

      {/* Seller — ready for third-party sellers on the marketplace */}
      <div className="flex items-center gap-3 rounded-2xl border border-line bg-white p-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand text-white">
          <Store className="h-5 w-5" aria-hidden />
        </span>
        <div className="text-sm">
          <p className="text-ink-muted">
            Sold &amp; shipped by{" "}
            <span className="inline-flex items-center gap-1 font-semibold text-ink">
              {product.seller?.name ?? "TumiraThumela"}
            </span>
          </p>
          {sku && <p className="text-xs text-ink-muted">SKU {sku}</p>}
        </div>
      </div>

      <ul className="grid grid-cols-2 gap-2 text-xs text-ink-muted">
        <li className="flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 text-brand" aria-hidden /> Secure card payment
        </li>
        <li className="flex items-center gap-2">
          <RotateCcw className="h-4 w-4 text-brand" aria-hidden />
          <Link href="/returns" className="hover:underline">30-day returns</Link>
        </li>
      </ul>
    </div>
  );
}
