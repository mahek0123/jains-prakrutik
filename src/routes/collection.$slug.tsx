import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { SlidersHorizontal, X, RotateCcw, ChevronDown } from "lucide-react";
import { ProductCard } from "@/components/shop/ProductCard";
import { categories, getCollection } from "@/data/catalog";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/collection/$slug")({
  loader: ({ params }) => {
    const c = getCollection(params.slug);
    if (!c) throw notFound();
    return { title: c.title, blurb: c.blurb, slug: params.slug };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: loaderData ? `${loaderData.title} — JAIN'S PRAKRUTIK` : "Collection — JAIN'S PRAKRUTIK" },
      { name: "description", content: loaderData?.blurb ?? `Shop ${loaderData?.title ?? "natural products"} from JAIN'S PRAKRUTIK.` },
      { property: "og:title", content: loaderData ? `${loaderData.title} — JAIN'S PRAKRUTIK` : "JAIN'S PRAKRUTIK" },
      { property: "og:description", content: loaderData?.blurb ?? "Natural ghee, oils and wellness products." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CollectionPage,
});

type Sort = "popular" | "low" | "high" | "discount";

function CollectionPage() {
  const { slug } = Route.useLoaderData();
  const c = getCollection(slug)!;
  const [sort, setSort] = useState<Sort>("popular");
  const [priceRange, setPriceRange] = useState<string>("all");
  const [selectedType, setSelectedType] = useState<string>("all");
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Extract all available product types from current collection
  const availableTypes = useMemo(() => {
    const set = new Set<string>();
    c.items.forEach((p) => {
      if (p.productType) set.add(p.productType);
    });
    return Array.from(set).sort();
  }, [c.items]);

  const items = useMemo(() => {
    let list = [...c.items];
    
    // Filter by Product Type
    if (selectedType !== "all") {
      list = list.filter((p) => p.productType === selectedType);
    }

    // Filter by Price Range
    if (priceRange === "300") list = list.filter((p) => p.price <= 300);
    else if (priceRange === "500") list = list.filter((p) => p.price <= 500);
    else if (priceRange === "1000") list = list.filter((p) => p.price <= 1000);
    else if (priceRange === "above1000") list = list.filter((p) => p.price > 1000);

    // Sorting
    if (sort === "low") list.sort((a, b) => a.price - b.price);
    if (sort === "high") list.sort((a, b) => b.price - a.price);
    if (sort === "discount") list.sort((a, b) => (b.mrp ? (b.mrp - b.price) / b.mrp : 0) - (a.mrp ? (a.mrp - a.price) / a.mrp : 0));
    return list;
  }, [c.items, sort, priceRange, selectedType]);

  const hasActiveFilters = priceRange !== "all" || selectedType !== "all";

  const resetFilters = () => {
    setPriceRange("all");
    setSelectedType("all");
    setSort("popular");
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:py-12 md:px-8">
      <h1 className="text-center font-display text-3xl sm:text-4xl md:text-5xl">{c.title}</h1>
      {c.blurb && <p className="mx-auto mt-2 sm:mt-3 max-w-xl text-center text-xs sm:text-sm text-muted-foreground leading-relaxed">{c.blurb}</p>}

      {/* Category Pills Navigation (Horizontal swipe on mobile) */}
      <div className="mt-6 sm:mt-8 flex overflow-x-auto no-scrollbar sm:flex-wrap sm:justify-center gap-2 pb-2 px-1 -mx-4 px-4 sm:mx-0">
        <Link
          to="/collection/$slug"
          params={{ slug: "all-products" }}
          className="rounded-full border px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider transition shrink-0 whitespace-nowrap"
          activeProps={{ className: "bg-primary text-primary-foreground border-primary" }}
        >
          All
        </Link>
        {categories.map((cat) => (
          <Link
            key={cat.slug}
            to="/collection/$slug"
            params={{ slug: cat.slug }}
            className="rounded-full border px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider transition hover:bg-muted shrink-0 whitespace-nowrap"
            activeProps={{ className: "bg-primary text-primary-foreground border-primary" }}
          >
            {cat.short}
          </Link>
        ))}
      </div>

      {/* Filter Bar (Desktop) */}
      <div className="mt-8 hidden md:flex items-center justify-between gap-4 rounded-2xl border border-border/80 bg-muted/40 px-6 py-3.5 shadow-2xs">
        <div className="flex items-center gap-5">
          {/* Product Type Filter */}
          {availableTypes.length > 1 && (
            <div className="flex items-center gap-2.5">
              <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground/80 whitespace-nowrap select-none">
                Product Type:
              </span>
              <div className="relative inline-flex items-center">
                <select
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                  className="h-9 appearance-none rounded-lg border border-border/80 bg-background pl-3 pr-8 text-xs font-semibold text-foreground shadow-2xs outline-none transition-all hover:border-primary/50 focus:border-primary focus:ring-2 focus:ring-primary/20 cursor-pointer"
                >
                  <option value="all">All Types</option>
                  {availableTypes.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-2.5 text-muted-foreground">
                  <ChevronDown className="size-3.5 stroke-[2.25]" />
                </div>
              </div>
            </div>
          )}

          {/* Price Range Filter */}
          <div className="flex items-center gap-2.5">
            <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground/80 whitespace-nowrap select-none">
              Price Range:
            </span>
            <div className="relative inline-flex items-center">
              <select
                value={priceRange}
                onChange={(e) => setPriceRange(e.target.value)}
                className="h-9 appearance-none rounded-lg border border-border/80 bg-background pl-3 pr-8 text-xs font-semibold text-foreground shadow-2xs outline-none transition-all hover:border-primary/50 focus:border-primary focus:ring-2 focus:ring-primary/20 cursor-pointer"
              >
                <option value="all">Any Price</option>
                <option value="300">Under ₹300</option>
                <option value="500">Under ₹500</option>
                <option value="1000">Under ₹1,000</option>
                <option value="above1000">Above ₹1,000</option>
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-2.5 text-muted-foreground">
                <ChevronDown className="size-3.5 stroke-[2.25]" />
              </div>
            </div>
          </div>

          {hasActiveFilters && (
            <button
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 text-xs text-primary font-semibold hover:underline cursor-pointer ml-1 py-1 px-2.5 rounded-md hover:bg-primary/5 transition"
            >
              <RotateCcw className="size-3" />
              Reset Filters
            </button>
          )}
        </div>

        <div className="flex items-center gap-4">
          <span className="inline-flex items-center text-xs text-muted-foreground select-none">
            <strong className="font-semibold text-foreground mr-1">{items.length}</strong> {items.length === 1 ? "product" : "products"}
          </span>

          <div className="h-4 w-px bg-border/80 self-center" aria-hidden="true" />

          <div className="flex items-center gap-2.5">
            <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground/80 whitespace-nowrap select-none">
              Sort:
            </span>
            <div className="relative inline-flex items-center">
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as Sort)}
                className="h-9 appearance-none rounded-lg border border-border/80 bg-background pl-3 pr-8 text-xs font-semibold text-foreground shadow-2xs outline-none transition-all hover:border-primary/50 focus:border-primary focus:ring-2 focus:ring-primary/20 cursor-pointer"
              >
                <option value="popular">Popularity</option>
                <option value="low">Price: Low to High</option>
                <option value="high">Price: High to Low</option>
                <option value="discount">Biggest Discount</option>
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-2.5 text-muted-foreground">
                <ChevronDown className="size-3.5 stroke-[2.25]" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Filter Bar (Mobile Trigger) */}
      <div className="mt-6 flex md:hidden items-center justify-between gap-3 border-y border-border/70 py-3 px-2 bg-muted/30">
        <Button
          variant="outline"
          size="sm"
          className="gap-2 text-xs font-semibold h-9 rounded-lg"
          onClick={() => setMobileFilterOpen(true)}
        >
          <SlidersHorizontal className="size-3.5 text-primary" />
          Filters {hasActiveFilters && "(Active)"}
        </Button>

        <div className="flex items-center gap-2">
          <span className="text-xs text-muted-foreground mr-1">
            <strong className="text-foreground">{items.length}</strong> items
          </span>
          <div className="relative inline-flex items-center">
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
              className="h-9 appearance-none rounded-lg border border-border bg-background pl-3 pr-7 text-xs font-semibold outline-none cursor-pointer"
            >
              <option value="popular">Popularity</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
              <option value="discount">Biggest Discount</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-2 text-muted-foreground">
              <ChevronDown className="size-3.5 stroke-[2.25]" />
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Filters Drawer Modal */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 bg-foreground/40 md:hidden flex justify-end" onClick={() => setMobileFilterOpen(false)}>
          <div className="h-full w-80 bg-background p-6 overflow-y-auto space-y-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between border-b pb-4">
              <h3 className="font-display text-xl font-semibold">Filter Products</h3>
              <button aria-label="Close" onClick={() => setMobileFilterOpen(false)}>
                <X className="size-5" />
              </button>
            </div>

            {availableTypes.length > 1 && (
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground block">Product Type</label>
                <div className="relative inline-flex items-center w-full">
                  <select
                    value={selectedType}
                    onChange={(e) => setSelectedType(e.target.value)}
                    className="w-full h-10 appearance-none rounded-lg border border-border bg-background pl-3.5 pr-8 text-sm font-semibold outline-none"
                  >
                    <option value="all">All Types</option>
                    {availableTypes.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3 text-muted-foreground">
                    <ChevronDown className="size-4 stroke-[2.25]" />
                  </div>
                </div>
              </div>
            )}

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground block">Price Range</label>
              <div className="relative inline-flex items-center w-full">
                <select
                  value={priceRange}
                  onChange={(e) => setPriceRange(e.target.value)}
                  className="w-full h-10 appearance-none rounded-lg border border-border bg-background pl-3.5 pr-8 text-sm font-semibold outline-none"
                >
                  <option value="all">Any Price</option>
                  <option value="300">Under ₹300</option>
                  <option value="500">Under ₹500</option>
                  <option value="1000">Under ₹1,000</option>
                  <option value="above1000">Above ₹1,000</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3 text-muted-foreground">
                  <ChevronDown className="size-4 stroke-[2.25]" />
                </div>
              </div>
            </div>

            <div className="pt-4 flex gap-3">
              <Button variant="outline" className="flex-1" onClick={resetFilters}>
                Reset
              </Button>
              <Button variant="hero" className="flex-1" onClick={() => setMobileFilterOpen(false)}>
                Apply
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Products Grid */}
      {items.length === 0 ? (
        <div className="py-24 text-center">
          <p className="text-muted-foreground text-lg">No products match this filter combination.</p>
          <Button variant="outline" className="mt-4" onClick={resetFilters}>
            Clear Filters
          </Button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 gap-y-8 sm:gap-y-10 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4">
          {items.map((p) => <ProductCard key={p.slug} product={p} />)}
        </div>
      )}
    </div>
  );
}
