"use client";

import Link from "next/link";
import { ShieldCheck, Truck, RotateCcw, Headphones } from "lucide-react";
import useLocationStore from "@/store/locationStore";
import useUIStore from "@/store/uiStore";
import Logo from "@/components/brand/Logo";
import { useEffect, useState } from "react";

const trust = [
  { icon: Truck, title: "Delivered across the border", body: "Across South Africa and into Zimbabwe, with order tracking." },
  { icon: ShieldCheck, title: "Secure payments", body: "Card payments processed securely by Yoco." },
  { icon: RotateCcw, title: "30-day returns", body: "Most items can be returned within 30 days." },
  { icon: Headphones, title: "Real people, real help", body: "Our support team is here Monday to Saturday." },
];

const columns = [
  {
    title: "Shop",
    links: [
      { href: "/deals", label: "Today's deals" },
      { href: "/best-sellers", label: "Best sellers" },
      { href: "/gift-cards", label: "Gift cards" },
      { href: "/app", label: "Get the app" },
    ],
  },
  {
    title: "Help",
    links: [
      { href: "/track-order", label: "Track a parcel" },
      { href: "/shipping", label: "Shipping & delivery" },
      { href: "/returns", label: "Returns & refunds" },
      { href: "/payment-methods", label: "Payment methods" },
      { href: "/customer-service", label: "Contact support" },
    ],
  },
  {
    title: "Grow with us",
    links: [
      { href: "/sell", label: "Sell on TumiraThumela" },
      { href: "/supply", label: "Become a supplier" },
      { href: "/advertise", label: "Advertise your brand" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About us" },
      { href: "/careers", label: "Careers" },
      { href: "/legal-notice", label: "Legal notice" },
    ],
  },
];

export default function Footer() {
  const { country, currency } = useLocationStore();
  const toggleLocationModal = useUIStore((s) => s.toggleLocationModal);
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);

  return (
    <footer className="mt-16 text-sm">
      {/* Trust band */}
      <section aria-label="Why shop with us" className="border-y border-line bg-white">
        <ul className="container-page grid grid-cols-1 gap-6 py-8 sm:grid-cols-2 lg:grid-cols-4">
          {trust.map(({ icon: Icon, title, body }) => (
            <li key={title} className="flex items-start gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-brand-tint text-brand">
                <Icon className="h-5 w-5" aria-hidden />
              </span>
              <span>
                <span className="block font-semibold text-ink">{title}</span>
                <span className="block text-ink-muted">{body}</span>
              </span>
            </li>
          ))}
        </ul>
      </section>

      <div data-surface="dark" className="bg-brand-ink text-white">
        <div className="container-page grid gap-10 py-12 lg:grid-cols-[1.2fr_2fr]">
          <div className="max-w-sm space-y-4">
            <Logo tone="light" showTagline />
            <p className="text-white/75 leading-relaxed">
              One shop for families on both sides of the Limpopo. Shop from South Africa and deliver locally or into
              Zimbabwe, with prices shown in rand or US dollars.
            </p>
            <button
              type="button"
              onClick={toggleLocationModal}
              className="inline-flex h-10 items-center gap-2 rounded-full bg-white/10 px-4 font-semibold ring-1 ring-white/20 hover:bg-white/15"
            >
              <span aria-hidden>{hydrated ? (country === "ZW" ? "🇿🇼" : "🇿🇦") : ""}</span>
              {hydrated ? (country === "ZW" ? "Zimbabwe" : "South Africa") : "Location"}
              <span className="text-white/60" aria-hidden>·</span>
              <span className="tabular">{hydrated ? currency : ""}</span>
            </button>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {columns.map((col) => (
              <nav key={col.title} aria-label={col.title}>
                <h2 className="mb-3 font-display text-sm font-bold uppercase tracking-[0.12em] text-sun">{col.title}</h2>
                <ul className="space-y-2.5">
                  {col.links.map((l) => (
                    <li key={l.href + l.label}>
                      <Link href={l.href} className="text-white/80 hover:text-white hover:underline underline-offset-4">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="container-page">
          <div className="route-line text-white/20" aria-hidden />
        </div>

        <div className="container-page flex flex-col gap-4 py-6 text-xs text-white/65 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} TumiraThumela. All rights reserved.</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            <li><Link href="/terms" className="hover:text-white hover:underline">Terms of use & sale</Link></li>
            <li><Link href="/privacy" className="hover:text-white hover:underline">Privacy</Link></li>
            <li><Link href="/cookies" className="hover:text-white hover:underline">Cookies</Link></li>
            <li><Link href="/legal-notice" className="hover:text-white hover:underline">Legal</Link></li>
          </ul>
          <p className="flex items-center gap-2">
            <span>Pay securely with</span>
            <span className="rounded bg-white px-1.5 py-0.5 text-[10px] font-extrabold tracking-wide text-[#1A1F71]">VISA</span>
            <span className="rounded bg-white px-1.5 py-0.5 text-[10px] font-extrabold tracking-wide text-ink">Mastercard</span>
            <span className="rounded bg-white/10 px-1.5 py-0.5 text-[10px] font-bold ring-1 ring-white/20">Yoco</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
