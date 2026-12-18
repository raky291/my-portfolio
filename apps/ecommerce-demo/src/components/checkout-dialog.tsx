"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { DialogFrame } from "@/components/dialog-frame";
import { RoastButton, RoastLink } from "@/components/roast-button";
import { TextField } from "@/components/text-field";
import { useShopUi } from "@/components/shop-provider";
import { shop } from "@/content/shop";
import { clearCart } from "@/lib/cart-store";
import {
  buildOrderSummary,
  checkoutFieldOrder,
  createCheckoutDraft,
  createOrderCode,
  formatAddress,
  fulfillmentLabel,
  fulfillmentWindow,
  hasCheckoutErrors,
  paymentLabel,
  paymentMethods,
  quoteCart,
  validateCheckout,
  type CheckoutDraft,
  type CheckoutField,
  type Fulfillment,
  type PlacedOrder,
} from "@/lib/checkout";
import { cx } from "@/lib/class-names";
import { formatMxn } from "@/lib/format";
import { whatsappHref } from "@/lib/links";
import { useCart } from "@/lib/use-cart";

export function CheckoutDialog() {
  const { overlay, closeOverlay, openCart } = useShopUi();
  const open = overlay.kind === "checkout" || overlay.kind === "confirmed";

  if (!open) {
    return null;
  }

  return (
    <DialogFrame
      titleId={overlay.kind === "confirmed" ? "order-title" : "checkout-title"}
      onClose={closeOverlay}
      closeLabel="Cerrar pedido"
      align="center"
    >
      {overlay.kind === "confirmed" ? (
        <OrderConfirmation order={overlay.order} onClose={closeOverlay} />
      ) : (
        <CheckoutForm onBack={openCart} />
      )}
    </DialogFrame>
  );
}

function CheckoutForm({ onBack }: { onBack: () => void }) {
  const { showConfirmation } = useShopUi();
  const lines = useCart();
  const formId = useId();
  const [draft, setDraft] = useState<CheckoutDraft>(() => createCheckoutDraft());
  const [errors, setErrors] = useState<Partial<Record<CheckoutField, string>>>({});
  const quote = quoteCart(lines, draft.fulfillment);

  function updateField<K extends CheckoutField>(field: K, value: CheckoutDraft[K]) {
    setDraft((current) => ({ ...current, [field]: value }));
    setErrors((current) => {
      if (!current[field]) {
        return current;
      }
      const next = { ...current };
      delete next[field];
      return next;
    });
  }

  function setFulfillment(fulfillment: Fulfillment) {
    setDraft((current) => ({ ...current, fulfillment }));
    if (fulfillment === "pickup") {
      setErrors((current) => {
        const next = { ...current };
        delete next.street;
        delete next.neighborhood;
        delete next.city;
        delete next.postalCode;
        return next;
      });
    }
  }

  function placeOrder(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validateCheckout(draft);
    setErrors(nextErrors);

    if (hasCheckoutErrors(nextErrors)) {
      const firstInvalid = checkoutFieldOrder.find((field) => nextErrors[field]);
      if (firstInvalid) {
        document.getElementById(`${formId}-${firstInvalid}`)?.focus();
      }
      return;
    }

    if (!draft.payment || quote.detailed.length === 0) {
      onBack();
      return;
    }

    const order: PlacedOrder = {
      code: createOrderCode(),
      fulfillment: draft.fulfillment,
      payment: draft.payment,
      customerName: draft.fullName.trim().replace(/\s+/g, " "),
      phone: draft.phone.trim(),
      email: draft.email.trim(),
      address: formatAddress(draft),
      lines: quote.detailed.map((item) => ({
        lineId: item.line.lineId,
        name: item.product.name,
        variant: item.variant,
        quantity: item.line.quantity,
        unitPrice: item.unitPrice,
        lineTotal: item.lineTotal,
      })),
      subtotal: quote.subtotal,
      shipping: quote.shipping,
      total: quote.total,
      windowLabel: fulfillmentWindow(draft.fulfillment),
    };

    clearCart();
    showConfirmation(order);
  }

  return (
    <form onSubmit={placeOrder} noValidate className="px-5 py-6 sm:px-8">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold tracking-[0.18em] text-cocoa uppercase">Caja de demostración</p>
          <h2 id="checkout-title" tabIndex={-1} data-dialog-heading className="mt-2 text-3xl outline-none">
            Finalizar pedido
          </h2>
        </div>
        <button type="button" onClick={onBack} className="min-h-11 shrink-0 text-sm font-semibold text-cocoa">
          Volver al carrito
        </button>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-husk">
        Ningún pago se procesa. No pedimos número de tarjeta ni hacemos cargos. El pedido solo vive en
        esta pantalla.
      </p>

      {hasCheckoutErrors(errors) ? (
        <p role="alert" className="mt-4 border border-brick bg-cream px-3 py-2 text-sm text-brick">
          Revisa los campos marcados para continuar.
        </p>
      ) : null}

      <fieldset className="mt-6">
        <legend className="text-sm font-semibold">Entrega</legend>
        <div className="mt-2 grid gap-2 sm:grid-cols-2">
          <DeliveryChoice
            checked={draft.fulfillment === "delivery"}
            onChange={() => setFulfillment("delivery")}
            title="Envío a domicilio"
            detail={quote.shipping === 0 ? "Envío gratis" : formatMxn(quote.shipping)}
          />
          <DeliveryChoice
            checked={draft.fulfillment === "pickup"}
            onChange={() => setFulfillment("pickup")}
            title="Recoger en tienda"
            detail="Sin costo"
          />
        </div>
      </fieldset>

      <div className="mt-6 grid gap-4">
        <TextField
          id={`${formId}-fullName`}
          label="Nombre completo"
          value={draft.fullName}
          autoComplete="name"
          error={errors.fullName}
          onChange={(value) => updateField("fullName", value)}
        />
        <TextField
          id={`${formId}-phone`}
          label="WhatsApp o teléfono"
          value={draft.phone}
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          error={errors.phone}
          onChange={(value) => updateField("phone", value)}
        />
        <TextField
          id={`${formId}-email`}
          label="Correo"
          value={draft.email}
          type="email"
          inputMode="email"
          autoComplete="email"
          error={errors.email}
          onChange={(value) => updateField("email", value)}
        />
      </div>

      {draft.fulfillment === "delivery" ? (
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <TextField
              id={`${formId}-street`}
              label="Calle y número"
              value={draft.street}
              autoComplete="street-address"
              error={errors.street}
              onChange={(value) => updateField("street", value)}
            />
          </div>
          <TextField
            id={`${formId}-neighborhood`}
            label="Colonia"
            value={draft.neighborhood}
            autoComplete="address-level3"
            error={errors.neighborhood}
            onChange={(value) => updateField("neighborhood", value)}
          />
          <TextField
            id={`${formId}-city`}
            label="Ciudad"
            value={draft.city}
            autoComplete="address-level2"
            error={errors.city}
            onChange={(value) => updateField("city", value)}
          />
          <TextField
            id={`${formId}-postalCode`}
            label="Código postal"
            value={draft.postalCode}
            inputMode="numeric"
            autoComplete="postal-code"
            maxLength={5}
            error={errors.postalCode}
            onChange={(value) => updateField("postalCode", value.replace(/\D/g, "").slice(0, 5))}
          />
        </div>
      ) : (
        <p className="mt-4 border border-line bg-cream px-3 py-3 text-sm leading-relaxed">
          Recoges en {shop.addressLines.join(", ")}. {shop.pickupNote}
        </p>
      )}

      <fieldset className="mt-6" aria-describedby={errors.payment ? `${formId}-payment-error` : undefined}>
        <legend className="text-sm font-semibold">Pago simulado</legend>
        <div className="mt-2 grid gap-2" id={`${formId}-payment`} tabIndex={-1}>
          {paymentMethods.map((method) => (
            <label
              key={method.id}
              className={cx(
                "block cursor-pointer border px-3 py-3",
                draft.payment === method.id ? "border-espresso bg-espresso text-cream" : "border-line bg-parchment",
              )}
            >
              <span className="flex items-center gap-2 text-sm font-semibold">
                <input
                  type="radio"
                  name={`${formId}-payment-method`}
                  value={method.id}
                  checked={draft.payment === method.id}
                  onChange={() => updateField("payment", method.id)}
                />
                {method.label}
              </span>
              <span className={cx("mt-1 block pl-6 text-sm", draft.payment === method.id ? "text-cream/80" : "text-husk")}>
                {method.detail}
              </span>
            </label>
          ))}
        </div>
        {errors.payment ? (
          <p id={`${formId}-payment-error`} className="mt-2 text-sm text-brick">
            {errors.payment}
          </p>
        ) : null}
      </fieldset>

      <dl className="mt-6 space-y-2 border-t border-line pt-4 text-sm">
        {quote.detailed.map((item) => (
          <div key={item.line.lineId} className="flex justify-between gap-3">
            <dt>
              {item.product.name}
              {item.variant ? ` · ${item.variant}` : ""} × {item.line.quantity}
            </dt>
            <dd className="shrink-0">{formatMxn(item.lineTotal)}</dd>
          </div>
        ))}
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

      <RoastButton type="submit" className="mt-6 w-full">
        Confirmar pedido de prueba
      </RoastButton>
    </form>
  );
}

function DeliveryChoice({
  checked,
  onChange,
  title,
  detail,
}: {
  checked: boolean;
  onChange: () => void;
  title: string;
  detail: string;
}) {
  return (
    <label
      className={cx(
        "block cursor-pointer border px-3 py-3",
        checked ? "border-espresso bg-espresso text-cream" : "border-line bg-parchment",
      )}
    >
      <span className="flex items-center gap-2 text-sm font-semibold">
        <input type="radio" name="fulfillment" checked={checked} onChange={onChange} />
        {title}
      </span>
      <span className={cx("mt-1 block pl-6 text-sm", checked ? "text-cream/80" : "text-husk")}>{detail}</span>
    </label>
  );
}

function OrderConfirmation({ order, onClose }: { order: PlacedOrder; onClose: () => void }) {
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  return (
    <div className="px-5 py-6 sm:px-8">
      <p className="text-xs font-semibold tracking-[0.18em] text-cocoa uppercase">Pedido de demostración</p>
      <h2 id="order-title" ref={headingRef} tabIndex={-1} data-dialog-heading className="mt-2 text-3xl outline-none">
        Gracias, {order.customerName}.
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-husk">
        Tu pedido quedó registrado en esta demo. No se hizo ningún cargo y nadie va a enviar el café.
      </p>
      <p className="mt-5 font-serif text-4xl tracking-wide">{order.code}</p>
      <p className="mt-1 text-sm text-husk">Código de pedido</p>

      <dl className="mt-6 space-y-3 text-sm">
        <div>
          <dt className="font-semibold">Entrega</dt>
          <dd className="text-husk">{fulfillmentLabel(order.fulfillment)}</dd>
          <dd className="text-husk">{order.address ?? shop.addressLines.join(", ")}</dd>
        </div>
        <div>
          <dt className="font-semibold">Ventana estimada</dt>
          <dd className="text-husk">{order.windowLabel}</dd>
        </div>
        <div>
          <dt className="font-semibold">Pago simulado</dt>
          <dd className="text-husk">{paymentLabel(order.payment)}</dd>
        </div>
      </dl>

      <ul className="mt-6 space-y-2 border-t border-line pt-4 text-sm">
        {order.lines.map((line) => (
          <li key={line.lineId} className="flex justify-between gap-3">
            <span>
              {line.name}
              {line.variant ? ` · ${line.variant}` : ""} × {line.quantity}
            </span>
            <span className="shrink-0">{formatMxn(line.lineTotal)}</span>
          </li>
        ))}
      </ul>
      <dl className="mt-3 space-y-1 text-sm">
        <div className="flex justify-between">
          <dt>Subtotal</dt>
          <dd>{formatMxn(order.subtotal)}</dd>
        </div>
        <div className="flex justify-between">
          <dt>Envío</dt>
          <dd>{order.shipping === 0 ? "Gratis" : formatMxn(order.shipping)}</dd>
        </div>
        <div className="flex justify-between font-serif text-2xl">
          <dt>Total</dt>
          <dd>{formatMxn(order.total)}</dd>
        </div>
      </dl>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <RoastLink
          href={whatsappHref(buildOrderSummary(order))}
          target="_blank"
          rel="noreferrer"
          className="w-full sm:w-auto"
        >
          Compartir resumen por WhatsApp
        </RoastLink>
        <RoastButton tone="secondary" className="w-full sm:w-auto" onClick={onClose}>
          Seguir viendo el catálogo
        </RoastButton>
      </div>
    </div>
  );
}
