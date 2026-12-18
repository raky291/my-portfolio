"use client";

import { useState } from "react";
import { faqs } from "@/content/shop";

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id ?? null);

  return (
    <section id="preguntas" aria-labelledby="preguntas-title" className="bg-cream">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="text-xs font-semibold tracking-[0.22em] text-cocoa uppercase">Antes de pedir</p>
          <h2 id="preguntas-title" className="mt-2 text-4xl sm:text-5xl">
            Preguntas
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-husk">
            Tueste, molienda, envíos y una aclaración importante: esta caja no cobra.
          </p>
        </div>
        <div className="border-t border-line">
          {faqs.map((item) => {
            const open = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-button-${item.id}`;
            return (
              <div key={item.id} className="border-b border-line">
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={() => setOpenId(open ? null : item.id)}
                    className="flex w-full items-center justify-between gap-4 py-4 text-left font-serif text-xl"
                  >
                    <span>{item.question}</span>
                    <span aria-hidden="true" className="grid h-8 w-8 shrink-0 place-items-center bg-espresso text-lg text-cream">
                      {open ? "–" : "+"}
                    </span>
                  </button>
                </h3>
                <div id={panelId} role="region" aria-labelledby={buttonId} hidden={!open} className="pb-5 text-sm leading-relaxed text-husk">
                  {item.answer}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
