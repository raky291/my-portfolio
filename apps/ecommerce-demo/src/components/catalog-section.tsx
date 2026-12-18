"use client";

import { useEffect, useState } from "react";
import { ProductArt } from "@/components/product-art";
import { RoastButton } from "@/components/roast-button";
import { useShopUi } from "@/components/shop-provider";
import {
  cardEyebrow,
  categories,
  defaultGrind,
  defaultSize,
  displayPrice,
  FREE_SHIPPING_AT,
  roasts,
  sortOptions,
  variantLabel,
  type CategoryId,
  type Product,
  type RoastId,
  type SortId,
} from "@/content/shop";
import { filterProducts } from "@/lib/catalog";
import { quickAddProduct } from "@/lib/cart-store";
import { cx } from "@/lib/class-names";
import { formatMxn } from "@/lib/format";

export function CatalogSection() {
  const { openProduct, announce } = useShopUi();
  const [category, setCategory] = useState<CategoryId>("all");
  const [roast, setRoast] = useState<RoastId | null>(null);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortId>("featured");
  const [addedSlug, setAddedSlug] = useState<string | null>(null);

  useEffect(() => {
    if (!addedSlug) {
      return;
    }

    const timeoutId = window.setTimeout(() => setAddedSlug(null), 1600);
    return () => window.clearTimeout(timeoutId);
  }, [addedSlug]);

  const visible = filterProducts({ category, roast, query, sort });
  const filtersActive = category !== "all" || roast !== null || query.trim().length > 0;

  function clearFilters() {
    setCategory("all");
    setRoast(null);
    setQuery("");
    setSort("featured");
  }

  function addProduct(product: Product) {
    const grind = defaultGrind(product);
    const size = defaultSize(product);
    const saved = quickAddProduct(product);
    if (!saved) {
      announce("No pudimos agregar el producto. Intenta de nuevo.");
      return;
    }

    setAddedSlug(product.slug);
    const variant = variantLabel(grind, size);
    announce(variant ? `${product.name}, ${variant}, agregado al carrito.` : `${product.name} agregado al carrito.`);
  }

  return (
    <section id="catalogo" aria-labelledby="catalogo-title" className="bg-cream">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-[0.22em] text-cocoa uppercase">Tienda</p>
            <h2 id="catalogo-title" className="mt-2 text-4xl sm:text-5xl">
              Nuestro catálogo
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-husk">
            Café en grano, métodos para prepararlo y paquetes para regalar. Los precios están en pesos
            mexicanos.
          </p>
        </div>

        <ul className="mt-8 grid gap-4 border-y border-line py-5 sm:grid-cols-3">
          <li>
            <p className="font-serif text-2xl">Envío gratis</p>
            <p className="mt-1 text-sm text-husk">A partir de {formatMxn(FREE_SHIPPING_AT)}.</p>
          </li>
          <li>
            <p className="font-serif text-2xl">Mismo día</p>
            <p className="mt-1 text-sm text-husk">En CDMX, si confirmas antes de las 14:00.</p>
          </li>
          <li>
            <p className="font-serif text-2xl">Recoger en tienda</p>
            <p className="mt-1 text-sm text-husk">Sin costo, en Roma Norte.</p>
          </li>
        </ul>

        <div className="mt-8 flex flex-col gap-5">
          <div role="tablist" aria-label="Categorías" className="flex gap-5 overflow-x-auto">
            {categories.map((item) => {
              const selected = category === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setCategory(item.id)}
                  className={cx(
                    "shrink-0 border-b-2 pb-2 text-sm font-semibold",
                    selected ? "border-terracotta text-ink" : "border-transparent text-husk",
                  )}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="grid gap-4 lg:grid-cols-[minmax(0,1.4fr)_auto_auto] lg:items-end">
            <div>
              <label htmlFor="catalog-search" className="text-sm font-semibold">
                Buscar
              </label>
              <input
                id="catalog-search"
                type="text"
                role="searchbox"
                inputMode="search"
                enterKeyHint="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Un origen, una nota o un método"
                className="mt-1 w-full border border-line bg-parchment px-3 py-3 text-base"
              />
            </div>

            <fieldset>
              <legend className="text-sm font-semibold">Tueste</legend>
              <div className="mt-1 flex flex-wrap gap-2">
                <RoastToggle pressed={roast === null} onClick={() => setRoast(null)}>
                  Todos
                </RoastToggle>
                {roasts.map((item) => (
                  <RoastToggle
                    key={item.id}
                    pressed={roast === item.id}
                    onClick={() => setRoast(item.id)}
                  >
                    {item.label}
                  </RoastToggle>
                ))}
              </div>
            </fieldset>

            <div>
              <label htmlFor="catalog-sort" className="text-sm font-semibold">
                Ordenar
              </label>
              <select
                id="catalog-sort"
                value={sort}
                onChange={(event) => setSort(event.target.value as SortId)}
                className="mt-1 w-full border border-line bg-parchment px-3 py-3 text-base lg:min-w-56"
              >
                {sortOptions.map((option) => (
                  <option key={option.id} value={option.id}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <p className="text-sm text-husk" aria-live="polite">
            {visible.length === 1 ? "1 producto" : `${visible.length} productos`}
            {roast ? ". El tueste filtra solo el café en grano." : ""}
          </p>
        </div>

        {visible.length === 0 ? (
          <div className="mt-8 border border-line bg-parchment px-5 py-10 text-center">
            <p className="font-serif text-2xl">No hay productos con esos filtros.</p>
            <p className="mx-auto mt-2 max-w-md text-sm text-husk">
              Prueba con otro tueste, otra palabra o limpia la búsqueda.
            </p>
            {filtersActive ? (
              <RoastButton className="mt-6" tone="secondary" onClick={clearFilters}>
                Limpiar filtros
              </RoastButton>
            ) : null}
          </div>
        ) : (
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {visible.map((product) => {
              const grind = defaultGrind(product);
              const size = defaultSize(product);
              const variant = variantLabel(grind, size);
              const added = addedSlug === product.slug;
              return (
                <li key={product.slug} className="flex">
                  <article className="flex w-full flex-col border border-line bg-parchment">
                    <button
                      type="button"
                      onClick={() => openProduct(product.slug)}
                      className="flex flex-1 flex-col text-left"
                    >
                      <div className="aspect-[4/5] overflow-hidden border-b border-line">
                        <ProductArt art={product.art} />
                      </div>
                      <div className="flex flex-1 flex-col p-4">
                        <p className="text-[0.68rem] font-semibold tracking-[0.16em] text-cocoa uppercase">
                          {cardEyebrow(product)}
                        </p>
                        <h3 className="mt-2 text-2xl">{product.name}</h3>
                        <p className="mt-2 text-sm text-husk italic">{product.notes.join(" · ")}</p>
                        <p className="mt-auto pt-4 font-semibold">{displayPrice(product)}</p>
                      </div>
                    </button>
                    <div className="px-4 pb-4">
                      <RoastButton
                        className="w-full"
                        aria-label={
                          variant ? `Agregar ${product.name}, ${variant}` : `Agregar ${product.name}`
                        }
                        onClick={() => addProduct(product)}
                      >
                        {added ? "Agregado" : "Agregar"}
                      </RoastButton>
                    </div>
                  </article>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}

function RoastToggle({
  pressed,
  onClick,
  children,
}: {
  pressed: boolean;
  onClick: () => void;
  children: string;
}) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className={cx(
        "min-h-11 border px-3 text-sm font-semibold",
        pressed ? "border-espresso bg-espresso text-cream" : "border-line bg-parchment text-ink",
      )}
    >
      {children}
    </button>
  );
}
