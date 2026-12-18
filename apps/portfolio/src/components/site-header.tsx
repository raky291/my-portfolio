"use client";

import { useEffect, useId, useRef, useState } from "react";
import { navigation, siteConfig } from "@/config/site";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!open) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);
    firstLinkRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-line bg-paper/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-5 sm:px-8">
          <a href="#content" className="flex min-w-0 items-center gap-3" onClick={close}>
            <span
              aria-hidden="true"
              className="grid h-9 w-9 shrink-0 place-items-center bg-ink font-serif text-sm text-paper"
            >
              AL
            </span>
            <span className="truncate font-serif text-base leading-none sm:text-lg">
              {siteConfig.owner.shortName}
            </span>
          </a>

          <nav aria-label="Secciones" className="hidden items-center gap-7 md:flex">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-semibold text-ink-soft hover:text-ink"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <a
            href="#contact"
            className="hidden min-h-11 items-center bg-clay px-4 text-sm font-semibold text-white hover:bg-clay-deep md:inline-flex"
          >
            Hablemos
          </a>

          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center border border-line md:hidden"
            aria-expanded={open}
            aria-controls={panelId}
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            onClick={() => setOpen((current) => !current)}
          >
            <span aria-hidden="true" className="relative block h-3.5 w-4">
              <span
                className={`absolute left-0 h-px w-full bg-ink ${open ? "top-1.5 rotate-45" : "top-0"}`}
              />
              <span className={`absolute top-1.5 left-0 h-px w-full bg-ink ${open ? "opacity-0" : ""}`} />
              <span
                className={`absolute left-0 h-px w-full bg-ink ${open ? "top-1.5 -rotate-45" : "top-3"}`}
              />
            </span>
          </button>
        </div>
      </header>

      {open ? (
        <nav
          id={panelId}
          aria-label="Secciones"
          className="fixed inset-x-0 bottom-0 top-16 z-40 flex flex-col overflow-y-auto bg-paper px-5 py-6 md:hidden"
        >
          <ul className="flex flex-col">
            {navigation.map((item, index) => (
              <li key={item.href} className="border-b border-line">
                <a
                  ref={index === 0 ? firstLinkRef : undefined}
                  href={item.href}
                  className="block py-4 font-serif text-3xl"
                  onClick={close}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            className="mt-8 inline-flex min-h-12 items-center justify-center bg-clay px-5 text-base font-semibold text-white"
            onClick={close}
          >
            Hablemos
          </a>
        </nav>
      ) : null}
    </>
  );
}
