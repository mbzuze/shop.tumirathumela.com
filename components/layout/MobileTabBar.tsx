"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, LayoutGrid, Flame, ShoppingBag, User } from "lucide-react";
import useUIStore from "@/store/uiStore";
import useBasketStore from "@/store/store";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

/** Thumb-reachable primary navigation for phones (hidden from md up). */
export default function MobileTabBar() {
  const pathname = usePathname();
  const toggleDrawerMenu = useUIStore((s) => s.toggleDrawerMenu);
  const toggleCartDrawer = useUIStore((s) => s.toggleCartDrawer);
  const count = useBasketStore((s) => s.items.reduce((t, i) => t + i.quantity, 0));
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);

  const item = "flex flex-1 flex-col items-center justify-center gap-0.5 py-2 text-[11px] font-medium";
  const active = (href: string) => (pathname === href ? "text-brand" : "text-ink-muted");

  return (
    <nav
      aria-label="Primary"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden"
    >
      <div className="flex">
        <Link href="/" className={cn(item, active("/"))} aria-current={pathname === "/" ? "page" : undefined}>
          <Home className="h-5 w-5" aria-hidden />
          Home
        </Link>
        <button type="button" onClick={toggleDrawerMenu} className={cn(item, "text-ink-muted")}>
          <LayoutGrid className="h-5 w-5" aria-hidden />
          Shop
        </button>
        <Link href="/deals" className={cn(item, active("/deals"))} aria-current={pathname === "/deals" ? "page" : undefined}>
          <Flame className="h-5 w-5" aria-hidden />
          Deals
        </Link>
        <button type="button" onClick={toggleCartDrawer} className={cn(item, "relative text-ink-muted")} aria-label={`Cart, ${hydrated ? count : 0} items`}>
          <span className="relative">
            <ShoppingBag className="h-5 w-5" aria-hidden />
            {hydrated && count > 0 && (
              <span className="absolute -right-2.5 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-clay px-1 text-[10px] font-bold text-white tabular">
                {count > 99 ? "99+" : count}
              </span>
            )}
          </span>
          Cart
        </button>
        <Link href="/account" className={cn(item, active("/account"))} aria-current={pathname === "/account" ? "page" : undefined}>
          <User className="h-5 w-5" aria-hidden />
          Account
        </Link>
      </div>
    </nav>
  );
}
