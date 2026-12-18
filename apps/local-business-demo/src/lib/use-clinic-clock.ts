"use client";

import { useSyncExternalStore } from "react";

let clinicNow = 0;

function subscribeClinicClock(): () => void {
  return () => {};
}

function getClinicClock(): number {
  if (clinicNow === 0) {
    clinicNow = Date.now();
  }
  return clinicNow;
}

function getServerClinicClock(): number {
  return 0;
}

/** Returns the visitor's current instant after hydration. The server snapshot stays empty so the static shell does not freeze a build-time date. */
export function useClinicClock(): number | null {
  const value = useSyncExternalStore(subscribeClinicClock, getClinicClock, getServerClinicClock);
  return value === 0 ? null : value;
}
