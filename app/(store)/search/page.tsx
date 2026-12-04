import { Suspense } from "react";
import { searchProductsByName } from "@/lib/cms-client";
import CatalogLayout from "@/components/search/CatalogLayout";
import FilterSidebar from "@/components/search/FilterSidebar";
import SortSelect from "@/components/search/SortSelect";
import { Product } from "@/lib/cms-types";

// Client wrappers are needed for hooks in SortSelect / FilterSidebar,
// but this page itself is a server component for SSR performance.

import { getAllCategories } from "@/lib/cms-client";

interface SearchPageProps {
  searchParams: Promise<{
    query?: string;
    sort?: string;
    brands?: string;
    category?: string;
    tag?: string;
    minPrice?: string;

    maxPrice?: string;
    rating?: string;
  }>;
}


function sortProducts(products: Product[], sort: string): Product[] {
  switch (sort) {
    case "price_asc":
      return [...products].sort((a, b) => (a.price ?? 0) - (b.price ?? 0));
    case "price_desc":
      return [...products].sort((a, b) => (b.price ?? 0) - (a.price ?? 0));
    case "rating":
      return [...products].sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0));
    case "newest":
      // No created-at in query, keep original order as fallback
      return products;
    default:
      // featured — keep original relevance order
      return products;
  }
}

export async function generateMetadata({ searchParams }: SearchPageProps) {
  const { query = "" } = await searchParams;
  return { title: query ? `Search: ${query}` : "Search", robots: { index: false } };
}

async function SearchPage({ searchParams }: SearchPageProps) {
  const {
    query = "",
    sort = "featured",
    brands: brandsParam = "",
    category: categorySlug = "",
    tag = "",
    minPrice = "",
    maxPrice = "",
    rating = "",
  } = await searchParams;

  const allCategories = await getAllCategories();
  const activeBrands = brandsParam ? brandsParam.split(",").filter(Boolean) : [];

  // Fetch results
  let products: Product[] = await searchProductsByName(query, categorySlug, tag) as Product[];


  if (activeBrands.length > 0) {
    products = products.filter((p) =>
      activeBrands.includes((p as any).brand?.name ?? "")
    );
  }

  if (minPrice) {
    products = products.filter((p) => (p.price ?? 0) >= Number(minPrice));
  }
  if (maxPrice) {
    products = products.filter((p) => (p.price ?? 0) <= Number(maxPrice));
  }
  if (rating) {
    products = products.filter((p) => (p.rating ?? 0) >= Number(rating));
  }

  // Sort
  products = sortProducts(products, sort);

  // Extract unique brands from unfiltered results (for sidebar)
  const allProducts: Product[] = await searchProductsByName(query) as Product[];
  const brandSet = new Map<string, string>();
  allProducts.forEach((p) => {
    const b = (p as any).brand;
    if (b?.name) brandSet.set(b.name, b.slug?.current ?? b.name);
  });
  const brands = Array.from(brandSet.entries()).map(([name, slug]) => ({
    name,
    slug,
  }));

  const totalCount = products.length;

  const activeFilterCount = activeBrands.length + (minPrice || maxPrice ? 1 : 0) + (rating ? 1 : 0);

  return (
    <CatalogLayout
      eyebrow={query ? "Search results" : "Search"}
      title={query ? <>&ldquo;{query}&rdquo;</> : "Search the shop"}
      description={
        query
          ? `${totalCount} match${totalCount === 1 ? "" : "es"}${categorySlug && categorySlug !== "all" ? " in this department" : ""}.`
          : "Type at least two letters in the search bar to find products."
      }
      products={products}
      activeFilterCount={activeFilterCount}
      sidebar={
        <FilterSidebar
          brands={brands}
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          categories={allCategories as any}
          activeCategory={categorySlug}
          activeBrands={activeBrands}
          activeMinPrice={minPrice}
          activeMaxPrice={maxPrice}
          activeRating={rating}
          query={query}
        />
      }
      toolbarEnd={
        <Suspense fallback={null}>
          <SortSelect current={sort} />
        </Suspense>
      }
      emptyTitle={query ? `No results for “${query}”` : "What are you looking for?"}
      emptyBody={query ? "Check the spelling, try a more general word, or clear your filters." : "Search for groceries, electronics, beauty and more."}
    />
  );
}

export default SearchPage;