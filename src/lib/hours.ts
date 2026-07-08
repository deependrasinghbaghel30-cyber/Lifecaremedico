import { siteConfig } from "@/config/site.config";
import type { DaySchedule } from "@/types/config";

export function to12h(time: string): string {
  const [hRaw, m] = time.split(":").map(Number);
  const ampm = hRaw >= 12 ? "PM" : "AM";
  const h = hRaw % 12 || 12;
  return `${h}:${m.toString().padStart(2, "0")} ${ampm}`;
}

export function getTodaySchedule(date: Date = new Date()): DaySchedule {
  return siteConfig.hours.schedule[date.getDay()];
}

export interface StoreStatus {
  isOpen: boolean;
  label: string;
  hint: string;
}

export function getStoreStatus(date: Date = new Date()): StoreStatus {
  const today = getTodaySchedule(date);

  if (!today.open || !today.from || !today.to) {
    return { isOpen: false, label: "Closed Now", hint: "opens tomorrow" };
  }

  const [fh, fm] = today.from.split(":").map(Number);
  const [th, tm] = today.to.split(":").map(Number);
  const nowMins = date.getHours() * 60 + date.getMinutes();
  const isOpen = nowMins >= fh * 60 + fm && nowMins <= th * 60 + tm;

  return {
    isOpen,
    label: isOpen ? "Open Now" : "Closed Now",
    hint: isOpen ? `closes ${to12h(today.to)}` : `opens ${to12h(today.from)}`,
  };
}
