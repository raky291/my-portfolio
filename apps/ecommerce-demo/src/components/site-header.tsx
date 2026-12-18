"use client";

import { useEffect, useId, useState, type ReactNode } from "react";
import { BrandMark } from "@/components/brand-mark";
import { useShopUi } from "@/components/shop-provider";
import { navigation, shop } from "@/content/shop";
import { useCartCount } from "@/lib/use-cart";

export function SiteHeader({ banner }: { banner: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const panelId = useId();
  const { openCart } = useShopUi();
  const count = useCartCount();

  useEffect(() => {
    if (!menuOpen) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="sticky top-0 z-50">
      {banner}
      <header className="on-espresso border-b border-cream/10 bg-espresso text-cream">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
          <a href="#content" className="flex min-w-0 items-center gap-2.5 sm:gap-3" onClick={closeMenu}>
            <BrandMark className="h-10 w-10 shrink-0" />
            <span className="min-w-0">
              <span className="block text-[0.62rem] font-semibold tracking-[0.18em] text-amber uppercase sm:tracking-[0.22em]">
                {shop.eyebrow}
              </span>
              <span className="block truncate font-serif text-lg leading-none text-cream italic sm:text-xl">
                {shop.shortName}
              </span>
            </span>
          </a>

          <nav aria-label="Secciones" className="hidden items-center gap-6 lg:flex">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-semibold text-cream/80 hover:text-amber"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <button
              id="cart-trigger"
              type="button"
              onClick={() => {
                closeMenu();
                openCart();
              }}
              aria-label={`Abrir carrito, ${count} ${count === 1 ? "producto" : "productos"}`}
              className="relative inline-flex min-h-11 items-center gap-2 bg-cream px-2.5 text-sm font-semibold text-espresso hover:bg-amber sm:px-3"
            >
              <CartGlyph />
              <span className="hidden sm:inline">Carrito</span>
              <span className="grid h-6 min-w-6 place-items-center bg-terracotta px-1 text-xs font-semibold text-espresso">
                {count}
              </span>
            </button>
            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center border border-cream/30 lg:hidden"
              aria-expanded={menuOpen}
              aria-controls={panelId}
              aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
              onClick={() => setMenuOpen((current) => !current)}
            >
              <span aria-hidden="true" className="relative block h-3.5 w-4">
                <span
                  className={`absolute left-0 h-0.5 w-full bg-cream ${menuOpen ? "top-1.5 rotate-45" : "top-0"}`}
                />
                <span
                  className={`absolute top-1.5 left-0 h-0.5 w-full bg-cream ${menuOpen ? "opacity-0" : ""}`}
                />
                <span
                  className={`absolute left-0 h-0.5 w-full bg-cream ${menuOpen ? "top-1.5 -rotate-45" : "top-3"}`}
                />
              </span>
            </button>
          </div>
        </div>

        {menuOpen ? (
          <nav id={panelId} aria-label="Secciones" className="border-t border-cream/10 bg-cream text-ink lg:hidden">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                className="block border-b border-line px-5 py-4 font-serif text-3xl"
              >
                {item.label}
              </a>
            ))}
          </nav>
        ) : null}
      </header>
    </div>
  );
}

function CartGlyph() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
      <path
        d="M5 6h15l-1.6 8.2a2 2 0 0 1-2 1.6H9.2a2 2 0 0 1-2-1.5L5 6Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <path d="M5 6 4 3H2" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <circle cx="9" cy="19.5" r="1.3" fill="currentColor" />
      <circle cx="16.5" cy="19.5" r="1.3" fill="currentColor" />
    </svg>
  );
}
