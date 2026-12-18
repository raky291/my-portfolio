"use client";

import { BookingForm } from "@/components/booking-form";
import { SectionHeading } from "@/components/section-heading";
import { useServiceRequest } from "@/components/service-request";

export function BookingSection() {
  const request = useServiceRequest();

  return (
    <section id="agendar" tabIndex={-1} aria-labelledby="agendar-title" className="px-4 py-16 sm:px-8 sm:py-24">
      <div className="mx-auto grid max-w-6xl items-start gap-8 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)]">
        <div className="min-w-0">
          <SectionHeading
            eyebrow="Agenda en línea"
            title="Agenda tu cita en línea"
            titleId="agendar-title"
            description="Elige el servicio, un horario y déjanos tu nombre y WhatsApp. Apartamos el lugar al momento para que veas los horarios que ya no están libres."
          />
        </div>
        <div className="min-w-0">
          <BookingForm
            key={request.version}
            initialServiceId={request.serviceId ?? ""}
            onServiceChange={request.rememberService}
            onFinished={request.clearService}
          />
        </div>
      </div>
    </section>
  );
}
