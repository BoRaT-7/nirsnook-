"use client";

import { SIZES, getProduct } from "./products";
import { useShop } from "./store";

/** Cart items joined with product data and prices. */
export function useCartLines() {
  const { cart } = useShop();
  const lines = cart.flatMap((item) => {
    const p = getProduct(item.slug);
    if (!p) return [];
    const size = SIZES.find((s) => s.id === item.size) ?? SIZES[0];
    const unit = p.price + size.extra;
    return [{ ...item, product: p, sizeLabel: size.label, unit, total: unit * item.qty }];
  });
  const subtotal = lines.reduce((n, l) => n + l.total, 0);
  return { lines, subtotal };
}
