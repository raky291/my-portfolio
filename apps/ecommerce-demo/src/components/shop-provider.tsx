"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { CartDrawer } from "@/components/cart-drawer";
import { CheckoutDialog } from "@/components/checkout-dialog";
import { ProductDialog } from "@/components/product-dialog";
import type { PlacedOrder } from "@/lib/checkout";

type Overlay =
  | { kind: "closed" }
  | { kind: "cart" }
  | { kind: "product"; slug: string }
  | { kind: "checkout" }
  | { kind: "confirmed"; order: PlacedOrder };

type ShopUi = {
  overlay: Overlay;
  openCart: () => void;
  closeOverlay: () => void;
  openProduct: (slug: string) => void;
  openCheckout: () => void;
  showConfirmation: (order: PlacedOrder) => void;
  announce: (message: string) => void;
};

const ShopUiContext = createContext<ShopUi | null>(null);

export function ShopProvider({ children }: { children: ReactNode }) {
  const [overlay, setOverlay] = useState<Overlay>({ kind: "closed" });
  const [notice, setNotice] = useState("");

  const openCart = useCallback(() => setOverlay({ kind: "cart" }), []);
  const closeOverlay = useCallback(() => setOverlay({ kind: "closed" }), []);
  const openProduct = useCallback((slug: string) => setOverlay({ kind: "product", slug }), []);
  const openCheckout = useCallback(() => setOverlay({ kind: "checkout" }), []);
  const showConfirmation = useCallback((order: PlacedOrder) => setOverlay({ kind: "confirmed", order }), []);

  const announce = useCallback((message: string) => {
    setNotice("");
    window.setTimeout(() => setNotice(message), 40);
  }, []);

  const value = useMemo(
    () => ({
      overlay,
      openCart,
      closeOverlay,
      openProduct,
      openCheckout,
      showConfirmation,
      announce,
    }),
    [overlay, openCart, closeOverlay, openProduct, openCheckout, showConfirmation, announce],
  );

  return (
    <ShopUiContext.Provider value={value}>
      {children}
      <CartDrawer />
      <ProductDialog />
      <CheckoutDialog />
      <p className="sr-only" aria-live="polite">
        {notice}
      </p>
    </ShopUiContext.Provider>
  );
}

export function useShopUi(): ShopUi {
  const value = useContext(ShopUiContext);
  if (!value) {
    throw new Error("useShopUi must be used within ShopProvider");
  }
  return value;
}
