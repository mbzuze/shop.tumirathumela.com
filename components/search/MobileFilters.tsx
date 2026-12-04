"use client";

import { useState } from "react";
import { SlidersHorizontal } from "lucide-react";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

/** Bottom-sheet wrapper so filters are reachable on phones. */
export default function MobileFilters({ children, activeCount = 0 }: { children: React.ReactNode; activeCount?: number }) {
  const [open, setOpen] = useState(false);
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <button
          type="button"
          className="inline-flex h-10 items-center gap-2 rounded-full bg-white px-4 text-sm font-semibold text-ink ring-1 ring-line hover:bg-sand md:hidden"
        >
          <SlidersHorizontal className="h-4 w-4" aria-hidden />
          Filters
          {activeCount > 0 && (
            <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-brand px-1 text-[11px] font-bold text-white tabular">
              {activeCount}
            </span>
          )}
        </button>
      </SheetTrigger>
      <SheetContent side="bottom" className="max-h-[85vh] overflow-y-auto rounded-t-3xl border-line bg-white px-5 pb-8 pt-2">
        <SheetHeader className="px-0">
          <SheetTitle className="font-display text-xl font-bold text-ink">Filter results</SheetTitle>
          <SheetDescription className="sr-only">Narrow the product list</SheetDescription>
        </SheetHeader>
        {/* Close the sheet after any filter navigation */}
        <div onClickCapture={(e) => {
          const t = e.target as HTMLElement;
          if (t.closest("button") && !t.closest("[data-keep-open]")) setTimeout(() => setOpen(false), 150);
        }}>
          {children}
        </div>
      </SheetContent>
    </Sheet>
  );
}
