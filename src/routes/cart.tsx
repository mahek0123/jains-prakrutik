import { createFileRoute, Link } from "@tanstack/react-router";
import { Minus, Plus, Trash2, Tag, ShieldCheck, Truck } from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/cart";
import { formatINR } from "@/lib/pricing";
import { PROMO_BANNER } from "@/data/catalog";

export const Route = createFileRoute("/cart")({
  head: () => ({
    meta: [
      { title: "My Bag — JAIN'S PRAKRUTIK" },
      { name: "description", content: "Review the items in your bag before checkout." },
      { property: "og:title", content: "My Bag — JAIN'S PRAKRUTIK" },
      { property: "og:description", content: "Review the items in your bag before checkout." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: CartPage,
});

function CartPage() {
  const { lines, totals, setQty, remove } = useCart();
  if (lines.length === 0) {
    return (
      <div className="mx-auto max-w-xl px-4 py-24 text-center">
        <h1 className="font-display text-4xl">Your bag is empty</h1>
        <p className="mt-3 text-muted-foreground">Discover pure, traditional goodness for your home.</p>
        <Button asChild variant="hero" size="lg" className="mt-8">
          <Link to="/collection/$slug" params={{ slug: "all-products" }}>Start shopping</Link>
        </Button>
      </div>
    );
  }
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:py-10 md:px-8">
      {/* Promo Notification */}
      <div className="mb-6 sm:mb-8 rounded-xl border border-primary/20 bg-secondary/60 p-3.5 sm:p-4 flex items-center gap-3 text-xs sm:text-sm">
        <Tag className="size-4 sm:size-5 text-primary shrink-0" />
        <span className="font-medium text-foreground">{PROMO_BANNER}</span>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_360px] lg:gap-10">
        <div>
          <div className="flex items-baseline justify-between border-b pb-4">
            <h1 className="font-display text-2xl sm:text-3xl md:text-4xl">My Bag</h1>
            <span className="text-xs sm:text-sm text-muted-foreground">{totals.count} {totals.count === 1 ? "item" : "items"}</span>
          </div>

          <ul className="divide-y">
            {lines.map((l) => (
              <li key={`${l.slug}-${l.size}`} className="flex gap-3 sm:gap-4 py-5 sm:py-6">
                <Link to="/product/$slug" params={{ slug: l.slug }} className="size-20 sm:size-24 shrink-0 overflow-hidden rounded-xl bg-muted border">
                  <img src={l.image} alt={l.name} className="size-full object-cover" />
                </Link>
                <div className="flex flex-1 flex-col justify-between">
                  <div>
                    <Link to="/product/$slug" params={{ slug: l.slug }} className="font-medium hover:text-primary leading-snug text-xs sm:text-sm block">
                      {l.name}
                    </Link>
                    <span className="text-[11px] text-muted-foreground mt-1 font-medium bg-muted/70 px-2 py-0.5 rounded inline-block">{l.size}</span>
                  </div>
                  <div className="flex items-center justify-between pt-2">
                    <div className="flex items-center rounded-full border bg-background">
                      <button aria-label="Decrease" className="size-8 flex items-center justify-center cursor-pointer hover:bg-muted/80 rounded-full transition touch-manipulation" onClick={() => setQty(l.slug, l.qty - 1, l.size)}>
                        <Minus className="size-3.5" />
                      </button>
                      <span className="w-6 text-center text-xs sm:text-sm font-semibold">{l.qty}</span>
                      <button aria-label="Increase" className="size-8 flex items-center justify-center cursor-pointer hover:bg-muted/80 rounded-full transition touch-manipulation" onClick={() => setQty(l.slug, l.qty + 1, l.size)}>
                        <Plus className="size-3.5" />
                      </button>
                    </div>
                    <span className="font-bold text-sm sm:text-base">{formatINR(l.price * l.qty)}</span>
                  </div>
                </div>
                <button aria-label={`Remove ${l.name}`} onClick={() => remove(l.slug, l.size)} className="self-start text-muted-foreground hover:text-destructive p-1.5 -mr-1 cursor-pointer transition touch-manipulation">
                  <Trash2 className="size-4" />
                </button>
              </li>
            ))}
          </ul>
        </div>

        <OrderSummary>
          <Button asChild variant="hero" size="lg" className="mt-6 w-full shadow-md active:scale-95 transition">
            <Link to="/checkout">Proceed to Checkout</Link>
          </Button>
          
          <div className="mt-6 space-y-2.5 border-t pt-4 text-xs text-muted-foreground">
            <div className="flex items-center gap-2">
              <Truck className="size-4 text-primary shrink-0" />
              <span>Free Delivery on all orders across India</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="size-4 text-primary shrink-0" />
              <span>Cash on delivery available at checkout</span>
            </div>
          </div>
        </OrderSummary>
      </div>
    </div>
  );

  function OrderSummary({ children }: { children: ReactNode }) {
    return (
      <aside className="h-fit rounded-2xl bg-muted/70 border p-5 sm:p-6 lg:sticky lg:top-24">
        <h2 className="font-display text-xl sm:text-2xl">Summary</h2>
        <dl className="mt-4 sm:mt-5 space-y-3 text-xs sm:text-sm">
          <div className="flex justify-between"><dt className="text-muted-foreground">Subtotal</dt><dd className="font-medium">{formatINR(totals.subtotal)}</dd></div>
          {totals.savings > 0 && (
            <div className="flex justify-between text-primary">
              <dt>Catalog Savings</dt>
              <dd className="font-semibold">-{formatINR(totals.savings)}</dd>
            </div>
          )}
          <div className="flex justify-between">
            <dt className="text-muted-foreground">Shipping</dt>
            <dd className="font-medium text-primary">Free</dd>
          </div>
          <div className="flex justify-between border-t pt-3 text-sm sm:text-base font-bold">
            <dt>Total Amount</dt>
            <dd>{formatINR(totals.total)}</dd>
          </div>
        </dl>
        {children}
      </aside>
    );
  }
}
