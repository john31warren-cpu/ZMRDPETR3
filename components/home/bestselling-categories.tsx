import { BESTSELLING_CATEGORIES } from "components/home/bestselling-categories-config";
import { BestsellingCategoriesScroll } from "components/home/bestselling-categories-scroll";

export function BestsellingCategories() {
  return (
    <section
      className="w-full bg-white px-4 py-10 md:px-6 md:py-12"
      aria-labelledby="bestselling-categories-heading"
    >
      <h2
        id="bestselling-categories-heading"
        className="mb-5 text-xl font-semibold text-neutral-900 md:mb-6 md:text-2xl"
      >
        Bestselling Categories
      </h2>

      <BestsellingCategoriesScroll categories={BESTSELLING_CATEGORIES} />
    </section>
  );
}
