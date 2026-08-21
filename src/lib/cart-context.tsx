"use client";

import { createContext, useContext, useEffect, useMemo, useState, useCallback } from "react";
import type { CartItem } from "@/lib/types";

const STORAGE_KEY = "buycloudstore:cart";

interface CartContextValue {
  items: CartItem[];
  addItem: (item: Omit<CartItem, "qty">, qty?: number) => void;
  removeItem: (providerSlug: string, variantId: string) => void;
  updateQty: (providerSlug: string, variantId: string, qty: number) => void;
  clear: () => void;
  subtotal: number;
  count: number;
  isHydrated: boolean;
}

const CartContext = createContext<CartContextValue | null>(null);

function readStoredCart(): CartItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);

  // Hydrate from localStorage after mount only, so server and first client
  // render match (avoids a hydration mismatch) — the cart briefly renders
  // empty, then fills in. This effect exists specifically to read from an
  // external system (localStorage) on mount, which is the documented
  // legitimate use of setState-in-effect the lint rule itself carves out.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setItems(readStoredCart());
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (!isHydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Storage unavailable (private browsing, quota, etc.) — cart still
      // works for the session, it just won't persist across reloads.
    }
  }, [items, isHydrated]);

  const addItem = useCallback((item: Omit<CartItem, "qty">, qty = 1) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.providerSlug === item.providerSlug && i.variantId === item.variantId);
      if (existing) {
        return prev.map((i) =>
          i.providerSlug === item.providerSlug && i.variantId === item.variantId ? { ...i, qty: i.qty + qty } : i
        );
      }
      return [...prev, { ...item, qty }];
    });
  }, []);

  const removeItem = useCallback((providerSlug: string, variantId: string) => {
    setItems((prev) => prev.filter((i) => !(i.providerSlug === providerSlug && i.variantId === variantId)));
  }, []);

  const updateQty = useCallback((providerSlug: string, variantId: string, qty: number) => {
    setItems((prev) => {
      if (qty <= 0) return prev.filter((i) => !(i.providerSlug === providerSlug && i.variantId === variantId));
      return prev.map((i) => (i.providerSlug === providerSlug && i.variantId === variantId ? { ...i, qty } : i));
    });
  }, []);

  const clear = useCallback(() => setItems([]), []);

  const subtotal = useMemo(() => items.reduce((sum, i) => sum + i.price * i.qty, 0), [items]);
  const count = useMemo(() => items.reduce((sum, i) => sum + i.qty, 0), [items]);

  const value = useMemo(
    () => ({ items, addItem, removeItem, updateQty, clear, subtotal, count, isHydrated }),
    [items, addItem, removeItem, updateQty, clear, subtotal, count, isHydrated]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within a CartProvider");
  return ctx;
}
