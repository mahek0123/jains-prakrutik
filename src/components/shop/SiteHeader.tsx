import { Link, useNavigate } from "@tanstack/react-router";
import { Menu, Search, ShoppingBag, X } from "lucide-react";
import { useState } from "react";
import { BRAND, BRAND_TAGLINE, categories, PROMO_BANNER } from "@/data/catalog";
import { useCart } from "@/lib/cart";

const mainNav = categories.slice(0, 5);
const moreNav = categories.slice(5);

export function SiteHeader() {
  const { totals } = useCart();
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [q, setQ] = useState("");
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-40 bg-background">
      {/* Repeating Marquee Announcement Ticker */}
      <div className="overflow-hidden bg-leaf py-2 text-xs font-semibold tracking-wide text-leaf-foreground">
        <div className="flex w-max animate-marquee gap-8">
          {[1, 2, 3, 4].map((idx) => (
            <span key={idx} className="flex items-center gap-4 whitespace-nowrap">
              <span>{PROMO_BANNER}</span>
              <span className="text-turmeric">✦</span>
            </span>
          ))}
        </div>
      </div>
      <div className="mx-auto flex max-w-7xl items-center gap-6 px-4 py-4 md:px-8">
        <button className="md:hidden" aria-label="Open menu" onClick={() => setOpen(true)}>
          <Menu className="size-6" />
        </button>
        <Link to="/" className="flex flex-col leading-none">
          <span className="font-display text-2xl font-semibold italic text-primary">{BRAND}</span>
          <span className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">{BRAND_TAGLINE}</span>
        </Link>
        <nav className="hidden flex-1 items-center gap-5 text-sm md:flex">
          <Link to="/" className="hover:text-primary" activeOptions={{ exact: true }} activeProps={{ className: "text-primary font-semibold" }}>Home</Link>
          {mainNav.map((c) => (
            <Link key={c.slug} to="/collection/$slug" params={{ slug: c.slug }} className="hover:text-primary" activeProps={{ className: "text-primary font-semibold" }}>
              {c.short}
            </Link>
          ))}
          <div className="group relative">
            <button className="hover:text-primary">More</button>
            <div className="invisible absolute left-0 top-full z-50 min-w-48 rounded-lg border bg-popover p-2 opacity-0 shadow-soft transition group-hover:visible group-hover:opacity-100">
              {moreNav.map((c) => (
                <Link key={c.slug} to="/collection/$slug" params={{ slug: c.slug }} className="block rounded px-3 py-2 hover:bg-muted">{c.short}</Link>
              ))}
              <Link to="/collection/$slug" params={{ slug: "all-products" }} className="block rounded px-3 py-2 hover:bg-muted">All Products</Link>
              <Link to="/orders" className="block rounded px-3 py-2 hover:bg-muted">Track Order</Link>
              <Link to="/about" className="block rounded px-3 py-2 hover:bg-muted">About Us</Link>
              <Link to="/reviews" className="block rounded px-3 py-2 hover:bg-muted">Customer Reviews</Link>
              <Link to="/contact" className="block rounded px-3 py-2 hover:bg-muted">Contact Us</Link>
            </div>
          </div>
        </nav>
        <div className="ml-auto flex items-center gap-4">
          <button aria-label="Search" onClick={() => setSearchOpen((s) => !s)}>
            <Search className="size-5" />
          </button>
          <Link to="/cart" aria-label="Shopping bag" className="relative">
            <ShoppingBag className="size-5" />
            {totals.count > 0 && (
              <span className="absolute -right-2 -top-2 grid size-5 place-items-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                {totals.count}
              </span>
            )}
          </Link>
        </div>
      </div>
      {searchOpen && (
        <form
          className="mx-auto flex max-w-3xl gap-2 px-4 pb-4"
          onSubmit={(e) => {
            e.preventDefault();
            setSearchOpen(false);
            navigate({ to: "/search", search: { q } });
          }}
        >
          <input
            autoFocus
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search ghee, oils, serums…"
            className="h-11 flex-1 rounded-full border bg-card px-5 text-sm outline-none focus:ring-2 focus:ring-ring"
          />
          <button className="rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground">Search</button>
        </form>
      )}
      <div className="border-b" />
      {open && (
        <div className="fixed inset-0 z-50 bg-foreground/40 md:hidden" onClick={() => setOpen(false)}>
          <div className="h-full w-72 overflow-y-auto bg-background p-6" onClick={(e) => e.stopPropagation()}>
            <button aria-label="Close menu" className="mb-6" onClick={() => setOpen(false)}>
              <X className="size-6" />
            </button>
            <div className="flex flex-col gap-4 text-base">
              <Link to="/" onClick={() => setOpen(false)}>Home</Link>
              {categories.map((c) => (
                <Link key={c.slug} to="/collection/$slug" params={{ slug: c.slug }} onClick={() => setOpen(false)}>{c.short}</Link>
              ))}
              <Link to="/collection/$slug" params={{ slug: "all-products" }} onClick={() => setOpen(false)}>All Products</Link>
              <Link to="/orders" onClick={() => setOpen(false)}>Track Order</Link>
              <Link to="/about" onClick={() => setOpen(false)}>About Us</Link>
              <Link to="/reviews" onClick={() => setOpen(false)}>Customer Reviews</Link>
              <Link to="/contact" onClick={() => setOpen(false)}>Contact Us</Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
