"use client";

import Link from "next/link";
import Form from "next/form";
import { Search as SearchIcon, MapPin, Menu as MenuIcon, ShoppingBag, ChevronDown, Package } from "lucide-react";
import useBasketStore from "@/store/store";
import useUIStore from "@/store/uiStore";
import useLocationStore from "@/store/locationStore";
import { ClerkLoaded, SignedIn } from "@clerk/nextjs";
import AccountMenu from "./AccountMenu";
import { useEffect, useState } from "react";
import { Category } from "@/lib/cms-types";
import Logo from "@/components/brand/Logo";

function useHydrated() {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  return ready;
}

function DeliveryChip({ compact = false }: { compact?: boolean }) {
  const toggleLocationModal = useUIStore((s) => s.toggleLocationModal);
  const { city, country, currency } = useLocationStore();
  const hydrated = useHydrated();
  const flag = country === "ZW" ? "🇿🇼" : "🇿🇦";

  return (
    <button
      type="button"
      onClick={toggleLocationModal}
      aria-haspopup="dialog"
      aria-label={hydrated ? `Delivering to ${city ?? "your area"}, prices in ${currency}. Change location` : "Choose delivery location"}
      className={
        compact
          ? "inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold text-white ring-1 ring-white/20 hover:bg-white/15"
          : "hidden md:flex items-center gap-2 rounded-xl px-3 py-1.5 text-left text-white hover:bg-white/10 transition-colors"
      }
    >
      {compact ? (
        <>
          <MapPin className="h-3.5 w-3.5" aria-hidden />
          <span className="max-w-[9rem] truncate">{hydrated ? city ?? "Set location" : "…"}</span>
          <span className="text-white/60" aria-hidden>·</span>
          <span className="tabular">{hydrated ? currency : ""}</span>
        </>
      ) : (
        <>
          <span className="text-xl leading-none" aria-hidden>{hydrated ? flag : ""}</span>
          <span className="flex flex-col">
            <span className="text-[11px] leading-tight text-white/70">Delivering to</span>
            <span className="flex items-center gap-1 text-sm font-semibold leading-tight">
              {hydrated ? city ?? "Choose location" : "…"}
              <span className="rounded bg-white/15 px-1.5 py-px text-[10px] font-bold tracking-wide tabular">
                {hydrated ? currency : ""}
              </span>
              <ChevronDown className="h-3.5 w-3.5 opacity-70" aria-hidden />
            </span>
          </span>
        </>
      )}
    </button>
  );
}

function SearchBar({ categories, id }: { categories: Category[]; id: string }) {
  const [selectedDept, setSelectedDept] = useState("all");
  const departments = categories.filter((c) => !c.parentCategory);

  return (
    <Form action="/search" role="search" className="flex w-full items-center rounded-full bg-white shadow-[inset_0_0_0_1px_rgb(0_0_0/0.04)] focus-within:ring-4 focus-within:ring-sun/60">
      <label htmlFor={`${id}-dept`} className="sr-only">Search in department</label>
      <select
        id={`${id}-dept`}
        name="category"
        value={selectedDept}
        onChange={(e) => setSelectedDept(e.target.value)}
        className="hidden lg:block h-11 max-w-[10rem] cursor-pointer appearance-none truncate rounded-l-full border-r border-line bg-sand pl-4 pr-3 text-xs font-semibold text-ink-muted hover:text-ink focus:outline-none"
      >
        <option value="all">All departments</option>
        {departments.map((cat) => (
          <option key={cat._id} value={cat.slug?.current}>{cat.name}</option>
        ))}
      </select>
      <label htmlFor={id} className="sr-only">Search products</label>
      <input
        id={id}
        type="search"
        name="query"
        enterKeyHint="search"
        autoComplete="off"
        placeholder="Search groceries, electronics, gifts for home…"
        className="h-11 w-full min-w-0 flex-1 rounded-l-full bg-transparent px-4 text-[15px] text-ink placeholder:text-ink-muted focus:outline-none lg:rounded-none"
      />
      <button
        type="submit"
        aria-label="Search"
        className="m-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand text-white transition-colors hover:bg-brand-ink sm:w-auto sm:px-4 sm:gap-1.5"
      >
        <SearchIcon className="h-[18px] w-[18px]" aria-hidden />
        <span className="hidden sm:inline text-sm font-semibold">Search</span>
      </button>
    </Form>
  );
}

export default function Navbar({ categories }: { categories: Category[] }) {
  const hydrated = useHydrated();
  const itemCount = useBasketStore((state) => state.items.reduce((total, item) => total + item.quantity, 0));
  const toggleDrawerMenu = useUIStore((state) => state.toggleDrawerMenu);
  const toggleCartDrawer = useUIStore((state) => state.toggleCartDrawer);
  const { initLocation } = useLocationStore();

  useEffect(() => {
    initLocation();
  }, [initLocation]);

  return (
    <header data-surface="dark" className="relative z-50 bg-brand text-white shadow-[0_1px_0_rgb(0_0_0/0.08)] sm:sticky sm:top-0">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-ink"
      >
        Skip to content
      </a>

      <div className="container-page flex h-16 items-center gap-2 md:gap-4">
        <button
          type="button"
          onClick={toggleDrawerMenu}
          aria-label="Open menu"
          className="-ml-2 flex h-11 w-11 items-center justify-center rounded-full hover:bg-white/10 lg:hidden"
        >
          <MenuIcon className="h-6 w-6" aria-hidden />
        </button>

        <Logo tone="light" className="shrink-0" />

        <DeliveryChip />

        <div className="hidden flex-1 sm:block">
          <SearchBar categories={categories} id="site-search" />
        </div>

        <div className="ml-auto flex items-center gap-1 sm:ml-0">
          <div className="hidden sm:block">
            <AccountMenu />
          </div>

          <ClerkLoaded>
            <SignedIn>
              <Link
                href="/orders"
                className="hidden xl:flex h-11 items-center gap-2 rounded-full px-3 text-sm font-semibold hover:bg-white/10"
              >
                <Package className="h-5 w-5" aria-hidden />
                Orders
              </Link>
            </SignedIn>
          </ClerkLoaded>

          <button
            type="button"
            onClick={toggleCartDrawer}
            aria-label={hydrated ? `Open cart, ${itemCount} item${itemCount === 1 ? "" : "s"}` : "Open cart"}
            className="relative flex h-11 items-center gap-2 rounded-full pl-2.5 pr-3 hover:bg-white/10 sm:bg-white/10 sm:ring-1 sm:ring-white/15"
          >
            <ShoppingBag className="h-6 w-6" aria-hidden />
            <span className="hidden sm:inline text-sm font-semibold">Cart</span>
            {hydrated && itemCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-sun px-1 text-[11px] font-bold text-ink tabular sm:static sm:h-6 sm:min-w-6">
                {itemCount > 99 ? "99+" : itemCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile: search + delivery chip */}
      <div className="container-page flex flex-col gap-2 pb-3 sm:hidden">
        <SearchBar categories={categories} id="site-search-mobile" />
        <div>
          <DeliveryChip compact />
        </div>
      </div>
    </header>
  );
}
