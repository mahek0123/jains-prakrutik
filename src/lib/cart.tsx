import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { getProduct } from "@/data/catalog";
import { cartTotals, type CartLine } from "@/lib/pricing";

export type CartItem = {
  slug: string;
  qty: number;
  size?: string;
  price?: number;
  mrp?: number | undefined;
};

type CartCtx = {
  items: CartItem[];
  lines: (CartLine & { name: string; image: string; size: string })[];
  totals: ReturnType<typeof cartTotals>;
  add: (slug: string, qty?: number, size?: string, price?: number, mrp?: number) => void;
  setQty: (slug: string, qty: number, size?: string) => void;
  remove: (slug: string, size?: string) => void;
  clear: () => void;
};

const Ctx = createContext<CartCtx | null>(null);
const KEY = "jp-cart-v1";

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setItems(JSON.parse(raw));
    } catch {
      /* ignore */
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) localStorage.setItem(KEY, JSON.stringify(items));
  }, [items, loaded]);

  const value = useMemo<CartCtx>(() => {
    const lines = items.flatMap((i) => {
      const p = getProduct(i.slug);
      if (!p) return [];
      const lineSize = i.size || p.size;
      const linePrice = i.price ?? p.price;
      const lineMrp = i.mrp ?? p.mrp;
      return [
        {
          slug: p.slug,
          qty: i.qty,
          price: linePrice,
          mrp: lineMrp,
          name: p.name,
          image: p.images[0] ?? "",
          size: lineSize,
        },
      ];
    });

    return {
      items,
      lines,
      totals: cartTotals(lines),
      add: (slug, qty = 1, size, price, mrp) =>
        setItems((prev) => {
          const p = getProduct(slug);
          const chosenSize = size || p?.size || "";
          const chosenPrice = price ?? p?.price ?? 0;
          const chosenMrp = mrp ?? p?.mrp;

          const match = prev.find(
            (x) => x.slug === slug && (x.size || p?.size || "") === chosenSize
          );

          if (match) {
            return prev.map((x) =>
              x.slug === slug && (x.size || p?.size || "") === chosenSize
                ? { ...x, qty: x.qty + qty }
                : x
            );
          }
          return [
            ...prev,
            { slug, qty, size: chosenSize, price: chosenPrice, mrp: chosenMrp },
          ];
        }),
      setQty: (slug, qty, size) =>
        setItems((prev) => {
          const p = getProduct(slug);
          const chosenSize = size || p?.size || "";
          if (qty <= 0) {
            return prev.filter(
              (x) => !(x.slug === slug && (x.size || p?.size || "") === chosenSize)
            );
          }
          return prev.map((x) =>
            x.slug === slug && (x.size || p?.size || "") === chosenSize
              ? { ...x, qty }
              : x
          );
        }),
      remove: (slug, size) =>
        setItems((prev) => {
          const p = getProduct(slug);
          const chosenSize = size || p?.size || "";
          return prev.filter(
            (x) => !(x.slug === slug && (x.size || p?.size || "") === chosenSize)
          );
        }),
      clear: () => setItems([]),
    };
  }, [items]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCart() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useCart must be used inside CartProvider");
  return c;
}
