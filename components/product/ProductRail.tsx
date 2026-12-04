import { Product } from "@/lib/cms-types";
import ProductThumbnail from "@/components/ProductThumbnail";
import SectionHeading from "@/components/ui/SectionHeading";

/**
 * Horizontally scrolling product row on phones, a tidy grid from md up.
 * Native scroll-snap instead of a JS carousel keeps it light on data.
 */
export default function ProductRail({
  title,
  eyebrow,
  href,
  products,
  limit = 10,
}: {
  title: string;
  eyebrow?: string;
  href?: string;
  products: Product[];
  limit?: number;
}) {
  if (!products?.length) return null;
  const id = `rail-${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
  return (
    <section aria-labelledby={id} className="container-page">
      <SectionHeading id={id} title={title} eyebrow={eyebrow} href={href} />
      <ul className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 no-scrollbar md:mx-0 md:grid md:grid-cols-4 md:gap-4 md:overflow-visible md:px-0 lg:grid-cols-5">
        {products.slice(0, limit).map((product) => (
          <li key={product._id} className="w-[46vw] max-w-[220px] shrink-0 snap-start md:w-auto md:max-w-none">
            <ProductThumbnail product={product} />
          </li>
        ))}
      </ul>
    </section>
  );
}
