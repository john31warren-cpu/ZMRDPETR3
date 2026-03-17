import { Carousel } from "components/carousel";
import { ThreeItemGrid } from "components/grid/three-items";
import { AreasWeCover } from "components/home/areas-we-cover";
import { AllProductsPreview } from "components/home/all-products-preview";
import { BESTSELLING_WORKWEAR } from "components/home/bestselling-workwear-config";
import { CategoryCards } from "components/home/category-cards";
import { FeatureBar } from "components/home/feature-bar";
import { ForBusinesses } from "components/home/for-businesses";
import { Hero } from "components/home/hero";
import { UNIVERSAL_HERO_SLIDES } from "components/home/hero-config";
import { DeliveryOptions } from "components/home/delivery-options";
import { HowItWorks } from "components/home/how-it-works";
import { ProductTabsSection } from "components/home/product-tabs-section";
import { ReasonsToShop } from "components/home/reasons-to-shop";
import { ShopBySector } from "components/home/shop-by-sector";
import { WhatWeSupply } from "components/home/what-we-supply";
import { WhoWeAre } from "components/home/who-we-are";
import { buildAllProductsAndHrefMap } from "lib/all-products";
import Footer from "components/layout/footer";
import type { StaticCatalogProduct } from "content/products/types";
import { getProductBySlug } from "content/products/get-product-by-slug";

export const metadata = {
  title:
    "Workwear & Prints Camberley | Branded Workwear, Printing & Embroidery",
  description:
    "Branded workwear in Camberley. T-shirts, hoodies, jackets, hi-vis and more. Logo printing and embroidery for local businesses. Fast quotes.",
  openGraph: {
    type: "website",
  },
};

export default async function HomePage() {
  const { products: allProducts, productHrefMap: allProductHrefMap } =
    buildAllProductsAndHrefMap();

  const workwearProducts = BESTSELLING_WORKWEAR.map(({ slug }) =>
    getProductBySlug(slug),
  ).filter((p): p is StaticCatalogProduct => p != null);

  const basePathMap = new Map<string, string>(
    BESTSELLING_WORKWEAR.map((c) => [c.slug, c.productBasePath]),
  );
  const getProductHref = (product: { slug: string }) => {
    const base = basePathMap.get(product.slug);
    return base ? `${base}/${product.slug}` : "#";
  };

  return (
    <>
      <Hero slides={UNIVERSAL_HERO_SLIDES} />
      <ShopBySector />
      <AllProductsPreview
        products={allProducts}
        productHrefMap={allProductHrefMap}
      />
      <WhoWeAre />
      <ProductTabsSection
        products={workwearProducts}
        getProductHref={getProductHref}
      />
      <CategoryCards />
      <HowItWorks />
      <DeliveryOptions />
      <ReasonsToShop />
      <ForBusinesses />
      <WhatWeSupply />
      <ThreeItemGrid />
      <Carousel />
      <AreasWeCover />
      <FeatureBar />
      <Footer />
    </>
  );
}
