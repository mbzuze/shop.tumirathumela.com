import {
  getHeroBanners,
  getHomepageSections,
  getAllCategories,
  getBrands,
  getDeals,
  getBestSellers,
  getAllProducts,
} from "@/lib/cms-client";

import HeroCarousel from "@/components/home/HeroCarousel";
import HomepageGrid from "@/components/home/HomepageGrid";
import ShopByBrand from "@/components/home/ShopByBrand";
import CategoryCircles from "@/components/home/CategoryCircles";
import PersonalisedRecommendations from "@/components/home/PersonalisedRecommendations";
import ProductRail from "@/components/product/ProductRail";
import { DeliverToCard, PromiseStrip, StoryTiles } from "@/components/home/CrossBorderPanel";

export default async function Home() {
  // Fetched in parallel: each helper already swallows CMS errors and returns [].
  const [banners, sections, categories, brands, deals, bestSellers, featured] = await Promise.all([
    getHeroBanners(),
    getHomepageSections(),
    getAllCategories(),
    getBrands(),
    getDeals({ pageSize: 10 }),
    getBestSellers(),
    getAllProducts({ featured: true, pageSize: 10 }),
  ]);

  return (
    <div className="flex flex-col gap-12 pb-4 pt-4 md:gap-16 md:pt-6">
      <div className="container-page grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,2.2fr)_minmax(0,1fr)]">
        <HeroCarousel banners={banners} />
        <div className="hidden lg:block">
          <DeliverToCard />
        </div>
      </div>

      <div className="-mt-6 md:-mt-8">
        <PromiseStrip />
      </div>

      <CategoryCircles categories={categories} />

      <ProductRail title="Today's deals" eyebrow="Price drops" href="/deals" products={deals} />

      <HomepageGrid sections={sections} />

      <ProductRail title="Best sellers" eyebrow="Loved on both sides" href="/best-sellers" products={bestSellers} />

      <StoryTiles />

      <ProductRail title="Featured for you" products={featured} />

      <ShopByBrand brands={brands} />

      <div className="container-page lg:hidden">
        <DeliverToCard />
      </div>

      <PersonalisedRecommendations />
    </div>
  );
}
