/**
 * Customer-facing delivery promises. Mirrors the published table on
 * /shipping and the charged rates in lib/shipping.ts, so the estimate a
 * shopper sees on a product card is the same one the shipping page states.
 */
import { SHIPPING_ZAR, type Country } from "@/lib/shipping";

const ZA_METROS = ["johannesburg", "pretoria", "cape town", "durban"];
const ZW_METROS = ["harare", "bulawayo"];

export interface DeliveryPromise {
  /** Business-day window, e.g. [3, 5] */
  days: [number, number];
  /** Standard delivery cost in ZAR (0 = free) */
  costZAR: number;
  crossBorder: boolean;
}

export function deliveryPromiseFor(country: Country | null | undefined, city?: string | null): DeliveryPromise {
  const c: Country = country === "ZW" ? "ZW" : "ZA";
  const town = (city ?? "").toLowerCase();
  if (c === "ZW") {
    return {
      days: ZW_METROS.includes(town) ? [3, 5] : [5, 7],
      costZAR: SHIPPING_ZAR.ZW.standard,
      crossBorder: true,
    };
  }
  return {
    days: ZA_METROS.includes(town) ? [1, 2] : [2, 4],
    costZAR: SHIPPING_ZAR.ZA.standard,
    crossBorder: false,
  };
}

/** Current hour in South Africa, where orders are dispatched (SAST, UTC+2, no DST). */
function sastHour(now: Date): number {
  return Number(
    new Intl.DateTimeFormat("en-ZA", { hour: "numeric", hour12: false, timeZone: "Africa/Johannesburg" }).format(now)
  );
}

/**
 * Adds business days (Mon–Fri), honouring the 14:00 SAST same-day dispatch
 * cutoff wherever the shopper is browsing from. Public holidays are not
 * modelled, so estimates around them can be a day optimistic.
 */
export function addBusinessDays(from: Date, days: number): Date {
  const d = new Date(from);
  if (sastHour(d) >= 14) days += 1;
  while (days > 0) {
    d.setDate(d.getDate() + 1);
    const wd = d.getDay();
    if (wd !== 0 && wd !== 6) days -= 1;
  }
  return d;
}

const fmt = (d: Date) =>
  d.toLocaleDateString("en-ZA", { weekday: "short", day: "numeric", month: "short", timeZone: "Africa/Johannesburg" });

/** "Thu 11 Dec – Mon 15 Dec" style window for a promise. */
export function deliveryWindowLabel(promise: DeliveryPromise, now: Date = new Date()): string {
  const [a, b] = promise.days;
  return `${fmt(addBusinessDays(now, a))} – ${fmt(addBusinessDays(now, b))}`;
}
