"use client";

import { useState } from "react";
import { DialogFrame } from "@/components/dialog-frame";
import { ProductArt } from "@/components/product-art";
import { QuantityStepper } from "@/components/quantity-stepper";
import { RoastButton } from "@/components/roast-button";
import { useShopUi } from "@/components/shop-provider";
import {
  bagSizes,
  cardEyebrow,
  grindOptions,
  priceForSize,
  productBySlug,
  unitPrice,
  variantLabel,
  type BagSizeId,
  type GrindId,
} from "@/content/shop";
import { addToCart } from "@/lib/cart-store";
import { cx } from "@/lib/class-names";
import { formatMxn } from "@/lib/format";

export function ProductDialog() {
  const { overlay, closeOverlay, openCart, announce } = useShopUi();
  const slug = overlay.kind === "product" ? overlay.slug : null;
  const product = slug ? productBySlug(slug) : undefined;

  if (!product) {
    return null;
  }

  return (
    <DialogFrame titleId="product-title" onClose={closeOverlay} closeLabel="Cerrar detalle" align="center">
      <ProductForm
        key={product.slug}
        slug={product.slug}
        onClose={closeOverlay}
        onAdded={(message) => {
          announce(message);
          openCart();
        }}
      />
    </DialogFrame>
  );
}

function ProductForm({
  slug,
  onClose,
  onAdded,
}: {
  slug: string;
  onClose: () => void;
  onAdded: (message: string) => void;
}) {
  const product = productBySlug(slug);
  const [grind, setGrind] = useState<GrindId>("whole");
  const [size, setSize] = useState<BagSizeId>("250");
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return null;
  }

  const chosenGrind = product.grindOptions ? grind : null;
  const chosenSize = product.sizeOptions ? size : null;
  const price = unitPrice(product, chosenSize);
  const total = price * quantity;

  function add() {
    const saved = addToCart({
      slug: product!.slug,
      grind: chosenGrind,
      size: chosenSize,
      quantity,
    });
    if (!saved) {
      onAdded("No pudimos agregar el producto. Intenta de nuevo.");
      return;
    }

    const variant = variantLabel(chosenGrind, chosenSize);
    onAdded(
      variant
        ? `${quantity} × ${product!.name}, ${variant}, en el carrito.`
        : `${quantity} × ${product!.name} en el carrito.`,
    );
  }

  return (
    <div className="grid lg:grid-cols-[0.86fr_1.14fr]">
      <div className="border-b border-line bg-cream-deep lg:border-r lg:border-b-0">
        <div className="mx-auto max-h-72 max-w-xs lg:max-h-none lg:max-w-none">
          <ProductArt art={product.art} />
        </div>
      </div>
      <div className="p-5 sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[0.68rem] font-semibold tracking-[0.16em] text-cocoa uppercase">
              {cardEyebrow(product)}
            </p>
            <h2 id="product-title" tabIndex={-1} data-dialog-heading className="mt-2 text-3xl outline-none">
              {product.name}
            </h2>
          </div>
          <button type="button" onClick={onClose} className="min-h-11 px-2 text-sm font-semibold text-cocoa">
            Cerrar
          </button>
        </div>

        <p className="mt-3 text-sm text-husk italic">{product.notes.join(" · ")}</p>
        <p className="mt-4 text-sm leading-relaxed">{product.description}</p>

        {product.includes.length > 0 ? (
          <div className="mt-4">
            <p className="text-sm font-semibold">Incluye</p>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-husk">
              {product.includes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ) : null}

        {product.grindOptions ? (
          <fieldset className="mt-6">
            <legend className="text-sm font-semibold">Molienda</legend>
            <div className="mt-2 grid gap-2">
              {grindOptions.map((option) => (
                <OptionButton
                  key={option.id}
                  name="grind"
                  checked={grind === option.id}
                  onChange={() => setGrind(option.id)}
                  label={option.label}
                />
              ))}
            </div>
            <p className="mt-2 text-xs text-husk">La molienda no cambia el precio.</p>
          </fieldset>
        ) : null}

        {product.sizeOptions ? (
          <fieldset className="mt-6">
            <legend className="text-sm font-semibold">Tamaño de la bolsa</legend>
            <div className="mt-2 grid gap-2">
              {bagSizes.map((option) => (
                <OptionButton
                  key={option.id}
                  name="size"
                  checked={size === option.id}
                  onChange={() => setSize(option.id)}
                  label={option.label}
                  detail={formatMxn(priceForSize(product.price, option.id))}
                />
              ))}
            </div>
          </fieldset>
        ) : null}

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <QuantityStepper quantity={quantity} onChange={setQuantity} label={product.name} />
          <p className="font-serif text-3xl">{formatMxn(total)}</p>
        </div>

        <RoastButton className="mt-6 w-full" onClick={add}>
          Agregar al carrito
        </RoastButton>
      </div>
    </div>
  );
}

function OptionButton({
  name,
  checked,
  onChange,
  label,
  detail,
}: {
  name: string;
  checked: boolean;
  onChange: () => void;
  label: string;
  detail?: string;
}) {
  return (
    <label
      className={cx(
        "flex min-h-11 cursor-pointer items-center justify-between gap-3 border px-3 py-2 text-sm",
        checked ? "border-espresso bg-espresso text-cream" : "border-line bg-parchment text-ink",
      )}
    >
      <span className="flex items-center gap-2">
        <input type="radio" name={name} checked={checked} onChange={onChange} className="accent-terracotta" />
        {label}
      </span>
      {detail ? <span className="font-semibold">{detail}</span> : null}
    </label>
  );
}
