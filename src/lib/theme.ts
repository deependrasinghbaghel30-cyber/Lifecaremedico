import type { SiteTheme } from "@/types/config";

/**
 * Converts a hex color (#0F3D3E or #FFF) to a space-separated RGB triplet
 * ("15 61 62"), the format Tailwind needs for its `rgb(var(--x) / <alpha>)`
 * pattern so opacity modifiers like bg-pine/50 keep working with a
 * runtime-configurable palette.
 */
export function hexToRgbTriplet(hex: string): string {
  const clean = hex.replace("#", "");
  const full = clean.length === 3
    ? clean.split("").map((c) => c + c).join("")
    : clean;
  const bigint = parseInt(full, 16);
  const r = (bigint >> 16) & 255;
  const g = (bigint >> 8) & 255;
  const b = bigint & 255;
  return `${r} ${g} ${b}`;
}

export function buildThemeStyle(theme: SiteTheme): string {
  return `:root{` +
    `--color-pine:${hexToRgbTriplet(theme.pine)};` +
    `--color-pine-dark:${hexToRgbTriplet(theme.pineDark)};` +
    `--color-mint:${hexToRgbTriplet(theme.mint)};` +
    `--color-mint-line:${hexToRgbTriplet(theme.mintLine)};` +
    `--color-amber:${hexToRgbTriplet(theme.amber)};` +
    `--color-amber-dark:${hexToRgbTriplet(theme.amberDark)};` +
    `}`;
}
