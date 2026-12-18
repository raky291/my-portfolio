"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { ClinicMark } from "@/components/clinic-mark";
import { clinic, navigation } from "@/content/clinic";

export function SiteHeader({ banner }: { banner: ReactNode }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const barRef = useRef<HTMLDivElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const element = barRef.current;
    if (!element) {
      return;
    }

    const apply = () => {
      document.documentElement.style.setProperty("--clinic-bar-height", `${element.offsetHeight}px`);
    };

    apply();
    const observer = new ResizeObserver(apply);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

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
    <div ref={barRef} className="sticky top-0 z-50">
      {banner}
      <header className="border-b border-line/80 bg-card/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-8">
          <a href="#content" className="flex min-w-0 items-center gap-2.5" onClick={close}>
            <ClinicMark className="h-10 w-10 shrink-0" />
            <span className="min-w-0">
              <span className="block text-[0.68rem] font-semibold tracking-[0.16em] text-teal uppercase">
                {clinic.eyebrow}
              </span>
              <span className="block truncate font-display text-base leading-tight text-ink sm:text-lg">
                {clinic.shortName}
              </span>
            </span>
          </a>

          <nav aria-label="Secciones" className="hidden items-center gap-6 lg:flex">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-semibold text-ink-soft hover:text-teal-deep"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <a
              href="#agendar"
              className="hidden min-h-11 items-center rounded-full bg-coral px-4 text-sm font-semibold text-white hover:bg-coral-deep sm:inline-flex"
            >
              Agendar cita
            </a>
            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-card lg:hidden"
              aria-expanded={open}
              aria-controls={panelId}
              aria-label={open ? "Cerrar menú" : "Abrir menú"}
              onClick={() => setOpen((current) => !current)}
            >
              <span aria-hidden="true" className="relative block h-3.5 w-4">
                <span
                  className={`absolute left-0 h-0.5 w-full rounded-full bg-ink ${open ? "top-1.5 rotate-45" : "top-0"}`}
                />
                <span
                  className={`absolute top-1.5 left-0 h-0.5 w-full rounded-full bg-ink ${open ? "opacity-0" : ""}`}
                />
                <span
                  className={`absolute left-0 h-0.5 w-full rounded-full bg-ink ${open ? "top-1.5 -rotate-45" : "top-3"}`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {open ? (
        <>
          <button
            type="button"
            aria-label="Cerrar menú"
            className="fixed inset-x-0 bottom-0 z-40 bg-ink/30 lg:hidden"
            style={{ top: "var(--clinic-bar-height, 6.25rem)" }}
            onClick={close}
          />
          <nav
            id={panelId}
            aria-label="Secciones"
            className="absolute inset-x-3 top-full z-50 mt-2 rounded-3xl border border-line bg-card p-3 shadow-xl lg:hidden"
          >
            <ul>
              {navigation.map((item, index) => (
                <li key={item.href}>
                  <a
                    ref={index === 0 ? firstLinkRef : undefined}
                    href={item.href}
                    className="block rounded-2xl px-4 py-3 text-base font-semibold text-ink hover:bg-foam"
                    onClick={close}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </>
      ) : null}
    </div>
  );
}
