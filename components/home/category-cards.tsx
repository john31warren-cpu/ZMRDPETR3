import { CategoryCardsScroll } from "components/home/category-cards-scroll";
import { SHOP_BY_CATEGORY } from "components/home/shop-by-category-config";

export function CategoryCards() {
  return (
    <section
      className="w-full overflow-hidden bg-white px-4 py-20 md:px-6 md:py-28"
      aria-labelledby="category-cards-heading"
    >
      <div className="mx-auto max-w-7xl">
        <h2
          id="category-cards-heading"
          className="mb-14 text-center text-2xl font-bold uppercase tracking-wide text-neutral-900 md:mb-16 md:text-4xl"
        >
          Shop by <span className="text-amber-500">category</span>
        </h2>
      </div>

      <div className="-mx-4 md:-mx-6">
        <CategoryCardsScroll categories={SHOP_BY_CATEGORY} />
      </div>
    </section>
  );
}
