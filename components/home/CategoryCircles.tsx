import { Category } from "@/lib/cms-types";
import Image from "next/image";
import Link from "next/link";
import { imageUrl } from "@/lib/imageUrl";
import SectionHeading from "@/components/ui/SectionHeading";

const TINTS = ["bg-brand-tint", "bg-sun-soft", "bg-clay-soft", "bg-sand", "bg-success-soft"];

export default function CategoryCircles({ categories }: { categories: Category[] }) {
  const departments = (categories ?? [])
    .filter((c) => !c.parentCategory)
    .sort((a, b) => (a.sortOrder ?? 999) - (b.sortOrder ?? 999));
  if (departments.length === 0) return null;

  return (
    <section aria-labelledby="shop-by-department" className="container-page">
      <SectionHeading id="shop-by-department" title="Shop by department" />
      <ul className="-mx-4 flex snap-x gap-3 overflow-x-auto px-4 pb-2 no-scrollbar md:mx-0 md:grid md:grid-cols-4 md:overflow-visible md:px-0 lg:grid-cols-6 xl:grid-cols-8">
        {departments.map((category, i) => (
          <li key={category._id} className="w-28 shrink-0 snap-start md:w-auto">
            <Link
              href={`/categories/${category.slug?.current || ""}`}
              className="group flex flex-col items-center gap-2 rounded-2xl p-1 text-center"
            >
              <span
                className={`relative block aspect-square w-full overflow-hidden rounded-2xl ${TINTS[i % TINTS.length]} ring-1 ring-line transition-all group-hover:-translate-y-0.5 group-hover:shadow-card`}
              >
                {category.image ? (
                  <Image
                    src={imageUrl(category.image).url()}
                    alt=""
                    fill
                    sizes="(max-width: 768px) 112px, 160px"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                ) : (
                  <span className="flex h-full w-full items-center justify-center font-display text-2xl font-extrabold text-brand/70">
                    {category.name?.slice(0, 2)}
                  </span>
                )}
              </span>
              <span className="line-clamp-2 text-xs font-semibold text-ink group-hover:text-brand sm:text-sm">
                {category.name}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
