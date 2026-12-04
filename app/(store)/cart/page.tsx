"use client";

import { validateCoupon } from "@/actions/validateCoupon";
import { imageUrl } from "@/lib/imageUrl";
import { formatPrice, formatDiscountLabel } from "@/lib/utils";
import useBasketStore from "@/store/store";
import useLocationStore from "@/store/locationStore";
import { SignInButton, useAuth, useUser } from "@clerk/nextjs";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Loader2, Trash2, ShoppingCart, Tag, ChevronRight, Shield, Truck, Minus, Plus } from "lucide-react";
import { deliveryPromiseFor } from "@/lib/delivery";

export type Metadata = {
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  clerkUserId: string;
  couponCode?: string;
  discountAmount?: number;
  applicableProducts?: string;
};

function CartPage() {
  const groupedItems = useBasketStore((state) => state.getGroupedItems());
  const { removeItem, addItem, applyCoupon } = useBasketStore();
  const { isSignedIn } = useAuth();
  const { user } = useUser();
  const router = useRouter();
  const { currency, country, city } = useLocationStore();

  const [isClient, setClient] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [couponCode, setCouponCode] = useState("");
  const [discountRule, setDiscountRule] = useState<{ type: "PERCENTAGE" | "FIXED"; value: number } | null>(null);
  const [couponError, setCouponError] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState("");
  const [applicableProducts, setApplicableProducts] = useState<string[]>([]);

  useEffect(() => { setClient(true); }, []);

  if (!isClient) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-brand" aria-label="Loading cart" />
      </div>
    );
  }

  if (groupedItems.length === 0) {
    return (
      <div className="container-page flex min-h-[60vh] items-center justify-center py-10">
        <div className="flex w-full max-w-md flex-col items-center rounded-3xl border border-line bg-white p-10 text-center">
          <span className="mb-4 flex h-16 w-16 items-center justify-center rounded-3xl bg-brand-tint text-brand">
            <ShoppingCart className="h-8 w-8" aria-hidden />
          </span>
          <h1 className="font-display text-2xl font-bold text-ink">Your cart is empty</h1>
          <p className="mt-1 text-ink-muted">Fill it with essentials for home, here or across the border.</p>
          <button
            className="mt-6 h-12 rounded-full bg-clay px-7 font-semibold text-white hover:bg-clay-hover"
            onClick={() => router.push("/")}
          >
            Start shopping
          </button>
        </div>
      </div>
    );
  }

  const handleApplyCoupon = async () => {
    if (!couponCode) return;
    setCouponError("");
    const result = await validateCoupon(couponCode);
    if (result.isValid) {
      const discountType = result.discountType!;
      const discountValue = result.discountValue!;
      setDiscountRule({ type: discountType, value: discountValue });
      setAppliedCoupon(result.code!);
      setApplicableProducts(result.applicableProducts || []);

      const tPrice = useBasketStore.getState().getTotalPrice();
      const applicable = result.applicableProducts || [];
      const base =
        applicable.length === 0
          ? tPrice
          : groupedItems.reduce((acc, item) => {
              if (applicable.includes(item.product._id)) {
                return acc + (item.product.price ?? 0) * item.quantity;
              }
              return acc;
            }, 0);
      const dValue =
        discountType === "FIXED" ? Math.min(discountValue, base) : (base * discountValue) / 100;

      applyCoupon({
        code: result.code!,
        discountType,
        discountValue,
        discountAmount: dValue,
        applicableProductIds: applicable,
      });

      setCouponCode("");
    } else {
      setCouponError(result.message!);
    }
  };

  const handleCheckout = () => {
    if (!isSignedIn) return;
    router.push("/checkout");
  };

  const totalPrice = useBasketStore.getState().getTotalPrice();

  const calculateDiscount = () => {
    if (!discountRule) return 0;
    const base =
      applicableProducts.length === 0
        ? totalPrice
        : groupedItems.reduce((acc, item) => {
            if (applicableProducts.includes(item.product._id)) {
              return acc + (item.product.price ?? 0) * item.quantity;
            }
            return acc;
          }, 0);
    return discountRule.type === "FIXED" ? Math.min(discountRule.value, base) : (base * discountRule.value) / 100;
  };

  const discountLabel = discountRule ? formatDiscountLabel(discountRule.type, discountRule.value, currency) : "";

  const discountValue = calculateDiscount();
  const finalPrice = Math.max(0, totalPrice - discountValue);
  const totalItems = groupedItems.reduce((t, i) => t + i.quantity, 0);

  const promise = deliveryPromiseFor(country, city);

  return (
    <div className="container-page py-6 md:py-10">
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-extrabold text-ink md:text-4xl">Your cart</h1>
          <p className="mt-1 text-sm text-ink-muted">
            <span className="tabular">{totalItems}</span> {totalItems === 1 ? "item" : "items"} · delivering to{" "}
            <span className="font-semibold text-ink">{city ?? (country === "ZW" ? "Zimbabwe" : "South Africa")}</span>
          </p>
        </div>
        <Link href="/" className="hidden text-sm font-semibold text-brand hover:underline sm:inline">
          Continue shopping
        </Link>
      </div>

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_380px]">
        {/* Items */}
        <ul className="divide-y divide-line overflow-hidden rounded-3xl border border-line bg-white">
          {groupedItems.map((item) => {
            const isDiscounted = applicableProducts.includes(item.product._id);
            const lineTotal = (item.product.price ?? 0) * item.quantity;
            const href = `/product/${item.product.slug?.current}`;
            return (
              <li key={item.product._id} className="flex gap-4 p-4 sm:p-5">
                <Link href={href} className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl bg-sand sm:h-28 sm:w-28" tabIndex={-1} aria-hidden>
                  {item.product.images?.[0] ? (
                    <Image
                      src={imageUrl(item.product.images[0]).url()}
                      alt=""
                      fill
                      sizes="112px"
                      className="object-contain p-2 mix-blend-multiply"
                    />
                  ) : (
                    <ShoppingCart className="m-auto h-8 w-8 text-line-strong" />
                  )}
                </Link>

                <div className="flex min-w-0 flex-1 flex-col">
                  <div className="flex items-start justify-between gap-3">
                    <Link href={href} className="line-clamp-2 font-medium text-ink hover:text-brand">
                      {item.product.name}
                    </Link>
                    <p className="shrink-0 text-right font-display text-lg font-bold text-ink tabular">
                      {formatPrice(lineTotal, currency)}
                    </p>
                  </div>
                  {item.quantity > 1 && (
                    <p className="text-xs text-ink-muted tabular">{formatPrice(item.product.price ?? 0, currency)} each</p>
                  )}
                  {isDiscounted && (
                    <span className="mt-2 inline-flex w-max items-center gap-1 rounded-full bg-success-soft px-2.5 py-1 text-xs font-semibold text-success">
                      <Tag className="h-3 w-3" aria-hidden /> {discountLabel} with {appliedCoupon}
                    </span>
                  )}

                  <div className="mt-auto flex items-center gap-3 pt-3">
                    <div className="flex items-center rounded-full bg-sand p-0.5">
                      <button
                        className="flex h-9 w-9 items-center justify-center rounded-full text-ink hover:bg-white"
                        onClick={() => removeItem(item.product._id)}
                        aria-label={`Decrease quantity of ${item.product.name}`}
                      >
                        <Minus className="h-4 w-4" aria-hidden />
                      </button>
                      <span className="w-8 text-center text-sm font-semibold tabular" aria-live="polite">{item.quantity}</span>
                      <button
                        className="flex h-9 w-9 items-center justify-center rounded-full text-ink hover:bg-white"
                        onClick={() => addItem(item.product)}
                        aria-label={`Increase quantity of ${item.product.name}`}
                      >
                        <Plus className="h-4 w-4" aria-hidden />
                      </button>
                    </div>
                    <button
                      className="inline-flex h-9 items-center gap-1.5 rounded-full px-3 text-sm font-medium text-ink-muted hover:bg-clay-soft hover:text-clay"
                      onClick={() => {
                        for (let i = 0; i < item.quantity; i++) {
                          removeItem(item.product._id);
                        }
                      }}
                    >
                      <Trash2 className="h-4 w-4" aria-hidden /> Remove
                    </button>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        {/* Summary */}
        <aside aria-labelledby="summary-heading" className="space-y-4 lg:sticky lg:top-32">
          <div className="rounded-3xl border border-line bg-white p-5 sm:p-6">
            <h2 id="summary-heading" className="font-display text-xl font-bold text-ink">Order summary</h2>

            <dl className="mt-4 space-y-2.5 text-sm">
              <div className="flex justify-between">
                <dt className="text-ink-muted">Items (<span className="tabular">{totalItems}</span>)</dt>
                <dd className="text-ink tabular">{formatPrice(totalPrice, currency)}</dd>
              </div>
              {discountValue > 0 && (
                <div className="flex justify-between text-success">
                  <dt>Promo {appliedCoupon}</dt>
                  <dd className="tabular">−{formatPrice(discountValue, currency)}</dd>
                </div>
              )}
              <div className="flex justify-between">
                <dt className="text-ink-muted">Delivery</dt>
                <dd className="text-ink">
                  {promise.costZAR === 0 ? (
                    <span className="font-semibold text-success">Free</span>
                  ) : (
                    <span className="tabular">from {formatPrice(promise.costZAR, currency)}</span>
                  )}
                </dd>
              </div>
              <div className="flex items-baseline justify-between border-t border-line pt-3">
                <dt className="font-semibold text-ink">Subtotal</dt>
                <dd className="font-display text-2xl font-extrabold text-ink tabular">{formatPrice(finalPrice, currency)}</dd>
              </div>
            </dl>
            <p className="mt-1 text-xs text-ink-muted">VAT included. Delivery is confirmed at checkout.</p>

            <div className="mt-5">
              {isSignedIn ? (
                <button
                  className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-clay font-semibold text-white shadow-card hover:bg-clay-hover disabled:opacity-50"
                  onClick={handleCheckout}
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Processing…
                    </>
                  ) : (
                    <>
                      Checkout securely <ChevronRight className="h-4 w-4" aria-hidden />
                    </>
                  )}
                </button>
              ) : (
                <SignInButton mode="modal">
                  <button className="h-12 w-full rounded-full bg-clay font-semibold text-white shadow-card hover:bg-clay-hover">
                    Sign in to check out
                  </button>
                </SignInButton>
              )}
              <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-ink-muted">
                <Shield className="h-3.5 w-3.5" aria-hidden /> Secure card payment with Yoco
              </p>
            </div>
          </div>

          {/* Promo code */}
          <div className="rounded-3xl border border-line bg-white p-5 sm:p-6">
            <label htmlFor="promo-code" className="block text-sm font-semibold text-ink">
              Promo code
            </label>
            <div className="mt-2 flex gap-2">
              <input
                id="promo-code"
                type="text"
                autoComplete="off"
                className="h-11 min-w-0 flex-1 rounded-full border border-line-input bg-white px-4 text-sm uppercase tracking-wide focus:outline-none focus:ring-2 focus:ring-brand"
                placeholder="Enter code"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleApplyCoupon()}
                aria-invalid={!!couponError}
                aria-describedby="promo-feedback"
              />
              <button
                type="button"
                onClick={handleApplyCoupon}
                className="h-11 rounded-full bg-ink px-5 text-sm font-semibold text-white hover:bg-brand-ink"
              >
                Apply
              </button>
            </div>
            <div id="promo-feedback" aria-live="polite">
              {couponError && <p className="mt-2 text-xs font-medium text-clay">{couponError}</p>}
              {appliedCoupon && (
                <p className="mt-2 flex items-center gap-1 text-xs font-medium text-success">
                  <Tag className="h-3 w-3" aria-hidden /> {appliedCoupon} applied ({discountLabel}
                  {applicableProducts.length > 0 ? " on selected items" : ""})
                </p>
              )}
            </div>
          </div>

          <div className="flex items-start gap-3 rounded-3xl bg-brand-tint p-4 text-sm text-brand-ink">
            <Truck className="mt-0.5 h-5 w-5 shrink-0" aria-hidden />
            <p>
              {promise.crossBorder
                ? `Cross-border delivery to ${city ?? "Zimbabwe"} in ${promise.days[0]}–${promise.days[1]} business days.`
                : `Free standard delivery in ${promise.days[0]}–${promise.days[1]} business days.`}{" "}
              <Link href="/shipping" className="font-semibold underline">Delivery details</Link>
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}

export default CartPage;
