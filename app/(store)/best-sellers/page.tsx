import FilterSidebar from "@/components/search/FilterSidebar";
import CatalogLayout from "@/components/search/CatalogLayout";
import { getAllCategories, getBestSellers } from "@/lib/cms-client";

export const metadata = {
  title: "Best sellers",
  description: "The most popular products on TumiraThumela, across South Africa and Zimbabwe.",
};

interface BestSellersPageProps {
  searchParams: Promise<{ category?: string }>;
}

async function BestSellersPage({ searchParams }: BestSellersPageProps) {
  const { category: categorySlug = "" } = await searchParams;

  const [categories, products] = await Promise.all([getAllCategories(), getBestSellers(categorySlug)]);
  const currentCategory = categorySlug ? categories.find((c) => c.slug?.current === categorySlug) : null;

  const brandSet = new Map<string, string>();
  products.forEach((p) => {
    const b = (p as unknown as { brand?: { name?: string; slug?: { current?: string } } }).brand;
    if (b?.name) brandSet.set(b.name, b.slug?.current ?? b.name);
  });
  const brands = Array.from(brandSet.entries()).map(([name, slug]) => ({ name, slug }));

  return (
    <CatalogLayout
      tone="brand"
      eyebrow="Loved on both sides of the border"
      title={currentCategory ? `Best sellers in ${currentCategory.name}` : "Best sellers"}
      description="Our most popular products, based on what customers are buying. Updated often."
      products={products}
      sidebar={
        <FilterSidebar
          brands={brands}
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          categories={categories as any}
          activeCategory={categorySlug}
          activeBrands={[]}
          activeMinPrice=""
          activeMaxPrice=""
          activeRating=""
          query=""
        />
      }
      emptyTitle="No best sellers found"
      emptyBody="We couldn't find best sellers in this department yet."
    />
  );
}

export default BestSellersPage;
