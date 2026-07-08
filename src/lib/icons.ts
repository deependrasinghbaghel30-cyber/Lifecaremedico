import {
  Pill,
  Baby,
  HeartPulse,
  Leaf,
  ShieldCheck,
  Stethoscope,
  Truck,
  Clock,
  BellRing,
  HeartHandshake,
  type LucideIcon,
} from "lucide-react";

/**
 * Central icon registry. Config files reference icons by name (a plain
 * string) instead of importing React components directly, which keeps
 * site.config.ts framework-agnostic and easy to edit for a non-developer.
 */
export const iconMap = {
  pill: Pill,
  baby: Baby,
  device: HeartPulse,
  leaf: Leaf,
  shield: ShieldCheck,
  stethoscope: Stethoscope,
  truck: Truck,
  clock: Clock,
  bell: BellRing,
  care: HeartHandshake,
} satisfies Record<string, LucideIcon>;

export type IconName = keyof typeof iconMap;
