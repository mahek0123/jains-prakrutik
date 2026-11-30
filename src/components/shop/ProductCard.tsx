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
    <div className="group flex flex-col justify-between h-full">
      <div>
        <Link to="/product/$slug" params={{ slug: product.slug }} className="relative block aspect-[4/5] overflow-hidden rounded-xl bg-muted border border-border/60">
          <img src={product.images[0]} alt={product.name} loading="lazy" className="absolute inset-0 size-full object-cover transition duration-700 group-hover:scale-105" />
          {second && (
            <img src={second} alt="" loading="lazy" className="absolute inset-0 size-full object-cover opacity-0 transition duration-700 group-hover:opacity-100" />
          )}
          {off > 0 && (
            <span className="absolute left-2.5 top-2.5 sm:left-3 sm:top-3 rounded-full bg-sale px-2 py-0.5 sm:px-2.5 sm:py-1 text-[10px] sm:text-[11px] font-bold text-primary-foreground shadow-xs">
              {off}% OFF
            </span>
          )}
        </Link>
        <button
          onClick={() => {
            add(product.slug);
            toast.success("Added to bag", { description: product.name });
          }}
          className="mt-2.5 sm:mt-3 flex w-full items-center justify-center gap-1.5 sm:gap-2 rounded-full border border-primary py-2 sm:py-2.5 px-2 text-[11px] sm:text-xs font-bold uppercase tracking-wider text-primary transition hover:bg-primary hover:text-primary-foreground active:scale-95 touch-manipulation min-h-[40px] cursor-pointer"
        >
          <ShoppingBag className="size-3.5 sm:size-4 shrink-0" />
          <span className="truncate">Add to bag</span>
        </button>
      </div>

      <Link to="/product/$slug" params={{ slug: product.slug }} className="mt-2.5 sm:mt-3 block">
        <p className="line-clamp-2 min-h-[2.25rem] sm:min-h-[2.5rem] text-xs sm:text-sm font-medium leading-snug group-hover:text-primary transition-colors">
          {product.name}
        </p>
        <p className="mt-1 flex flex-wrap items-baseline gap-1.5 sm:gap-2 text-xs sm:text-sm">
          <span className="font-bold text-foreground">{formatINR(product.price)}</span>
          {off > 0 && <span className="text-muted-foreground line-through text-[11px] sm:text-xs">{formatINR(product.mrp!)}</span>}
          {off > 0 && <span className="font-semibold text-sale text-[11px] sm:text-xs">{off}% OFF</span>}
        </p>
      </Link>
    </div>
  );
}
