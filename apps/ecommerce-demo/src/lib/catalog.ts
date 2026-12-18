import {
  categoryLabel,
  products,
  type CategoryId,
  type Product,
  type RoastId,
  type SortId,
} from "@/content/shop";
import { normalizeSearch } from "@/lib/format";

export function filterProducts(input: {
  category: CategoryId;
  roast: RoastId | null;
  query: string;
  sort: SortId;
}): Product[] {
  const needle = normalizeSearch(input.query.trim());

  const matched = products.filter((product) => {
    if (input.category !== "all" && product.category !== input.category) {
      return false;
    }

    if (input.roast && product.roast !== input.roast) {
      return false;
    }

    if (!needle) {
      return true;
    }

    const haystack = normalizeSearch(
      [product.name, product.origin, product.summary, product.description, ...product.notes, categoryLabel(product.category)].join(
        " ",
      ),
    );

    return haystack.includes(needle);
  });

  return matched.slice().sort((a, b) => compareProducts(a, b, input.sort));
}

function compareProducts(a: Product, b: Product, sort: SortId): number {
  if (sort === "price-asc") {
    return a.price - b.price || a.catalogOrder - b.catalogOrder;
  }

  if (sort === "price-desc") {
    return b.price - a.price || a.catalogOrder - b.catalogOrder;
  }

  if (a.featured !== b.featured) {
    return a.featured ? -1 : 1;
  }

  return a.catalogOrder - b.catalogOrder;
}
