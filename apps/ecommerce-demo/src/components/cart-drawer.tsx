"use client";

import { DialogFrame } from "@/components/dialog-frame";
import { QuantityStepper } from "@/components/quantity-stepper";
import { RoastButton } from "@/components/roast-button";
import { useShopUi } from "@/components/shop-provider";
import { FREE_SHIPPING_AT } from "@/content/shop";
import { removeLine, setLineQuantity } from "@/lib/cart-store";
import { quoteCart } from "@/lib/checkout";
import { formatMxn } from "@/lib/format";
import { useCart } from "@/lib/use-cart";

export function CartDrawer() {
  const { overlay, closeOverlay, openCheckout } = useShopUi();
  const lines = useCart();

  if (overlay.kind !== "cart") {
    return null;
  }

  const quote = quoteCart(lines, "delivery");
  const remaining = Math.max(0, FREE_SHIPPING_AT - quote.subtotal);
  const progress = Math.min(100, (quote.subtotal / FREE_SHIPPING_AT) * 100);

  return (
    <DialogFrame titleId="cart-title" onClose={closeOverlay} closeLabel="Cerrar carrito" align="right">
      <div className="flex items-center justify-between border-b border-line px-5 py-4">
        <h2 id="cart-title" tabIndex={-1} data-dialog-heading className="text-3xl outline-none">
          Tu carrito
        </h2>
        <button type="button" onClick={closeOverlay} className="min-h-11 px-2 text-sm font-semibold text-cocoa">
          Cerrar
        </button>
      </div>

      {quote.detailed.length === 0 ? (
        <div className="flex flex-1 flex-col justify-between px-5 py-8">
          <div>
            <p className="font-serif text-2xl">Todavía no hay café aquí.</p>
            <p className="mt-2 text-sm leading-relaxed text-husk">
              Elige un origen, un método o un paquete. El envío a domicilio es gratis a partir de{" "}
              {formatMxn(FREE_SHIPPING_AT)}.
            </p>
          </div>
          <RoastButton
            onClick={() => {
              closeOverlay();
              document.getElementById("catalogo")?.scrollIntoView();
            }}
          >
            Ver el catálogo
          </RoastButton>
        </div>
      ) : (
        <>
          <ul className="flex-1 space-y-5 overflow-y-auto px-5 py-5">
            {quote.detailed.map((item) => (
              <li key={item.line.lineId} className="border-b border-line pb-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-serif text-xl">{item.product.name}</p>
                    {item.variant ? <p className="mt-1 text-sm text-husk">{item.variant}</p> : null}
                    <p className="mt-1 text-sm">{formatMxn(item.unitPrice)}</p>
                  </div>
                  <p className="font-semibold">{formatMxn(item.lineTotal)}</p>
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-3">
                  <QuantityStepper
                    quantity={item.line.quantity}
                    label={item.product.name}
                    onChange={(quantity) => setLineQuantity(item.line.lineId, quantity)}
                  />
                  <button
                    type="button"
                    onClick={() => removeLine(item.line.lineId)}
                    className="min-h-11 text-sm font-semibold text-cocoa underline decoration-line underline-offset-4"
                  >
                    Quitar
                  </button>
                </div>
              </li>
            ))}
          </ul>

          <div className="border-t border-line px-5 py-4">
            <p className="text-sm font-semibold">
              {remaining === 0
                ? "Este pedido ya tiene envío gratis."
                : `Te faltan ${formatMxn(remaining)} para el envío gratis.`}
            </p>
            <div
              className="mt-2 h-2 bg-cream-deep"
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={FREE_SHIPPING_AT}
              aria-valuenow={Math.min(quote.subtotal, FREE_SHIPPING_AT)}
              aria-label="Progreso hacia envío gratis"
            >
              <div className="h-full bg-terracotta" style={{ width: `${progress}%` }} />
            </div>
            <p className="mt-3 text-xs leading-relaxed text-husk">
              Envío gratis a partir de {formatMxn(FREE_SHIPPING_AT)}. El total de abajo asume envío a
              domicilio. Recoger en tienda no tiene costo.
            </p>
            <dl className="mt-4 space-y-2 text-sm">
              <div className="flex justify-between">
                <dt>Subtotal</dt>
                <dd>{formatMxn(quote.subtotal)}</dd>
              </div>
              <div className="flex justify-between">
                <dt>Envío</dt>
                <dd>{quote.shipping === 0 ? "Gratis" : formatMxn(quote.shipping)}</dd>
              </div>
              <div className="flex justify-between font-serif text-2xl">
                <dt>Total</dt>
                <dd>{formatMxn(quote.total)}</dd>
              </div>
            </dl>
            <RoastButton className="mt-4 w-full" onClick={openCheckout}>
              Finalizar pedido
            </RoastButton>
          </div>
        </>
      )}
    </DialogFrame>
  );
}
