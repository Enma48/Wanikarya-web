import type { Product } from "./data";

export function rupiah(n: number) {
  return "Rp" + new Intl.NumberFormat("id-ID").format(n);
}

export const finalPrice = (p: Product) =>
  p.promoPercent ? Math.round(p.price * (1 - p.promoPercent / 100)) : p.price;
