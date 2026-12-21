import { createContext, useContext } from "react";
import type { Product } from "./products";

export type CartLine = {
  product: Product;
  qty: number;
};

export type CartApi = {
  lines: CartLine[];
  totalItems: number;
  subtotal: number;
  add: (productId: string, qty?: number) => void;
  setQty: (productId: string, qty: number) => void;
  remove: (productId: string) => void;
  clear: () => void;
  qtyOf: (productId: string) => number;
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
};

export const CartContext = createContext<CartApi | null>(null);

export function useCart(): CartApi {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used inside <CartProvider>");
  }
  return ctx;
}
