"use client";

import { useRouter, useSearchParams } from "next/navigation";

const SORT_OPTIONS = [
  { value: "featured", label: "Featured" },
  { value: "price_asc", label: "Price: low to high" },
  { value: "price_desc", label: "Price: high to low" },
  { value: "rating", label: "Top rated" },
  { value: "newest", label: "Newest" },
];

export default function SortSelect({ current }: { current: string }) {
  const router = useRouter();
  const params = useSearchParams();

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const next = new URLSearchParams(params.toString());
    next.set("sort", e.target.value);
    router.push(`/search?${next.toString()}`);
  };

  return (
    <div className="flex items-center gap-2 text-sm">
      <label htmlFor="sort-select" className="whitespace-nowrap font-medium text-ink-muted">Sort by</label>
      <select
        id="sort-select"
        value={current}
        onChange={handleChange}
        className="h-10 cursor-pointer rounded-full border border-line-input bg-white pl-4 pr-8 text-sm font-semibold text-ink focus:outline-none focus:ring-2 focus:ring-brand"
      >
        {SORT_OPTIONS.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}
