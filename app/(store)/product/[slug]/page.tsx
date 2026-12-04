import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { getProductBySlug, getProductsByCategory } from "@/lib/cms-client";
import { PortableText } from "@portabletext/react";
import ImageGallery from "@/components/product/ImageGallery";
import ReviewsSection from "@/components/product/ReviewsSection";
import { StarRating } from "@/components/ui/StarRating";
import ProductClientInteractive from "@/components/product/ProductClientInteractive";
import ProductRail from "@/components/product/ProductRail";
import { imageUrl } from "@/lib/imageUrl";

type RefLike = { name?: string; title?: string; slug?: { current?: string } } | null | undefined;

function plainDescription(product: { description?: unknown }): string {
  const blocks = Array.isArray(product.description) ? product.description : [];
  return blocks
    .map((b: { _type?: string; children?: { text?: string }[] }) =>
      b._type === "block" ? (b.children ?? []).map((c) => c.text ?? "").join("") : ""
    )
    .join(" ")
    .trim();
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return { title: "Product not found" };
  const description = plainDescription(product).slice(0, 160) || `Buy ${product.name} on TumiraThumela, delivered across South Africa and Zimbabwe.`;
  const image = product.images?.[0] ? imageUrl(product.images[0]).url() : undefined;
  return {
    title: product.name,
    description,
    alternates: { canonical: `/product/${slug}` },
    openGraph: { title: product.name, description, images: image ? [image] : undefined },
  };
}

async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) notFound();

  const brand = (product as unknown as { brand?: RefLike }).brand;
  const category = (product as unknown as { category?: RefLike }).category;
  const categoryName = category?.name ?? category?.title;
  const tags = (product as unknown as { tags?: string[] }).tags ?? [];

  const related = category?.slug?.current
    ? (await getProductsByCategory(category.slug.current)).filter((p) => p._id !== product._id)
    : [];

  const specs: { label: string; value: string }[] = [
    ...(brand?.name ? [{ label: "Brand", value: brand.name }] : []),
    ...(product.sku ? [{ label: "SKU / model", value: product.sku }] : []),
    ...(categoryName ? [{ label: "Category", value: categoryName }] : []),
    ...(tags.length ? [{ label: "Tags", value: tags.join(", ") }] : []),
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    sku: product.sku,
    image: (product.images ?? []).map((img) => imageUrl(img).url()),
    description: plainDescription(product) || undefined,
    brand: brand?.name ? { "@type": "Brand", name: brand.name } : undefined,
    aggregateRating:
      product.rating && product.reviewCount
        ? { "@type": "AggregateRating", ratingValue: product.rating, reviewCount: product.reviewCount }
        : undefined,
    offers: {
      "@type": "Offer",
      priceCurrency: "ZAR",
      price: product.price,
      availability:
        product.stockCount != null && product.stockCount <= 0
          ? "https://schema.org/OutOfStock"
          : "https://schema.org/InStock",
    },
  };

  return (
    <div className="pb-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <div className="container-page py-4 md:py-6">
        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="mb-4 md:mb-6">
          <ol className="flex flex-wrap items-center gap-1 text-xs text-ink-muted">
            <li>
              <Link href="/" className="hover:text-brand hover:underline">Home</Link>
            </li>
            {categoryName && (
              <>
                <li aria-hidden><ChevronRight className="h-3.5 w-3.5" /></li>
                <li>
                  <Link
                    href={category?.slug?.current ? `/categories/${category.slug.current}` : `/search?query=${encodeURIComponent(categoryName)}`}
                    className="hover:text-brand hover:underline"
                  >
                    {categoryName}
                  </Link>
                </li>
              </>
            )}
            <li aria-hidden><ChevronRight className="h-3.5 w-3.5" /></li>
            <li aria-current="page" className="max-w-[16rem] truncate text-ink">{product.name}</li>
          </ol>
        </nav>

        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-12">
          {/* Gallery */}
          <div className="lg:sticky lg:top-32 lg:self-start">
            <ImageGallery
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              images={(product.images ?? []) as any[]}
              productName={product.name ?? "Product"}
            />
          </div>

          {/* Details + buy box */}
          <div className="min-w-0">
            {brand?.name && (
              <Link
                href={`/search?query=${encodeURIComponent(brand.name)}`}
                className="text-xs font-bold uppercase tracking-[0.12em] text-brand hover:underline"
              >
                {brand.name}
              </Link>
            )}
            <h1 className="mt-1 font-display text-2xl font-bold leading-tight text-ink md:text-3xl">{product.name}</h1>

            {product.rating != null && product.rating > 0 && (
              <div className="mt-3 flex items-center gap-2">
                <StarRating rating={product.rating} count={product.reviewCount ?? undefined} size="sm" />
                <a href="#reviews-section" className="text-xs font-semibold text-brand hover:underline">
                  See reviews
                </a>
              </div>
            )}

            <div className="my-6 h-px bg-line" />

            <ProductClientInteractive product={product} />
          </div>
        </div>

        {/* About + specs */}
        <div className="mt-14 grid gap-10 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
          <section aria-labelledby="about-heading">
            <h2 id="about-heading" className="font-display text-2xl font-bold text-ink">About this item</h2>
            <div className="route-line mt-2 w-16 text-brand/40" aria-hidden />
            {Array.isArray(product.description) && product.description.length > 0 ? (
              <div className="prose prose-stone mt-5 max-w-none prose-headings:font-display prose-a:text-brand">
                <PortableText value={product.description} />
              </div>
            ) : (
              <p className="mt-5 text-ink-muted">The seller hasn&apos;t added a description yet.</p>
            )}
          </section>

          {specs.length > 0 && (
            <section aria-labelledby="specs-heading">
              <h2 id="specs-heading" className="font-display text-2xl font-bold text-ink">Specifications</h2>
              <div className="route-line mt-2 w-16 text-brand/40" aria-hidden />
              <dl className="mt-5 divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white text-sm">
                {specs.map((spec) => (
                  <div key={spec.label} className="grid grid-cols-[8rem_1fr] gap-4 px-4 py-3">
                    <dt className="font-medium text-ink-muted">{spec.label}</dt>
                    <dd className="text-ink">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )}
        </div>

        <div className="mt-14">
          <ReviewsSection rating={product.rating} reviewCount={product.reviewCount} />
        </div>
      </div>

      {related.length > 0 && (
        <div className="mt-6">
          <ProductRail
            title={categoryName ? `More in ${categoryName}` : "You might also like"}
            href={category?.slug?.current ? `/categories/${category.slug.current}` : undefined}
            products={related}
          />
        </div>
      )}
    </div>
  );
}

export default ProductPage;
