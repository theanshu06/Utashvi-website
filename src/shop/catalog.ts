/* Both stores joined together.
   The cart looks items up here, so a cart can hold stationery items and
   99 store items at the same time. */

import { products } from "./products";
import { products99 } from "./products99";
import type { Product } from "./products";

export const allProducts: Product[] = [...products, ...products99];

export const findProduct = (id: string): Product | undefined =>
  allProducts.find((p) => p.id === id);

// Safety net while developing: shout if two items share an id.
if (import.meta.env.DEV) {
  const seen = new Set<string>();
  for (const p of allProducts) {
    if (seen.has(p.id)) {
      console.warn(`Two products share the same id: ${p.id} (${p.name})`);
    }
    seen.add(p.id);
  }
}
