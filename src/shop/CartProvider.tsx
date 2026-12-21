import { useCallback, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { findProduct } from "./catalog";
import { CartContext } from "./cartContext";
import type { CartApi, CartLine } from "./cartContext";

const STORAGE_KEY = "utashvi_cart_v1";

// Only the id and quantity are saved. Prices are always read fresh from
// products.ts, so a price change never gets stuck in an old cart.
type StoredCart = Record<string, number>;

function readStoredCart(): StoredCart {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return {};
    const clean: StoredCart = {};
    for (const [id, qty] of Object.entries(parsed as Record<string, unknown>)) {
      if (typeof qty === "number" && qty > 0 && Number.isFinite(qty)) {
        clean[id] = Math.min(Math.floor(qty), 999);
      }
    }
    return clean;
  } catch {
    return {};
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<StoredCart>(() => readStoredCart());
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // storage can be full or blocked - the cart still works for this visit
    }
  }, [cart]);

  const add = useCallback((productId: string, qty = 1) => {
    setCart((prev) => {
      const next = Math.min((prev[productId] ?? 0) + qty, 999);
      if (next <= 0) {
        const copy = { ...prev };
        delete copy[productId];
        return copy;
      }
      return { ...prev, [productId]: next };
    });
  }, []);

  const setQty = useCallback((productId: string, qty: number) => {
    setCart((prev) => {
      if (qty <= 0) {
        const copy = { ...prev };
        delete copy[productId];
        return copy;
      }
      return { ...prev, [productId]: Math.min(Math.floor(qty), 999) };
    });
  }, []);

  const remove = useCallback((productId: string) => {
    setCart((prev) => {
      const copy = { ...prev };
      delete copy[productId];
      return copy;
    });
  }, []);

  const clear = useCallback(() => setCart({}), []);

  const lines = useMemo<CartLine[]>(() => {
    return Object.entries(cart)
      .map(([id, qty]) => {
        const product = findProduct(id);
        // A product removed from the catalogue simply drops out of the cart.
        return product ? { product, qty } : null;
      })
      .filter((l): l is CartLine => l !== null);
  }, [cart]);

  const value = useMemo<CartApi>(() => {
    const totalItems = lines.reduce((sum, l) => sum + l.qty, 0);
    const subtotal = lines.reduce((sum, l) => sum + l.product.price * l.qty, 0);
    return {
      lines,
      totalItems,
      subtotal,
      add,
      setQty,
      remove,
      clear,
      qtyOf: (productId: string) => cart[productId] ?? 0,
      isOpen,
      openCart: () => setIsOpen(true),
      closeCart: () => setIsOpen(false),
    };
  }, [lines, cart, isOpen, add, setQty, remove, clear]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
