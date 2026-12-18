"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { cx } from "@/lib/class-names";

const focusableSelector = [
  "a[href]",
  "button:not([disabled])",
  "input:not([disabled])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  "[tabindex]:not([tabindex='-1'])",
].join(",");

export function DialogFrame({
  titleId,
  onClose,
  closeLabel,
  align,
  children,
}: {
  titleId: string;
  onClose: () => void;
  closeLabel: string;
  align: "right" | "center";
  children: ReactNode;
}) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const panel = panelRef.current;
    const previouslyFocused = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusable = () =>
      Array.from(panel?.querySelectorAll<HTMLElement>(focusableSelector) ?? []).filter(
        (element) => !element.hasAttribute("disabled") && element.tabIndex >= 0,
      );

    const heading = panel?.querySelector<HTMLElement>("[data-dialog-heading]");
    (heading ?? focusable()[0] ?? panel)?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== "Tab" || !panel) {
        return;
      }

      const items = focusable();
      if (items.length === 0) {
        event.preventDefault();
        panel.focus();
        return;
      }

      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;

      if (!panel.contains(active)) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
        return;
      }

      if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      if (previouslyFocused instanceof HTMLElement && document.contains(previouslyFocused)) {
        previouslyFocused.focus();
      }
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[70]">
      <button
        type="button"
        aria-label={closeLabel}
        className="absolute inset-0 bg-espresso/70"
        onClick={onClose}
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className={cx(
          "absolute bg-parchment text-ink shadow-[0_24px_80px_-36px_rgba(28,16,11,0.85)] outline-none",
          align === "right"
            ? "shop-drawer inset-y-0 right-0 flex h-full w-full max-w-md flex-col"
            : "shop-sheet inset-x-0 bottom-0 max-h-[100dvh] overflow-y-auto sm:inset-x-auto sm:top-1/2 sm:bottom-auto sm:left-1/2 sm:max-h-[92vh] sm:w-[min(40rem,calc(100%-2rem))] sm:-translate-x-1/2 sm:-translate-y-1/2",
        )}
      >
        {children}
      </div>
    </div>
  );
}
