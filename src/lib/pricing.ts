export type CartLine = { slug: string; qty: number; price: number; mrp?: number | undefined };

export function discountPercent(price: number, mrp?: number | undefined): number {
  if (!mrp || mrp <= price) return 0;
  return Math.floor(((mrp - price) / mrp) * 100);
}

export function formatINR(n: number): string {
  return "₹" + n.toLocaleString("en-IN");
}

export const SHIPPING_FEE = 0;

export function cartTotals(lines: CartLine[]) {
  const subtotal = lines.reduce((s, l) => s + l.price * l.qty, 0);
  const mrpTotal = lines.reduce((s, l) => s + (l.mrp ?? l.price) * l.qty, 0);
  const count = lines.reduce((s, l) => s + l.qty, 0);
  return { subtotal, savings: mrpTotal - subtotal, shipping: SHIPPING_FEE, total: subtotal + SHIPPING_FEE, count };
}
