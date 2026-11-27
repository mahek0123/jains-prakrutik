import { describe, expect, it } from "vitest";
import { cartTotals, discountPercent, formatINR } from "@/lib/pricing";

describe("pricing", () => {
  it("rounds discount down: ₹440 vs ₹500 MRP is 12% off", () => {
    expect(discountPercent(440, 500)).toBe(12);
  });
  it("shows no discount without an MRP", () => {
    expect(discountPercent(299)).toBe(0);
  });
  it("shipping is free, so total equals subtotal", () => {
    const t = cartTotals([{ slug: "a", qty: 2, price: 430, mrp: 599 }, { slug: "b", qty: 1, price: 299 }]);
    expect(t.subtotal).toBe(1159);
    expect(t.shipping).toBe(0);
    expect(t.total).toBe(1159);
    expect(t.savings).toBe(338);
    expect(t.count).toBe(3);
  });
  it("formats rupees Indian style", () => {
    expect(formatINR(2650)).toBe("₹2,650");
  });
});
