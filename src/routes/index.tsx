import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { HeroSlider } from "@/components/shop/HeroSlider";
import { Marquee } from "@/components/shop/Marquee";
import { ProductCard } from "@/components/shop/ProductCard";
import { BRAND, categories, getProduct, products, reviews } from "@/data/catalog";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Jain's Prakrutik — A2 Ghee, Wood-Pressed Oils & Natural Wellness" },
      { name: "description", content: "Shop A2 Gir cow ghee, wood-pressed oils, sea buckthorn, supplements, Jain premix gravies and fruit snacks. Free shipping across India." },
      { property: "og:title", content: "Jain's Prakrutik — Natural Goodness, Every Day" },
      { property: "og:description", content: "A2 Gir cow ghee, wood-pressed oils, sea buckthorn and more. Free shipping across India." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const spotlight = [
  { n: "01", tag: "Care / Glow", label: "Everyday care", title: "Seabuckthorn Face Serum", line: "Two minutes, morning and night.", slug: "jains-prakrutik-seabuckthorn-face-serum-pack-of-2" },
  { n: "02", tag: "Kitchen / Daily", label: "Everyday goodness", title: "Wood Pressed Groundnut Oil", line: "Slow-pressed oil for the whole family.", slug: "wood-pressed-groundnut-oil" },
  { n: "03", tag: "Wellness / Daily", label: "Daily wellness", title: "Sea Buckthorn + Moringa", line: "Two superfoods, one capsule.", slug: "jains-prakrutik-nutrifusion-sea-buckthorn-moringa-500-mg-capsules" },
];

function SectionHead({ title, to }: { title: string; to: string }) {
  return (
    <div className="mb-8 flex items-end justify-between">
      <h2 className="font-display text-3xl md:text-4xl">{title}</h2>
      <Link to="/collection/$slug" params={{ slug: to }} className="text-sm font-semibold text-primary underline-offset-4 hover:underline">View all</Link>
    </div>
  );
}

function Index() {
  const favourites = products.filter((p) => p.bestSeller).slice(0, 8);
  const fresh = products.filter((p) => p.newArrival).slice(0, 4);
  return (
    <>
      <HeroSlider />
      <Marquee />

      <section className="mx-auto max-w-7xl px-4 py-20 md:px-8">
        <div className="mb-12 grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-muted-foreground">Shop by category</p>
            <h2 className="mt-3 font-display text-4xl md:text-5xl">Popular categories</h2>
            <p className="mt-4 max-w-lg text-muted-foreground">Natural wellness, pure cow ghee, wood-pressed oils, wholesome snacks and everyday essentials.</p>
          </div>
          <Button asChild variant="pill">
            <Link to="/collection/$slug" params={{ slug: "all-products" }}>Shop all products</Link>
          </Button>
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {categories.map((c) => (
            <Link key={c.slug} to="/collection/$slug" params={{ slug: c.slug }} className="group relative aspect-square overflow-hidden rounded-2xl">
              <img src={c.image} alt={c.name} loading="lazy" className="absolute inset-0 size-full object-cover transition duration-700 group-hover:scale-110" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-foreground/80 to-transparent p-4 pt-16">
                <p className="text-sm font-bold uppercase tracking-[0.15em] text-background">{c.short}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 md:px-8">
        <SectionHead title="Fan Favorites" to="best-sellers" />
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4 md:gap-x-6">
          {favourites.map((p) => <ProductCard key={p.slug} product={p} />)}
        </div>
      </section>

      <section className="mt-24 bg-leaf py-20 text-leaf-foreground">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.3em] opacity-70">From {BRAND}</p>
          <h2 className="mt-3 font-display text-4xl md:text-6xl">Made for <i>your everyday.</i></h2>
          <p className="mt-3 text-sm uppercase tracking-[0.2em] opacity-70">Skin · kitchen · wellness</p>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {spotlight.map((s) => {
              const p = getProduct(s.slug) || products[0];
              if (!p) return null;
              return (
                <Link key={s.n} to="/product/$slug" params={{ slug: s.slug }} className="group overflow-hidden rounded-2xl bg-leaf-foreground/5 ring-1 ring-leaf-foreground/15 transition hover:bg-leaf-foreground/10">
                  <div className="aspect-[4/3] overflow-hidden">
                    <img src={p.images[0]} alt={s.title} loading="lazy" className="size-full object-cover transition duration-700 group-hover:scale-105" />
                  </div>
                  <div className="p-6">
                    <div className="flex justify-between text-xs font-bold uppercase tracking-[0.2em] opacity-70">
                      <span>{s.n}</span><span>{s.tag}</span>
                    </div>
                    <p className="mt-6 text-xs uppercase tracking-[0.2em] text-turmeric">{s.label}</p>
                    <p className="mt-2 flex items-start justify-between gap-4 font-display text-2xl">
                      {s.title} <ArrowUpRight className="mt-1 size-5 shrink-0 transition group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </p>
                    <p className="mt-3 text-sm opacity-80">{s.line}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 text-center md:px-8">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-muted-foreground">{BRAND} / everyday goodness</p>
        <p className="mt-4 font-display text-4xl md:text-6xl">Choose simple. <i className="text-primary">Live the prakrutik way.</i> <span className="text-turmeric">✦</span></p>
      </section>

      <section className="mx-auto max-w-7xl px-4 md:px-8">
        <SectionHead title="Fresh Finds" to="new-arrivals" />
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4 md:gap-x-6">
          {fresh.map((p) => <ProductCard key={p.slug} product={p} />)}
        </div>
      </section>

      {reviews.length > 0 && (
        <section className="mx-auto mt-24 max-w-7xl px-4 md:px-8">
          <div className="mb-8 flex items-end justify-between">
            <h2 className="font-display text-3xl md:text-4xl">From our customers</h2>
            <Link to="/reviews" className="text-sm font-semibold text-primary underline-offset-4 hover:underline">View all</Link>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {reviews.slice(0, 3).map((r) => (
              <figure key={r.name} className="rounded-2xl border bg-card p-6">
                <p className="text-turmeric">★★★★★</p>
                <blockquote className="mt-3 text-sm leading-relaxed">“{r.text}”</blockquote>
                <figcaption className="mt-5 flex justify-between text-xs text-muted-foreground">
                  <span className="font-semibold text-foreground">{r.name}</span>
                  <span>{r.date}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
