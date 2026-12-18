"use client";

import { useSyncExternalStore } from "react";
import {
  getBookedSlotsServerSnapshot,
  getBookedSlotsSnapshot,
  subscribeBookedSlots,
  type BookedSlot,
} from "@/lib/booked-slots";

export function useBookedSlots(): BookedSlot[] {
  return useSyncExternalStore(
    subscribeBookedSlots,
    getBookedSlotsSnapshot,
    getBookedSlotsServerSnapshot,
  );
}
