"use client";

import { useSyncExternalStore } from "react";
import {
  getCartServerSnapshot,
  getCartSnapshot,
  subscribeCart,
  type CartLine,
} from "@/lib/cart-store";

export function useCart(): CartLine[] {
  return useSyncExternalStore(subscribeCart, getCartSnapshot, getCartServerSnapshot);
}

export function useCartCount(): number {
  const lines = useCart();
  return lines.reduce((sum, line) => sum + line.quantity, 0);
}
