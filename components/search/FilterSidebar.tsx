"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { useState } from "react";

import { Category } from "@/lib/cms-types";

interface Brand {
  name: string;
  slug?: string;
}

interface FilterSidebarProps {
  brands: Brand[];
  categories: Category[];
  activeCategory: string;
  activeBrands: string[];
  activeMinPrice: string;
  activeMaxPrice: string;
  activeRating: string;
  query: string;
}


const STAR_FILTERS = [4, 3, 2, 1];

function StarRow({ stars }: { stars: number }) {
  return (
    <span className="flex items-center gap-0.5" aria-hidden>
      {[...Array(5)].map((_, i) => (
        <svg
          key={i}
          className="w-3.5 h-3.5"
          viewBox="0 0 24 24"
          fill="#D9951A"
          fillOpacity={i < stars ? 1 : 0.25}
        >
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
      <span className="ml-1 text-sm text-ink">& up</span>
    </span>
  );
}

export default function FilterSidebar({
  brands,
  categories,
  activeCategory,
  activeBrands,
  activeMinPrice,
  activeMaxPrice,
  activeRating,
  query,
}: FilterSidebarProps) {
  const router = useRouter();
  const params = useSearchParams();
  const pathname = usePathname();
  const [minPrice, setMinPrice] = useState(activeMinPrice);
  const [maxPrice, setMaxPrice] = useState(activeMaxPrice);

  const applyParam = (key: string, value: string | null) => {
    if (key === "category" && value) {
        if (pathname === "/best-sellers") {
            const next = new URLSearchParams(params.toString());
            if (value === "all") next.delete("category");
            else next.set("category", value);
            router.push(`/best-sellers?${next.toString()}`);
            return;
        }
        router.push(`/categories/${value}`);
        return;
    }

    const next = new URLSearchParams(params.toString());
    if (value) {
      next.set(key, value);
    } else {
      next.delete(key);
    }
    router.push(`/search?${next.toString()}`);
  };


  const toggleBrand = (brand: string) => {
    const current = activeBrands.includes(brand)
      ? activeBrands.filter((b) => b !== brand)
      : [...activeBrands, brand];
    const next = new URLSearchParams(params.toString());
    if (current.length > 0) {
      next.set("brands", current.join(","));
    } else {
      next.delete("brands");
    }
    router.push(`/search?${next.toString()}`);
  };

  const applyPriceRange = () => {
    const next = new URLSearchParams(params.toString());
    if (minPrice) next.set("minPrice", minPrice); else next.delete("minPrice");
    if (maxPrice) next.set("maxPrice", maxPrice); else next.delete("maxPrice");
    router.push(`/search?${next.toString()}`);
  };

  const currentCategory = categories.find(c => c.slug?.current === activeCategory);

  const parentCategory = currentCategory?.parentCategory as any;

  // Grouping logic: Show sub-categories if one is selected, or show main departments
  const subCategories = activeCategory && activeCategory !== "all"
    ? categories.filter(c => (c.parentCategory as any)?._id === currentCategory?._id)
    : [];
  
  const mainDepartments = categories.filter(c => !c.parentCategory);

  return (
    <aside className="w-full space-y-6 text-sm" aria-label="Filters">
      {/* Departments */}
      <div>
        <h3 className="mb-2 text-xs font-bold uppercase tracking-[0.12em] text-ink-muted">Department</h3>
        <ul className="space-y-1">
          {/* Current Drill-down */}
          {activeCategory && activeCategory !== "all" && (
            <>
              <li className="mb-1">
                 <button 
                  onClick={() => applyParam("category", parentCategory?.slug?.current || "all")}
                  className="flex items-center gap-1 text-stone-600 hover:text-brand-ink font-medium"
                 >
                   <span className="text-[10px]">◀</span>
                   {parentCategory?.name || "Any Department"}
                 </button>
              </li>
              
               <li className="pl-2 font-bold text-ink mb-1">
                 {currentCategory?.name}
               </li>

              <li className="pl-4 border-l border-line ml-1"><ul>
                {subCategories.map((cat) => (
                  <li key={cat._id}>
                    <button
                      onClick={() => applyParam("category", cat.slug?.current as string)}
                      className={`hover:text-brand transition-colors block py-1 text-left ${
                        activeCategory === cat.slug?.current ? "font-bold text-brand" : "text-ink"
                      }`}
                    >
                      {cat.name}
                    </button>
                  </li>
                ))}
              </ul></li>

              <li className="my-3 border-t border-line" aria-hidden />
            </>
          )}

          {/* All Main Departments */}
          <li className="space-y-1"><ul>
            <li className={`text-[11px] uppercase text-ink-muted font-bold tracking-wider mb-2 ${activeCategory && activeCategory !== "all" ? "" : "hidden"}`}>
               Other departments
            </li>
            {mainDepartments.map((cat) => (
              <li key={cat._id}>
                <button
                  onClick={() => applyParam("category", cat.slug?.current as string)}
                  className={`hover:text-brand transition-colors block py-1 text-left ${
                    activeCategory === cat.slug?.current ? "font-bold text-brand" : "text-ink"
                  }`}
                >
                  {cat.name}
                </button>
              </li>
            ))}
          </ul></li>
        </ul>
      </div>


      {/* Customer Reviews */}
      <div>
        <h3 className="mb-2 text-xs font-bold uppercase tracking-[0.12em] text-ink-muted">Customer Review</h3>
        <ul className="space-y-1">
          {STAR_FILTERS.map((stars) => (
            <li key={stars}>
              <button
                onClick={() =>
                  applyParam(
                    "rating",
                    activeRating === String(stars) ? null : String(stars)
                  )
                }
                className={`flex items-center gap-1 hover:text-brand-ink transition-colors ${
                  activeRating === String(stars) ? "font-bold rounded-full bg-brand-tint px-2 -mx-2" : ""
                }`}
                aria-label={`${stars} stars and up`}
              >
                <StarRow stars={stars} />
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Brands */}
      {brands.length > 0 && (
        <div>
          <h3 className="mb-2 text-xs font-bold uppercase tracking-[0.12em] text-ink-muted">Brand</h3>
          <ul className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
            {brands.map((brand) => (
              <li key={brand.name}>
                <label className="flex items-center gap-2 cursor-pointer hover:text-brand-ink">
                  <input
                    type="checkbox"
                    checked={activeBrands.includes(brand.name)}
                    onChange={() => toggleBrand(brand.name)}
                    className="accent-brand w-4 h-4"
                  />
                  <span className="text-ink">{brand.name}</span>
                </label>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Price range */}
      <div>
        <h3 className="mb-2 text-xs font-bold uppercase tracking-[0.12em] text-ink-muted">Price (rand)</h3>
        <div className="flex items-center gap-2">
          <input
            type="number"
            placeholder="Min"
            aria-label="Minimum price in rand"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            className="h-10 w-20 rounded-xl border border-line-input bg-white px-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand"
            min={0}
          />
          <span className="text-ink-muted">–</span>
          <input
            type="number"
            placeholder="Max"
            aria-label="Maximum price in rand"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            className="h-10 w-20 rounded-xl border border-line-input bg-white px-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand"
            min={0}
          />
          <button
            onClick={applyPriceRange}
            className="h-10 rounded-full bg-ink px-4 text-sm font-semibold text-white hover:bg-brand-ink"
          >
            Go
          </button>
        </div>
      </div>

      {/* Active filters — clear all */}
      {(activeBrands.length > 0 || activeMinPrice || activeMaxPrice || activeRating) && (
        <div>
          <button
            onClick={() => router.push(`/search?query=${encodeURIComponent(query)}`)}
            className="text-xs text-brand hover:text-brand-ink hover:underline"
          >
            Clear all filters
          </button>
        </div>
      )}
    </aside>
  );
}
