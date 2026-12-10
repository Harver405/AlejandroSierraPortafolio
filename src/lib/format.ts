import type { Locale, PriceRange } from "@/types";

const copFormatter = new Intl.NumberFormat("es-CO", {
  style: "currency",
  currency: "COP",
  maximumFractionDigits: 0,
});

export function formatCOP(value: number): string {
  return copFormatter.format(value);
}

/** "$ 1.200.000 – $ 2.500.000 COP" o "Desde $ 8.000.000 COP". */
export function formatPriceRange(range: PriceRange, locale: Locale): string {
  if (range.to === null) {
    const from = locale === "es" ? "Desde" : "From";
    return `${from} ${formatCOP(range.from)} COP`;
  }
  return `${formatCOP(range.from)} – ${formatCOP(range.to)} COP`;
}
