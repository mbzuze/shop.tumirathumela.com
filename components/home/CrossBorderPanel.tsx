"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { MapPin, Truck, ShieldCheck, RotateCcw, ArrowRight } from "lucide-react";
import useLocationStore from "@/store/locationStore";
import useUIStore from "@/store/uiStore";
import { deliveryPromiseFor, deliveryWindowLabel } from "@/lib/delivery";
import { formatPrice } from "@/lib/utils";

/** Hero side card: where are we delivering, how long, what it costs. */
export function DeliverToCard() {
  const { country, city, currency } = useLocationStore();
  const toggleLocationModal = useUIStore((s) => s.toggleLocationModal);
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);

  const promise = deliveryPromiseFor(country, city);
  const isZW = country === "ZW";

  return (
    <aside className="flex h-full flex-col justify-between gap-6 rounded-3xl border border-line bg-white p-6">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-clay">Your delivery</p>
        <h2 className="mt-2 font-display text-2xl font-bold leading-tight text-ink">
          {hydrated ? (
            <>
              Delivering to <span className="text-brand">{city ?? (isZW ? "Zimbabwe" : "South Africa")}</span>
            </>
          ) : (
            "Delivering across SA & Zim"
          )}
        </h2>
        {hydrated && (
          <dl className="mt-5 space-y-3 text-sm">
            <div className="flex items-start gap-3">
              <dt className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-tint text-brand">
                <Truck className="h-4 w-4" aria-hidden />
                <span className="sr-only">Arrives</span>
              </dt>
              <dd>
                <span className="block font-semibold text-ink">{deliveryWindowLabel(promise)}</span>
                <span className="text-ink-muted">
                  {promise.days[0]}–{promise.days[1]} business days ·{" "}
                  {promise.costZAR === 0 ? (
                    <span className="font-semibold text-success">free standard delivery</span>
                  ) : (
                    <>{formatPrice(promise.costZAR, currency)} cross-border delivery</>
                  )}
                </span>
              </dd>
            </div>
            <div className="flex items-start gap-3">
              <dt className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sun-soft text-warn">
                <span className="text-xs font-bold tabular">{currency}</span>
                <span className="sr-only">Currency</span>
              </dt>
              <dd className="text-ink-muted">
                Prices shown in <span className="font-semibold text-ink">{currency === "USD" ? "US dollars" : "rand"}</span>.
                {isZW && " Card payments settle in rand."}
              </dd>
            </div>
          </dl>
        )}
        {hydrated && (
          <div className="mt-6 rounded-2xl bg-paper p-4" aria-hidden>
            <div className="flex items-center gap-2 text-xs font-semibold text-ink">
              <span className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-sun ring-4 ring-sun/25" /> South Africa
              </span>
              <span className="route-line flex-1 text-brand/50" />
              {promise.crossBorder && (
                <>
                  <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-bold text-ink-muted ring-1 ring-line">Border</span>
                  <span className="route-line flex-1 text-brand/50" />
                </>
              )}
              <span className="flex items-center gap-1.5">
                {city ?? "You"} <span className="h-2.5 w-2.5 rounded-full border-2 border-brand bg-white" />
              </span>
            </div>
          </div>
        )}
      </div>
      <div className="space-y-2">
        <button
          type="button"
          onClick={toggleLocationModal}
          className="flex h-11 w-full items-center justify-center gap-2 rounded-full bg-ink text-sm font-semibold text-white hover:bg-brand-ink"
        >
          <MapPin className="h-4 w-4" aria-hidden />
          {hydrated && isZW ? "Change delivery town" : "Sending to family in Zim? Switch"}
        </button>
        <Link href="/shipping" className="block text-center text-xs font-semibold text-brand hover:underline">
          How cross-border delivery works
        </Link>
      </div>
    </aside>
  );
}

const promises = [
  { icon: Truck, title: "SA & Zim delivery", body: "Track every order" },
  { icon: ShieldCheck, title: "Pay securely", body: "Card via Yoco" },
  { icon: RotateCcw, title: "30-day returns", body: "On most items" },
];

/** Thin strip of brand promises under the hero. */
export function PromiseStrip() {
  return (
    <ul className="container-page grid grid-cols-3 gap-2 sm:gap-4">
      {promises.map(({ icon: Icon, title, body }) => (
        <li key={title} className="flex flex-col items-center gap-2 rounded-2xl bg-white p-3 text-center ring-1 ring-line sm:flex-row sm:p-4 sm:text-left">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-tint text-brand">
            <Icon className="h-5 w-5" aria-hidden />
          </span>
          <span>
            <span className="block text-xs font-semibold text-ink sm:text-sm">{title}</span>
            <span className="hidden text-xs text-ink-muted sm:block">{body}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}

/** Marketplace + diaspora bento: two big storytelling tiles. */
export function StoryTiles() {
  return (
    <section aria-label="More from TumiraThumela" className="container-page grid gap-4 md:grid-cols-2">
      <div className="relative overflow-hidden rounded-3xl bg-sun-soft p-7 sm:p-9">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-warn">For the diaspora</p>
        <h2 className="mt-2 max-w-sm font-display text-3xl font-extrabold leading-tight text-ink">
          Groceries for home, paid from here.
        </h2>
        <p className="mt-3 max-w-sm text-ink-muted">
          Fill a cart from South Africa and deliver it to Harare, Bulawayo or other Zimbabwean towns. We handle the border.
        </p>
        <Link
          href="/shipping"
          className="mt-6 inline-flex h-11 items-center gap-2 rounded-full bg-ink px-5 text-sm font-semibold text-white hover:bg-brand-ink"
        >
          See delivery to Zimbabwe <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
        <div className="route-line absolute bottom-8 right-0 w-1/3 text-warn/30" aria-hidden />
      </div>
      <div data-surface="dark" className="relative overflow-hidden rounded-3xl bg-brand-ink p-7 text-white sm:p-9">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-sun">Sell with us</p>
        <h2 className="mt-2 max-w-sm font-display text-3xl font-extrabold leading-tight">
          Reach customers in two countries.
        </h2>
        <p className="mt-3 max-w-sm text-white/80">
          List your products on TumiraThumela and we&apos;ll bring the shoppers, payments and cross-border delivery.
        </p>
        <Link
          href="/sell"
          className="mt-6 inline-flex h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-brand-ink hover:bg-brand-tint"
        >
          Become a seller <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </div>
    </section>
  );
}
