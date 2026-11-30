import { Link, useNavigate } from "@tanstack/react-router";
import { Menu, Search, ShoppingBag, X, Phone, MessageCircle, ChevronRight } from "lucide-react";
import { useState } from "react";
import { BRAND, BRAND_TAGLINE, categories, CONTACT_INFO, PROMO_BANNER } from "@/data/catalog";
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
    <header className="sticky top-0 z-40 bg-background/95 backdrop-blur-md">
      {/* Repeating Marquee Announcement Ticker */}
      <div className="overflow-hidden bg-leaf py-1.5 sm:py-2 text-[11px] sm:text-xs font-semibold tracking-wide text-leaf-foreground">
        <div className="flex w-max animate-marquee gap-8">
          {[1, 2, 3, 4].map((idx) => (
            <span key={idx} className="flex items-center gap-4 whitespace-nowrap">
              <span>{PROMO_BANNER}</span>
              <span className="text-turmeric">✦</span>
            </span>
          ))}
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 py-3 sm:py-4 md:px-8">
        {/* Left: Mobile menu toggle + Logo */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            className="md:hidden flex size-11 items-center justify-center -ml-2 rounded-lg text-foreground hover:bg-muted/70 active:bg-muted transition cursor-pointer touch-manipulation"
            aria-label="Open navigation menu"
            onClick={() => setOpen(true)}
          >
            <Menu className="size-5 sm:size-6" />
          </button>

          <Link to="/" className="flex flex-col leading-none">
            <span className="font-display text-xl sm:text-2xl font-semibold italic text-primary tracking-tight">
              {BRAND}
            </span>
            <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.25em] sm:tracking-[0.3em] text-muted-foreground">
              {BRAND_TAGLINE}
            </span>
          </Link>
        </div>

        {/* Center: Desktop Navigation */}
        <nav className="hidden flex-1 items-center justify-center gap-5 lg:gap-6 text-sm md:flex">
          <Link
            to="/"
            className="text-foreground/85 transition hover:text-primary"
            activeOptions={{ exact: true }}
            activeProps={{ className: "text-primary font-semibold" }}
          >
            Home
          </Link>
          {mainNav.map((c) => (
            <Link
              key={c.slug}
              to="/collection/$slug"
              params={{ slug: c.slug }}
              className="text-foreground/85 transition hover:text-primary"
              activeProps={{ className: "text-primary font-semibold" }}
            >
              {c.short}
            </Link>
          ))}
          <div className="group relative">
            <button className="flex items-center gap-1 text-foreground/85 transition hover:text-primary cursor-pointer py-1">
              <span>More</span>
              <span className="text-[10px] opacity-60">▾</span>
            </button>
            <div className="invisible absolute left-0 top-full z-50 min-w-52 rounded-xl border bg-popover p-2 opacity-0 shadow-soft transition-all duration-200 group-hover:visible group-hover:opacity-100">
              {moreNav.map((c) => (
                <Link
                  key={c.slug}
                  to="/collection/$slug"
                  params={{ slug: c.slug }}
                  className="block rounded-lg px-3 py-2 text-sm text-foreground/85 hover:bg-muted hover:text-foreground transition"
                >
                  {c.short}
                </Link>
              ))}
              <div className="my-1 border-t border-border/60" />
              <Link to="/collection/$slug" params={{ slug: "all-products" }} className="block rounded-lg px-3 py-2 text-sm font-medium hover:bg-muted transition">
                All Products
              </Link>
              <Link to="/orders" className="block rounded-lg px-3 py-2 text-sm hover:bg-muted transition">
                Track Order
              </Link>
              <Link to="/about" className="block rounded-lg px-3 py-2 text-sm hover:bg-muted transition">
                About Us
              </Link>
              <Link to="/reviews" className="block rounded-lg px-3 py-2 text-sm hover:bg-muted transition">
                Customer Reviews
              </Link>
              <Link to="/contact" className="block rounded-lg px-3 py-2 text-sm hover:bg-muted transition">
                Contact Us
              </Link>
            </div>
          </div>
        </nav>

        {/* Right: Search & Cart actions */}
        <div className="flex items-center gap-1 sm:gap-2">
          <button
            aria-label="Search catalog"
            onClick={() => setSearchOpen((s) => !s)}
            className="flex size-11 items-center justify-center rounded-full text-foreground/80 hover:bg-muted/70 hover:text-foreground active:scale-95 transition cursor-pointer touch-manipulation"
          >
            <Search className="size-5" />
          </button>
          <Link
            to="/cart"
            aria-label="Shopping bag"
            className="relative flex size-11 items-center justify-center rounded-full text-foreground/80 hover:bg-muted/70 hover:text-foreground active:scale-95 transition touch-manipulation"
          >
            <ShoppingBag className="size-5" />
            {totals.count > 0 && (
              <span className="absolute right-1 top-1 grid size-5 place-items-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground shadow-xs animate-in zoom-in">
                {totals.count}
              </span>
            )}
          </Link>
        </div>
      </div>

      {/* Expanding Search Bar */}
      {searchOpen && (
        <form
          className="mx-auto flex max-w-3xl gap-2 px-4 pb-4 animate-in slide-in-from-top-2 duration-200"
          onSubmit={(e) => {
            e.preventDefault();
            if (!q.trim()) return;
            setSearchOpen(false);
            navigate({ to: "/search", search: { q: q.trim() } });
          }}
        >
          <input
            autoFocus
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search pure ghee, cold-pressed oils, serums..."
            className="h-11 flex-1 rounded-full border bg-card px-5 text-sm sm:text-sm outline-none focus:ring-2 focus:ring-primary shadow-xs"
          />
          <button
            type="submit"
            className="h-11 rounded-full bg-primary px-5 sm:px-6 text-xs sm:text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition cursor-pointer shrink-0"
          >
            Search
          </button>
        </form>
      )}

      <div className="border-b border-border/80" />

      {/* Mobile Navigation Drawer */}
      {open && (
        <div
          className="fixed inset-0 z-50 bg-foreground/40 backdrop-blur-xs md:hidden animate-in fade-in duration-200"
          onClick={() => setOpen(false)}
        >
          <div
            className="h-full w-4/5 max-w-xs flex flex-col justify-between overflow-y-auto bg-background p-6 shadow-2xl animate-in slide-in-from-left duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              {/* Drawer Header */}
              <div className="flex items-center justify-between border-b border-border pb-4">
                <Link to="/" onClick={() => setOpen(false)} className="flex flex-col leading-none">
                  <span className="font-display text-xl font-bold italic text-primary">{BRAND}</span>
                  <span className="text-[9px] uppercase tracking-[0.25em] text-muted-foreground">{BRAND_TAGLINE}</span>
                </Link>
                <button
                  aria-label="Close navigation menu"
                  className="flex size-10 items-center justify-center rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition cursor-pointer"
                  onClick={() => setOpen(false)}
                >
                  <X className="size-5" />
                </button>
              </div>

              {/* Drawer Links */}
              <div className="mt-5 space-y-6">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground mb-2">Shop Categories</p>
                  <div className="space-y-1">
                    <Link
                      to="/"
                      onClick={() => setOpen(false)}
                      className="flex items-center justify-between py-2.5 px-3 rounded-lg text-sm font-medium hover:bg-muted transition"
                    >
                      <span>Home</span>
                      <ChevronRight className="size-4 text-muted-foreground/60" />
                    </Link>
                    {categories.map((c) => (
                      <Link
                        key={c.slug}
                        to="/collection/$slug"
                        params={{ slug: c.slug }}
                        onClick={() => setOpen(false)}
                        className="flex items-center justify-between py-2.5 px-3 rounded-lg text-sm font-medium hover:bg-muted transition"
                      >
                        <span>{c.name}</span>
                        <ChevronRight className="size-4 text-muted-foreground/60" />
                      </Link>
                    ))}
                    <Link
                      to="/collection/$slug"
                      params={{ slug: "all-products" }}
                      onClick={() => setOpen(false)}
                      className="flex items-center justify-between py-2.5 px-3 rounded-lg text-sm font-semibold text-primary hover:bg-primary/5 transition"
                    >
                      <span>All Products</span>
                      <ChevronRight className="size-4 text-primary/60" />
                    </Link>
                  </div>
                </div>

                <div className="border-t border-border pt-4">
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground mb-2">Customer Care</p>
                  <div className="space-y-1">
                    <Link to="/orders" onClick={() => setOpen(false)} className="flex items-center justify-between py-2 px-3 rounded-lg text-sm text-foreground/80 hover:bg-muted transition">
                      <span>Track Order</span>
                    </Link>
                    <Link to="/about" onClick={() => setOpen(false)} className="flex items-center justify-between py-2 px-3 rounded-lg text-sm text-foreground/80 hover:bg-muted transition">
                      <span>About Us</span>
                    </Link>
                    <Link to="/reviews" onClick={() => setOpen(false)} className="flex items-center justify-between py-2 px-3 rounded-lg text-sm text-foreground/80 hover:bg-muted transition">
                      <span>Customer Reviews</span>
                    </Link>
                    <Link to="/contact" onClick={() => setOpen(false)} className="flex items-center justify-between py-2 px-3 rounded-lg text-sm text-foreground/80 hover:bg-muted transition">
                      <span>Contact Us</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Drawer Footer Contact */}
            <div className="mt-8 border-t border-border pt-5 space-y-2.5 text-xs text-muted-foreground">
              <a
                href={`https://wa.me/${CONTACT_INFO.phoneRaw.replace(/[^0-9]/g, "")}?text=Hi%20JAIN%27S%20PRAKRUTIK%2C%20I%20have%20an%20inquiry.`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-lg bg-[#25D366]/10 px-3 py-2 text-[#20ba59] font-semibold hover:bg-[#25D366]/20 transition"
              >
                <MessageCircle className="size-4" />
                <span>WhatsApp: {CONTACT_INFO.phone}</span>
              </a>
              <a
                href={`tel:${CONTACT_INFO.phoneRaw}`}
                className="flex items-center gap-2 rounded-lg bg-muted px-3 py-2 text-foreground font-semibold hover:bg-muted/80 transition"
              >
                <Phone className="size-4 text-primary" />
                <span>Call Support</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
