import CatalogLayout from "@/components/search/CatalogLayout";
import { getDeals } from "@/lib/cms-client";

export const metadata = {
  title: "Today's deals",
  description: "Limited-time deals and markdowns across TumiraThumela's full catalogue.",
};

async function DealsPage() {
  const products = await getDeals({ pageSize: 96 });

  return (
    <CatalogLayout
      tone="deal"
      eyebrow="Price drops"
      title="Today's deals"
      description={
        products.length > 0
          ? `${products.length} products marked down right now. Deals refresh regularly, so check back often.`
          : "New deals are added regularly. Check back soon."
      }
      products={products}
      emptyTitle="No active deals right now"
      emptyBody="Our next markdowns are on the way. In the meantime, see what everyone's buying."
    />
  );
}

export default DealsPage;
