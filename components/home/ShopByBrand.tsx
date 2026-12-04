import { Brand } from "@/lib/cms-types";
import Image from "next/image";
import Link from "next/link";
import { BadgeCheck } from "lucide-react";
import { imageUrl } from "@/lib/imageUrl";
import SectionHeading from "@/components/ui/SectionHeading";

export default function ShopByBrand({ brands }: { brands: Brand[] }) {
  if (!brands || brands.length === 0) return null;

  return (
    <section aria-labelledby="shop-by-brand" className="container-page">
      <SectionHeading id="shop-by-brand" title="Brands you trust" eyebrow="Official stores" />
      <ul className="-mx-4 flex snap-x gap-3 overflow-x-auto px-4 pb-2 no-scrollbar md:mx-0 md:grid md:grid-cols-4 md:overflow-visible md:px-0 lg:grid-cols-6">
        {brands.map((brand) => (
          <li key={brand._id} className="w-36 shrink-0 snap-start md:w-auto">
            <Link
              href={`/search?query=${encodeURIComponent(brand.name || "")}`}
              className="group relative flex h-28 flex-col items-center justify-center gap-2 rounded-2xl border border-line bg-white p-4 transition-shadow hover:shadow-card"
            >
              {brand.logo ? (
                <span className="relative h-12 w-full">
                  <Image src={imageUrl(brand.logo).url()} alt={brand.name || "Brand"} fill sizes="160px" className="object-contain" />
                </span>
              ) : (
                <span className="font-display text-lg font-bold text-ink">{brand.name}</span>
              )}
              {brand.logo && <span className="text-xs font-semibold text-ink-muted">{brand.name}</span>}
              {brand.isAuthorisedReseller && (
                <span className="absolute right-2 top-2 inline-flex items-center gap-1 rounded-full bg-success-soft px-2 py-0.5 text-[10px] font-bold text-success">
                  <BadgeCheck className="h-3 w-3" aria-hidden /> Official
                </span>
              )}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
