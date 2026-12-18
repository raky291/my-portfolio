"use client";

import { useEffect, useId, useMemo, useRef, useState, type FormEvent } from "react";
import { BookingConfirmation, type AppointmentSummary } from "@/components/booking-confirmation";
import { ClinicButton } from "@/components/clinic-button";
import {
  anySpecialistOption,
  bookingSteps,
  categoryLabels,
  clinic,
  serviceById,
  serviceCategoryIds,
  services,
  specialistChoiceLabel,
  specialists,
  suggestedSpecialist,
} from "@/content/clinic";
import {
  buildConfirmationMessage,
  createBookingCode,
  createDraft,
  hasPatientErrors,
  validatePatient,
  type BookingDraft,
  type PatientErrors,
  type PatientField,
} from "@/lib/booking";
import { saveBookedSlot } from "@/lib/booked-slots";
import { cx } from "@/lib/class-names";
import { formatDuration, formatPrice } from "@/lib/format";
import { whatsappHref } from "@/lib/links";
import {
  formatTimeLabel,
  isSlotInPast,
  sampleHeldSlots,
  scheduleError,
  slotKey,
  slotsForIso,
  upcomingClinicDays,
} from "@/lib/schedule";
import { useBookedSlots } from "@/lib/use-booked-slots";
import { useClinicClock } from "@/lib/use-clinic-clock";

export function BookingForm({
  initialServiceId,
  onServiceChange,
  onFinished,
}: {
  initialServiceId: string;
  onServiceChange: (serviceId: string) => void;
  onFinished: () => void;
}) {
  const [draft, setDraft] = useState<BookingDraft>(() => createDraft(initialServiceId));
  const [step, setStep] = useState(0);
  const [stepError, setStepError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<PatientErrors>({});
  const [summary, setSummary] = useState<AppointmentSummary | null>(null);
  const formId = useId();
  const mountedServiceId = useRef(initialServiceId);
  const storedSlots = useBookedSlots();
  const nowMs = useClinicClock();
  const now = useMemo(() => (nowMs === null ? null : new Date(nowMs)), [nowMs]);

  const occupied = useMemo(() => {
    const keys = new Set<string>();
    for (const slot of storedSlots) {
      keys.add(slotKey(slot.date, slot.time));
    }
    if (now) {
      for (const slot of sampleHeldSlots(now)) {
        keys.add(slotKey(slot.date, slot.time));
      }
    }
    return keys;
  }, [storedSlots, now]);

  const days = useMemo(() => (now ? upcomingClinicDays(now) : []), [now]);
  const selectedService = serviceById(draft.serviceId);
  const selectedDay = days.find((day) => day.iso === draft.date);

  useEffect(() => {
    if (!mountedServiceId.current) {
      return;
    }
    document.getElementById("agendar-title")?.focus();
  }, []);

  useEffect(() => {
    if (step !== 0 || !draft.serviceId) {
      return;
    }
    const row = document.getElementById(`booking-service-row-${draft.serviceId}`);
    const list = document.getElementById("booking-service-list");
    if (!row || !list) {
      return;
    }
    const rowRect = row.getBoundingClientRect();
    const listRect = list.getBoundingClientRect();
    if (rowRect.top < listRect.top || rowRect.bottom > listRect.bottom) {
      list.scrollTop += rowRect.top - listRect.top - 8;
    }
  }, [draft.serviceId, step]);

  function updateDraft(patch: Partial<BookingDraft>) {
    setDraft((current) => ({ ...current, ...patch }));
    setStepError(null);
  }

  function goNext() {
    if (step === 0 && !draft.serviceId) {
      setStepError("Elige un servicio para continuar.");
      return;
    }
    if (step === 1 && !draft.specialistId) {
      setStepError("Elige un especialista o cualquiera disponible.");
      return;
    }
    if (step === 2) {
      if (!now) {
        setStepError("Estamos cargando los horarios. Un momento, por favor.");
        return;
      }
      const error = scheduleError(draft, occupied, now);
      if (error) {
        setStepError(error);
        return;
      }
    }
    setStepError(null);
    setStep((current) => Math.min(current + 1, bookingSteps.length - 1));
  }

  function goBack() {
    setStepError(null);
    setStep((current) => Math.max(current - 1, 0));
  }

  function confirmPatient() {
    const errors = validatePatient(draft);
    setFieldErrors(errors);
    if (hasPatientErrors(errors)) {
      const firstInvalid = (Object.keys(errors) as PatientField[]).find((field) => errors[field]);
      if (firstInvalid) {
        document.getElementById(`${formId}-${firstInvalid}`)?.focus();
      }
      return;
    }

    if (!now || !selectedService) {
      setStepError("Revisa el servicio y el horario antes de confirmar.");
      return;
    }

    const error = scheduleError(draft, occupied, now);
    if (error) {
      setStep(2);
      setStepError(error);
      return;
    }

    const code = createBookingCode();
    const saved = saveBookedSlot({
      date: draft.date,
      time: draft.time,
      code,
      serviceId: draft.serviceId,
      specialistId: draft.specialistId,
    });

    if (!saved) {
      setStepError("No pudimos guardar el horario en este navegador. Inténtalo de nuevo.");
      return;
    }

    const day = upcomingClinicDays(now).find((item) => item.iso === draft.date);
    const whenLabel = `${day?.longLabel ?? draft.date}, ${formatTimeLabel(draft.time)}`;
    const priceLabel = formatPrice(selectedService.priceMxn, selectedService.priceSuffix);
    const specialistName = specialistChoiceLabel(draft.specialistId, selectedService.category);
    const message = buildConfirmationMessage({
      clinicName: clinic.name,
      fullName: draft.fullName,
      code,
      serviceName: selectedService.name,
      specialistName,
      whenLabel,
      priceLabel,
      notes: draft.notes,
    });

    setSummary({
      code,
      serviceName: selectedService.name,
      specialistName,
      whenLabel,
      priceLabel,
      patientName: draft.fullName.trim().replace(/\s+/g, " "),
      message,
      whatsappUrl: whatsappHref(message),
    });
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (step < bookingSteps.length - 1) {
      goNext();
      return;
    }
    confirmPatient();
  }

  function bookAnother() {
    setSummary(null);
    setDraft(createDraft(""));
    setStep(0);
    setStepError(null);
    setFieldErrors({});
    onFinished();
  }

  if (summary) {
    return <BookingConfirmation summary={summary} onBookAnother={bookAnother} />;
  }

  return (
    <form
      noValidate
      onSubmit={onSubmit}
      className="min-w-0 rounded-[2rem] border border-line bg-card p-5 shadow-[0_24px_50px_-36px_rgba(18,49,44,0.8)] sm:p-8"
    >
      <ol className="grid grid-cols-4 gap-2">
        {bookingSteps.map((item, index) => {
          const complete = index < step;
          const current = index === step;
          return (
            <li key={item.id} className="min-w-0">
              <button
                type="button"
                disabled={index > step}
                aria-label={item.label}
                aria-current={current ? "step" : undefined}
                onClick={() => {
                  if (index < step) {
                    setStep(index);
                    setStepError(null);
                  }
                }}
                className="flex w-full min-w-0 flex-col items-center gap-0 rounded-2xl px-1 py-2 text-center disabled:cursor-default sm:gap-2"
              >
                <span
                  className={cx(
                    "grid h-8 w-8 place-items-center rounded-full text-sm font-semibold",
                    current && "bg-teal text-white",
                    complete && "bg-mint text-teal-deep",
                    !current && !complete && "bg-foam text-muted",
                  )}
                >
                  {index + 1}
                </span>
                <span
                  className={cx(
                    "hidden text-xs leading-tight font-semibold sm:block",
                    current ? "text-ink" : "text-muted",
                  )}
                >
                  {item.label}
                </span>
              </button>
            </li>
          );
        })}
      </ol>

      <p className="mt-2 text-sm text-muted sm:hidden">
        Paso {step + 1} de {bookingSteps.length}
      </p>

      {step > 0 && selectedService ? (
        <p className="mt-5 rounded-2xl bg-foam px-4 py-3 text-sm text-ink-soft">
          Servicio: <span className="font-semibold text-ink">{selectedService.name}</span>
          {" · "}
          {formatPrice(selectedService.priceMxn, selectedService.priceSuffix)}
          <button type="button" onClick={() => setStep(0)} className="ml-2 font-semibold text-teal-deep">
            Cambiar
          </button>
        </p>
      ) : null}

      {stepError ? (
        <p role="alert" className="mt-5 rounded-2xl bg-danger-bg px-4 py-3 text-sm font-medium text-danger">
          {stepError}
        </p>
      ) : null}

      <div className="mt-6">
        {step === 0 ? (
          <ServiceStep
            draft={draft}
            onSelect={(serviceId) => {
              updateDraft({ serviceId });
              onServiceChange(serviceId);
            }}
          />
        ) : null}
        {step === 1 ? (
          <SpecialistStep
            draft={draft}
            onSelect={(specialistId) => updateDraft({ specialistId })}
          />
        ) : null}
        {step === 2 ? (
          <ScheduleStep
            draft={draft}
            days={days}
            now={now}
            occupied={occupied}
            selectedDayLabel={selectedDay?.longLabel}
            onSelectDate={(date) => updateDraft({ date, time: draft.date === date ? draft.time : "" })}
            onSelectTime={(time) => updateDraft({ time })}
          />
        ) : null}
        {step === 3 ? (
          <PatientStep
            formId={formId}
            draft={draft}
            errors={fieldErrors}
            onChange={(field, value) => {
              updateDraft({ [field]: value });
              setFieldErrors((current) => ({ ...current, [field]: undefined }));
            }}
          />
        ) : null}
      </div>

      <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
        {step > 0 ? (
          <ClinicButton type="button" tone="secondary" onClick={goBack} className="w-full sm:w-auto">
            Atrás
          </ClinicButton>
        ) : (
          <span />
        )}
        <ClinicButton type="submit" className="w-full sm:w-auto">
          {step === bookingSteps.length - 1 ? "Confirmar cita" : "Continuar"}
        </ClinicButton>
      </div>
    </form>
  );
}

function ServiceStep({
  draft,
  onSelect,
}: {
  draft: BookingDraft;
  onSelect: (serviceId: string) => void;
}) {
  const selected = serviceById(draft.serviceId);

  return (
    <fieldset className="min-w-0">
      <legend className="text-xl text-ink">¿Qué necesitas?</legend>
      <p className="mt-2 text-sm leading-relaxed text-ink-soft">
        Elige el servicio. Si llegaste desde una ficha, ya lo dejamos seleccionado.
      </p>
      {selected ? (
        <p className="mt-4 rounded-2xl bg-mint px-4 py-3 text-sm text-teal-deep">
          <span className="font-semibold">Servicio elegido:</span> {selected.name}
          {" · "}
          {formatPrice(selected.priceMxn, selected.priceSuffix)}
          {" · "}
          {formatDuration(selected.durationMinutes)}
        </p>
      ) : (
        <p className="mt-4 text-sm text-ink-soft">Todavía no eliges un servicio.</p>
      )}
      <div id="booking-service-list" className="mt-4 max-h-80 overflow-y-auto rounded-2xl border border-line">
        {serviceCategoryIds.map((category) => (
          <div key={category}>
            <p className="sticky top-0 bg-foam-deep px-4 py-2 text-xs font-semibold tracking-[0.12em] text-teal-deep uppercase">
              {categoryLabels[category]}
            </p>
            {services
              .filter((service) => service.category === category)
              .map((service) => {
                const checked = draft.serviceId === service.id;
                return (
                  <label
                    key={service.id}
                    id={`booking-service-row-${service.id}`}
                    className={cx(
                      "flex cursor-pointer items-start gap-3 border-t border-line px-4 py-3",
                      checked && "bg-mint",
                    )}
                  >
                    <input
                      type="radio"
                      name="service"
                      value={service.id}
                      checked={checked}
                      onChange={() => onSelect(service.id)}
                      className="mt-1 accent-teal"
                    />
                    <span>
                      <span className="block font-semibold text-ink">{service.name}</span>
                      <span className="mt-0.5 block text-sm text-muted">
                        {formatPrice(service.priceMxn, service.priceSuffix)} · {formatDuration(service.durationMinutes)}
                      </span>
                    </span>
                  </label>
                );
              })}
          </div>
        ))}
      </div>
    </fieldset>
  );
}

function SpecialistStep({
  draft,
  onSelect,
}: {
  draft: BookingDraft;
  onSelect: (specialistId: string) => void;
}) {
  const service = serviceById(draft.serviceId);
  const suggestion = service ? suggestedSpecialist(service.category) : null;
  const choices = [
    {
      id: anySpecialistOption.id,
      title: anySpecialistOption.name,
      detail: anySpecialistOption.description,
    },
    ...specialists.map((person) => ({
      id: person.id,
      title: person.name,
      detail: person.specialty,
    })),
  ];

  return (
    <fieldset className="min-w-0">
      <legend className="text-xl text-ink">¿Con quién quieres tu cita?</legend>
      <p className="mt-2 text-sm leading-relaxed text-ink-soft">
        Puedes pedir a alguien del equipo o dejar que el consultorio asigne.
      </p>
      {service && suggestion ? (
        <p className="mt-4 text-sm text-ink-soft">
          Para {service.name.toLocaleLowerCase("es-MX")}, sugerimos a {suggestion.name}. Si eliges cualquiera disponible, el consultorio confirma quién te recibe.
        </p>
      ) : null}
      <div className="mt-4 grid gap-3">
        {choices.map((choice) => {
          const checked = draft.specialistId === choice.id;
          return (
            <label
              key={choice.id}
              className={cx(
                "flex cursor-pointer items-start gap-3 rounded-2xl border px-4 py-3",
                checked ? "border-teal bg-mint" : "border-line bg-white",
              )}
            >
              <input
                type="radio"
                name="specialist"
                value={choice.id}
                checked={checked}
                onChange={() => onSelect(choice.id)}
                className="mt-1 accent-teal"
              />
              <span>
                <span className="block font-semibold text-ink">{choice.title}</span>
                <span className="mt-0.5 block text-sm text-muted">{choice.detail}</span>
              </span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

function ScheduleStep({
  draft,
  days,
  now,
  occupied,
  selectedDayLabel,
  onSelectDate,
  onSelectTime,
}: {
  draft: BookingDraft;
  days: ReturnType<typeof upcomingClinicDays>;
  now: Date | null;
  occupied: ReadonlySet<string>;
  selectedDayLabel?: string;
  onSelectDate: (date: string) => void;
  onSelectTime: (time: string) => void;
}) {
  const times = draft.date ? slotsForIso(draft.date) : [];

  return (
    <fieldset className="min-w-0">
      <legend className="text-xl text-ink">Elige día y hora</legend>
      <p className="mt-2 text-sm leading-relaxed text-ink-soft">
        Mostramos los próximos 14 días. Los domingos descansamos. Si un horario dice Ocupado, ya hay un paciente en ese lugar.
      </p>
      {days.length === 0 || !now ? (
        <p className="mt-4 text-sm text-ink-soft">Cargando horarios de la clínica…</p>
      ) : (
        <>
          <div className="mt-4 flex min-w-0 gap-2 overflow-x-auto pb-2" role="group" aria-label="Días disponibles">
            {days.map((day) => {
              const selected = draft.date === day.iso;
              return (
                <button
                  key={day.iso}
                  type="button"
                  disabled={day.closed}
                  aria-pressed={selected}
                  onClick={() => onSelectDate(day.iso)}
                  className={cx(
                    "flex min-w-16 shrink-0 flex-col items-center rounded-2xl border px-2 py-3 text-center",
                    day.closed && "cursor-not-allowed border-line bg-foam text-muted",
                    !day.closed && selected && "border-teal bg-teal text-white",
                    !day.closed && !selected && "border-line bg-white text-ink hover:border-teal",
                  )}
                >
                  <span className="text-xs font-semibold uppercase">{day.weekdayShort}</span>
                  <span className="font-display text-xl">{day.dayNumber}</span>
                  <span className="text-xs">{day.closed ? "Cerrado" : day.monthShort}</span>
                </button>
              );
            })}
          </div>
          {draft.date ? (
            <div className="mt-5">
              <p className="text-sm font-semibold text-ink">
                Horarios del {selectedDayLabel ?? "día elegido"}
              </p>
              {times.length === 0 ? (
                <p className="mt-3 text-sm text-ink-soft">Ese día no abrimos.</p>
              ) : (
                <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4" role="group" aria-label="Horarios">
                  {times.map((time) => {
                    const key = slotKey(draft.date, time);
                    const taken = occupied.has(key);
                    const past = isSlotInPast(draft.date, time, now);
                    const disabled = taken || past;
                    const selected = draft.time === time && !disabled;
                    return (
                      <button
                        key={time}
                        type="button"
                        disabled={disabled}
                        aria-pressed={selected}
                        onClick={() => onSelectTime(time)}
                        className={cx(
                          "min-h-14 rounded-2xl border px-2 py-2 text-sm font-semibold",
                          selected && "border-teal bg-teal text-white",
                          disabled && "cursor-not-allowed border-line bg-foam text-muted",
                          !selected && !disabled && "border-line bg-white text-ink hover:border-teal",
                        )}
                      >
                        <span className="block">{formatTimeLabel(time)}</span>
                        {taken ? <span className="mt-0.5 block text-xs font-medium">Ocupado</span> : null}
                        {!taken && past ? <span className="mt-0.5 block text-xs font-medium">Pasó</span> : null}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          ) : (
            <p className="mt-4 text-sm text-ink-soft">Elige un día para ver los horarios.</p>
          )}
        </>
      )}
    </fieldset>
  );
}

function PatientStep({
  formId,
  draft,
  errors,
  onChange,
}: {
  formId: string;
  draft: BookingDraft;
  errors: PatientErrors;
  onChange: (field: PatientField, value: string) => void;
}) {
  return (
    <fieldset className="grid min-w-0 gap-4">
      <legend className="text-xl text-ink">Tus datos</legend>
      <p className="text-sm leading-relaxed text-ink-soft">
        Con tu nombre y WhatsApp apartamos el lugar. El correo y las notas son opcionales.
      </p>
      <Field
        id={`${formId}-fullName`}
        label="Nombre completo"
        required
        error={errors.fullName}
        value={draft.fullName}
        autoComplete="name"
        onChange={(value) => onChange("fullName", value)}
        placeholder="María González Ruiz"
      />
      <Field
        id={`${formId}-phone`}
        label="WhatsApp o teléfono"
        required
        error={errors.phone}
        value={draft.phone}
        autoComplete="tel"
        inputMode="tel"
        hint="A 10 dígitos. También aceptamos el 52 al inicio."
        onChange={(value) => onChange("phone", value)}
        placeholder="55 1234 5678"
      />
      <Field
        id={`${formId}-email`}
        label="Correo electrónico (opcional)"
        error={errors.email}
        value={draft.email}
        type="email"
        autoComplete="email"
        hint="Opcional. No es necesario para apartar la cita."
        onChange={(value) => onChange("email", value)}
        placeholder="maria@correo.com"
      />
      <NotesField
        id={`${formId}-notes`}
        error={errors.notes}
        value={draft.notes}
        onChange={(value) => onChange("notes", value)}
      />
    </fieldset>
  );
}

function Field({
  id,
  label,
  value,
  onChange,
  error,
  required,
  hint,
  type = "text",
  autoComplete,
  inputMode,
  placeholder,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  required?: boolean;
  hint?: string;
  type?: string;
  autoComplete?: string;
  inputMode?: "tel" | "email" | "text";
  placeholder?: string;
}) {
  const errorId = `${id}-error`;
  const hintId = `${id}-hint`;
  const describedBy = [hint ? hintId : null, error ? errorId : null].filter(Boolean).join(" ") || undefined;

  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold text-ink">
        {label}
        {required ? <span className="text-coral"> *</span> : null}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        autoComplete={autoComplete}
        inputMode={inputMode}
        placeholder={placeholder}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        onChange={(event) => onChange(event.target.value)}
        className={cx(
          "mt-2 w-full rounded-2xl border bg-white px-4 py-3 text-base text-ink outline-none placeholder:text-muted/70",
          error ? "border-danger" : "border-line focus:border-teal",
        )}
      />
      {hint ? (
        <p id={hintId} className="mt-1.5 text-sm text-muted">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={errorId} role="alert" className="mt-1.5 text-sm font-medium text-danger">
          {error}
        </p>
      ) : null}
    </div>
  );
}

function NotesField({
  id,
  value,
  onChange,
  error,
}: {
  id: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
}) {
  const errorId = `${id}-error`;
  const hintId = `${id}-hint`;
  const over = value.trim().length > 400;

  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold text-ink">
        Notas (opcional)
      </label>
      <textarea
        id={id}
        value={value}
        rows={4}
        aria-invalid={error ? true : undefined}
        aria-describedby={`${hintId} ${error ? errorId : ""}`.trim()}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Ejemplo: me duele con el frío, o prefiero la tarde."
        className={cx(
          "mt-2 w-full rounded-2xl border bg-white px-4 py-3 text-base text-ink outline-none placeholder:text-muted/70",
          error ? "border-danger" : "border-line focus:border-teal",
        )}
      />
      <p id={hintId} className={cx("mt-1.5 text-sm", over ? "font-medium text-danger" : "text-muted")}>
        Alergias, molestias o algo que debamos saber. {value.trim().length}/400
      </p>
      {error ? (
        <p id={errorId} role="alert" className="mt-1.5 text-sm font-medium text-danger">
          {error}
        </p>
      ) : null}
    </div>
  );
}
