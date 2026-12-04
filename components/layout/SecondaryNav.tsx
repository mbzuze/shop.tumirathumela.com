"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutGrid, Flame, Store } from "lucide-react";
import useUIStore from "@/store/uiStore";
import { Category } from "@/lib/cms-types";
import { cn } from "@/lib/utils";

export default function SecondaryNav({ categories = [] }: { categories?: Category[] }) {
  const toggleDrawerMenu = useUIStore((state) => state.toggleDrawerMenu);
  const pathname = usePathname();

  const departments = categories
    .filter((c) => !c.parentCategory)
    .sort((a, b) => (a.sortOrder ?? 999) - (b.sortOrder ?? 999))
    .slice(0, 7);

  const linkCls = (href: string) =>
    cn(
      "inline-flex h-10 items-center rounded-full px-3 text-sm font-medium text-ink-muted transition-colors hover:bg-sand hover:text-ink",
      pathname === href && "bg-brand-tint text-brand font-semibold"
    );

  return (
    <nav aria-label="Departments" className="sticky top-16 z-40 hidden border-b border-line bg-white/95 backdrop-blur lg:block">
      <div className="container-page flex items-center gap-1 overflow-x-auto no-scrollbar">
        <button
          type="button"
          onClick={toggleDrawerMenu}
          className="mr-1 inline-flex h-10 shrink-0 items-center gap-2 rounded-full bg-ink px-4 text-sm font-semibold text-white hover:bg-brand-ink"
        >
          <LayoutGrid className="h-4 w-4" aria-hidden />
          All departments
        </button>

        <Link href="/deals" className={cn(linkCls("/deals"), "shrink-0 gap-1.5 text-ink font-semibold")}>
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-sun">
            <Flame className="h-3 w-3 text-ink" aria-hidden />
          </span>
          Deals
        </Link>
        <Link href="/best-sellers" className={cn(linkCls("/best-sellers"), "shrink-0")}>
          Best sellers
        </Link>

        <span className="mx-2 h-5 w-px shrink-0 bg-line" aria-hidden />

        {departments.map((cat) => {
          const href = `/categories/${cat.slug?.current ?? ""}`;
          return (
            <Link key={cat._id} href={href} aria-current={pathname === href ? "page" : undefined} className={cn(linkCls(href), "shrink-0 whitespace-nowrap")}>
              {cat.name}
            </Link>
          );
        })}

        <Link
          href="/sell"
          className="ml-auto inline-flex h-10 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-3 text-sm font-semibold text-brand hover:bg-brand-tint"
        >
          <Store className="h-4 w-4" aria-hidden />
          Sell with us
        </Link>
      </div>
    </nav>
  );
}
