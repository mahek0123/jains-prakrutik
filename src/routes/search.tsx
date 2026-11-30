import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Search as SearchIcon, X, Tag } from "lucide-react";
import { ProductCard } from "@/components/shop/ProductCard";
import { products } from "@/data/catalog";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/search")({
  validateSearch: (s: Record<string, unknown>) => ({
    q: typeof s["q"] === "string" ? s["q"] : "",
  }),
  head: () => ({
    meta: [
      { title: "Search — JAIN'S PRAKRUTIK" },
      { name: "description", content: "Search pure A2 ghee, wood-pressed oils, herbal supplements and wellness products." },
      { property: "og:title", content: "Search — JAIN'S PRAKRUTIK" },
      { property: "og:description", content: "Search pure A2 ghee, wood-pressed oils, herbal supplements and wellness products." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: SearchPage,
});

const popularSearches = [
  "A2 Gir Cow Ghee",
  "Wood Pressed Oil",
  "Face Serum",
  "Moringa Capsules",
  "Pickle",
  "Herbal Oil",
];

function SearchPage() {
  const { q } = Route.useSearch();
  const [searchTerm, setSearchTerm] = useState(q);
  const navigate = useNavigate();

  const activeTerm = q.trim().toLowerCase();
  const results = activeTerm
    ? products.filter((p) =>
        (p.name + " " + p.description + " " + p.category + " " + (p.ingredients || "") + " " + (p.productType || ""))
          .toLowerCase()
          .includes(activeTerm)
      )
    : [];

  const handleSearchSubmit = (text: string) => {
    navigate({ to: "/search", search: { q: text.trim() } });
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 md:px-8">
      {/* Search Header and Input */}
      <div className="max-w-2xl mx-auto text-center">
        <h1 className="font-display text-4xl md:text-5xl">Search Catalog</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Find your daily wellness staples, cold-pressed oils, and farm-fresh pure ghee.
        </p>

        <form
          className="mt-6 flex gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            handleSearchSubmit(searchTerm);
          }}
        >
          <div className="relative flex-1">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-muted-foreground">
              <SearchIcon className="size-4" />
            </div>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by product name, ingredient, or type..."
              className="h-12 w-full rounded-full border bg-card pl-11 pr-10 text-sm outline-none focus:ring-2 focus:ring-ring transition"
            />
            {searchTerm && (
              <button
                type="button"
                onClick={() => {
                  setSearchTerm("");
                  handleSearchSubmit("");
                }}
                className="absolute inset-y-0 right-0 flex items-center pr-3.5 text-muted-foreground hover:text-foreground cursor-pointer"
              >
                <X className="size-4" />
              </button>
            )}
          </div>
          <Button type="submit" variant="hero" className="rounded-full px-4 sm:px-6 text-xs sm:text-sm">
            Search
          </Button>
        </form>

        {/* Popular Search Badges */}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 text-xs">
          <span className="text-muted-foreground font-medium flex items-center gap-1">
            <Tag className="size-3" /> Popular:
          </span>
          {popularSearches.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => {
                setSearchTerm(tag);
                handleSearchSubmit(tag);
              }}
              className="rounded-full border bg-muted/50 px-2.5 sm:px-3 py-1 text-[11px] sm:text-xs text-foreground/80 hover:bg-primary hover:text-primary-foreground transition cursor-pointer"
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {/* Results Section */}
      <div className="mt-12 sm:mt-14">
        {activeTerm ? (
          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b pb-4">
              <h2 className="text-lg sm:text-xl font-medium">
                Results for <span className="font-semibold text-primary">“{q}”</span>
              </h2>
              <span className="text-xs sm:text-sm text-muted-foreground">
                {results.length} {results.length === 1 ? "product" : "products"} found
              </span>
            </div>

            {results.length > 0 ? (
              <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 gap-y-8 sm:gap-y-10 md:grid-cols-3 lg:grid-cols-4 md:gap-x-6">
                {results.map((p) => (
                  <ProductCard key={p.slug} product={p} />
                ))}
              </div>
            ) : (
              <div className="py-16 text-center">
                <p className="text-lg font-medium">No products found matching "{q}"</p>
                <p className="mt-2 text-sm text-muted-foreground">
                  Try checking your spelling or searching for a broader term like "oil", "ghee", or "moringa".
                </p>
              </div>
            )}
          </div>
        ) : (
          <div className="pt-6">
            <h2 className="font-display text-2xl text-center mb-8">Popular Recommendations</h2>
            <div className="grid grid-cols-2 gap-3 sm:gap-4 gap-y-8 sm:gap-y-10 md:grid-cols-3 lg:grid-cols-4 md:gap-x-6">
              {products.filter((p) => p.bestSeller).slice(0, 4).map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
