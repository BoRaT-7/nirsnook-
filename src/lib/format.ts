export function formatPrice(n: number) {
  return "৳" + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

export const FREE_SHIPPING_MIN = 2000;

export function shippingFee(subtotal: number, insideDhaka: boolean) {
  if (subtotal === 0 || subtotal >= FREE_SHIPPING_MIN) return 0;
  return insideDhaka ? 80 : 150;
}
