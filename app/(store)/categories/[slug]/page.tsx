import type { Metadata } from "next";
import FilterSidebar from "@/components/search/FilterSidebar";
import CatalogLayout from "@/components/search/CatalogLayout";
import { getAllCategories, getProductsByCategory } from "@/lib/cms-client";

function titleFromSlug(slug: string) {
  return slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const categories = await getAllCategories();
  const current = categories.find((c) => c.slug?.current === slug);
  const name = current?.name ?? titleFromSlug(slug);
  return {
    title: name,
    description: current?.description ?? `Shop ${name} on TumiraThumela, delivered across South Africa and Zimbabwe.`,
    alternates: { canonical: `/categories/${slug}` },
  };
}

async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  const [categories, products] = await Promise.all([getAllCategories(), getProductsByCategory(slug)]);
  const currentCategory = categories.find((c) => c.slug?.current === slug);
  const parent = (currentCategory?.parentCategory as unknown as { name?: string } | undefined)?.name;

  const brandSet = new Map<string, string>();
  products.forEach((p) => {
    const b = (p as unknown as { brand?: { name?: string; slug?: { current?: string } } }).brand;
    if (b?.name) brandSet.set(b.name, b.slug?.current ?? b.name);
  });
  const brands = Array.from(brandSet.entries()).map(([name, s]) => ({ name, slug: s }));
  const name = currentCategory?.name || titleFromSlug(slug);

  return (
    <CatalogLayout
      eyebrow={parent ?? "Department"}
      title={name}
      description={currentCategory?.description || `Everything in ${name}, delivered across South Africa and into Zimbabwe.`}
      products={products}
      sidebar={
        <FilterSidebar
          brands={brands}
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          categories={categories as any}
          activeCategory={slug}
          activeBrands={[]}
          activeMinPrice=""
          activeMaxPrice=""
          activeRating=""
          query=""
        />
      }
      emptyTitle="No products here yet"
      emptyBody="We're stocking this department. Try another one, or check back soon."
    />
  );
}

export default CategoryPage;
