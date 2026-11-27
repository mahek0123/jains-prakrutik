import { Link } from "@tanstack/react-router";
import { ShoppingBag } from "lucide-react";
import { toast } from "sonner";
import type { Product } from "@/data/catalog";
import { useCart } from "@/lib/cart";
import { discountPercent, formatINR } from "@/lib/pricing";

export function ProductCard({ product }: { product: Product }) {
  const { add } = useCart();
  const off = discountPercent(product.price, product.mrp);
  const second = product.images[1];
  return (
    <div className="group">
      <Link to="/product/$slug" params={{ slug: product.slug }} className="relative block aspect-[4/5] overflow-hidden rounded-xl bg-muted">
        <img src={product.images[0]} alt={product.name} loading="lazy" className="absolute inset-0 size-full object-cover transition duration-700 group-hover:scale-105" />
        {second && (
          <img src={second} alt="" loading="lazy" className="absolute inset-0 size-full object-cover opacity-0 transition duration-700 group-hover:opacity-100" />
        )}
        {off > 0 && (
          <span className="absolute left-3 top-3 rounded-full bg-sale px-2.5 py-1 text-[11px] font-bold text-primary-foreground">{off}% OFF</span>
        )}
      </Link>
      <button
        onClick={() => {
          add(product.slug);
          toast.success("Added to bag", { description: product.name });
        }}
        className="mt-3 flex w-full items-center justify-center gap-2 rounded-full border border-primary py-2 text-xs font-bold uppercase tracking-[0.15em] text-primary transition hover:bg-primary hover:text-primary-foreground"
      >
        <ShoppingBag className="size-4" /> Add to bag
      </button>
      <Link to="/product/$slug" params={{ slug: product.slug }} className="mt-3 block">
        <p className="line-clamp-2 text-sm font-medium">{product.name}</p>
        <p className="mt-1 flex items-baseline gap-2 text-sm">
          <span className="font-bold">{formatINR(product.price)}</span>
          {off > 0 && <span className="text-muted-foreground line-through">{formatINR(product.mrp!)}</span>}
          {off > 0 && <span className="font-semibold text-sale">{off}% OFF</span>}
        </p>
      </Link>
    </div>
  );
}
