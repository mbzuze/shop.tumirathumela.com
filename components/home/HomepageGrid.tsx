import { HomepageSection } from "@/lib/cms-types";
import ShopCard from "./ShopCard";

/** CMS-curated homepage cards (grid / hero / promo / auth variants). */
export default function HomepageGrid({ sections }: { sections: HomepageSection[] }) {
  if (!sections || sections.length === 0) return null;

  return (
    <section aria-label="Curated collections" className="container-page">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {sections.map((section) => (
          <ShopCard key={section._id} section={section} />
        ))}
      </div>
    </section>
  );
}
