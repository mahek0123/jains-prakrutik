import { createFileRoute, Link, notFound, useNavigate } from "@tanstack/react-router";
import {
  Ticket,
  ChevronRight,
  Info,
  RotateCcw,
  Truck,
  ShoppingBag,
  Leaf,
  ChevronDown,
  ChevronUp,
  Tag,
  CheckCircle,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { ProductCard } from "@/components/shop/ProductCard";
import { getCategory, getProduct, products, type ProductVariant } from "@/data/catalog";
import { useCart } from "@/lib/cart";
import { discountPercent, formatINR } from "@/lib/pricing";

export const Route = createFileRoute("/product/$slug")({
  loader: ({ params }) => {
    const p = getProduct(params.slug);
    if (!p) throw notFound();
    return { slug: p.slug, name: p.name, description: p.description };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: loaderData ? `${loaderData.name} — JAIN'S PRAKRUTIK` : "Product — JAIN'S PRAKRUTIK" },
      { name: "description", content: loaderData?.description ?? "Natural products from JAIN'S PRAKRUTIK." },
      { property: "og:title", content: loaderData?.name ?? "JAIN'S PRAKRUTIK" },
      { property: "og:description", content: loaderData?.description ?? "Natural products from JAIN'S PRAKRUTIK." },
      { property: "og:type", content: "product" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProductPage,
});

function ProductPage() {
  const { slug } = Route.useLoaderData();
  const p = getProduct(slug)!;
  const cat = getCategory(p.category);
  const { add } = useCart();
  const navigate = useNavigate();

  // Variant & size management
  const variants: ProductVariant[] =
    p.variants && p.variants.length > 0
      ? p.variants
      : [{ size: p.size, price: p.price, mrp: p.mrp, packOf: p.packOf }];

  const [selectedVariant, setSelectedVariant] = useState<ProductVariant>(variants[0]);
  const [qty, setQty] = useState(1);
  const [img, setImg] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [offersOpen, setOffersOpen] = useState(false);
  const [returnOpen, setReturnOpen] = useState(false);

  const activePrice = selectedVariant.price;
  const activeMrp = selectedVariant.mrp;
  const activeSize = selectedVariant.size;
  const activePackOf = selectedVariant.packOf ?? p.packOf ?? 1;

  const off = discountPercent(activePrice, activeMrp);
  // Promotional offer calculation (e.g. checkout discount equivalent)
  const promoLowestPrice = Math.max(1, Math.round(activePrice * 0.85));

  const related = products.filter((x) => x.category === p.category && x.slug !== p.slug).slice(0, 4);

  const productInfoItems = [
    { label: "Ideal For", value: p.idealFor ?? "Nasal Care, Seasonal Discomfort; Daily Use" },
    { label: "Country Of Origin", value: p.countryOfOrigin ?? "India" },
    { label: "Brand Name", value: p.brandName ?? "Jains Prakrutik" },
    { label: "Ingredients", value: p.ingredients ?? "Ayurvedic Herbal Oil (As Per Label)" },
    { label: "Product Type", value: p.productType ?? "Nasya Nasal Drops (Ayurvedic)" },
    { label: "FSSAI No", value: p.fssaiNo ?? "21520043000048" },
    { label: "Pack Of", value: String(activePackOf) },
  ];

  const defaultDescriptionPoints = [
    { title: "Product Design", content: `${p.name} is presented in a compact container with a secure cap designed for controlled dispensing.` },
    { title: "User Experience", content: "Formulated for effortless, measured daily wellness application." },
    { title: "Premium Quality", content: "Crafted with authentic traditional methods, keeping all natural herbals and essential actives intact." },
    { title: "Variety & Options", content: `Available in ${activeSize} pack size for individual or family use.` },
    { title: "Lifestyle Essential", content: p.description },
  ];

  const displayPoints =
    p.descriptionPoints && p.descriptionPoints.length > 0
      ? p.descriptionPoints
      : defaultDescriptionPoints;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 md:px-8 pb-20 md:pb-8">
      {/* Breadcrumb Navigation */}
      <nav className="mb-6 text-xs text-muted-foreground">
        <Link to="/" className="hover:text-primary">Home</Link> /{" "}
        {cat && <Link to="/collection/$slug" params={{ slug: cat.slug }} className="hover:text-primary">{cat.short}</Link>} /{" "}
        <span className="text-foreground">{p.name}</span>
      </nav>

      <div className="grid gap-8 lg:gap-12 md:grid-cols-2" key={p.slug}>
        {/* Product Images Gallery */}
        <div>
          <div className="aspect-square overflow-hidden rounded-2xl bg-muted border">
            <img src={p.images[img] ?? p.images[0]} alt={p.name} className="size-full object-cover" />
          </div>
          {p.images.length > 1 && (
            <div className="mt-3 flex gap-2.5 sm:gap-3 overflow-x-auto no-scrollbar pb-1">
              {p.images.map((src, i) => (
                <button
                  key={i}
                  onClick={() => setImg(i)}
                  aria-label={`Image ${i + 1}`}
                  className={`size-16 sm:size-20 shrink-0 overflow-hidden rounded-lg border-2 transition cursor-pointer ${
                    i === img ? "border-primary" : "border-transparent opacity-70 hover:opacity-100"
                  }`}
                >
                  <img src={src} alt="" className="size-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Details & Actions */}
        <div className="flex flex-col">
          <h1 className="font-display text-2xl sm:text-3xl leading-snug">{p.name}</h1>

          {/* Pricing Row */}
          <div className="mt-3 sm:mt-4 flex flex-wrap items-baseline gap-2.5 sm:gap-3">
            <span className="text-2xl sm:text-3xl font-bold">{formatINR(activePrice)}</span>
            {off > 0 && <span className="text-base sm:text-lg text-muted-foreground line-through">{formatINR(activeMrp!)}</span>}
            {off > 0 && <span className="rounded-full bg-sale px-2.5 py-0.5 text-xs font-bold text-primary-foreground">{off}% OFF</span>}
          </div>

          {/* Top Promotional Discount Coupon Banner */}
          <div
            onClick={() => setOffersOpen(true)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") setOffersOpen(true); }}
            className="mt-3 sm:mt-4 border border-dashed border-emerald-600 bg-emerald-50/70 hover:bg-emerald-50 text-emerald-800 rounded-lg p-3 text-xs sm:text-sm font-medium flex items-center justify-between cursor-pointer transition"
          >
            <div className="flex items-center gap-2">
              <Ticket className="size-4 text-emerald-600 shrink-0" />
              <span>Get this as low as {formatINR(promoLowestPrice)}</span>
            </div>
            <ChevronRight className="size-4 text-emerald-600 shrink-0" />
          </div>

          {/* Final Price Line */}
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground mt-2">
            <Info className="size-3.5 shrink-0" />
            <span>Final Price inclusive of all taxes</span>
          </div>

          {/* Features / Trust Block (Card with 3 columns + bottom delivery bar) */}
          <div className="mt-4 rounded-xl bg-muted/40 border overflow-hidden">
            <div className="grid grid-cols-3 py-3 sm:py-4 px-1 sm:px-2 text-center">
              <div className="flex flex-col items-center justify-center gap-1.5 sm:gap-2">
                <div className="size-9 sm:size-10 rounded-full bg-background border flex items-center justify-center shadow-xs">
                  <span className="text-xs sm:text-sm font-bold text-foreground">₹</span>
                </div>
                <span className="text-[11px] sm:text-xs font-medium text-foreground">Cash on Delivery</span>
              </div>
              <div className="flex flex-col items-center justify-center gap-1.5 sm:gap-2">
                <div className="size-9 sm:size-10 rounded-full bg-background border flex items-center justify-center shadow-xs">
                  <RotateCcw className="size-3.5 sm:size-4 text-foreground" />
                </div>
                <button
                  onClick={() => setReturnOpen(true)}
                  className="text-[11px] sm:text-xs font-semibold text-foreground underline hover:text-primary cursor-pointer"
                >
                  Easy 5 days return
                </button>
              </div>
              <div className="flex flex-col items-center justify-center gap-1.5 sm:gap-2">
                <div className="size-9 sm:size-10 rounded-full bg-background border flex items-center justify-center shadow-xs">
                  <Truck className="size-3.5 sm:size-4 text-foreground" />
                </div>
                <span className="text-[11px] sm:text-xs font-medium text-foreground">Free Delivery</span>
              </div>
            </div>
            <div className="bg-muted/80 py-2 sm:py-2.5 text-center text-[11px] sm:text-xs font-medium text-foreground/80 border-t">
              Get it delivered in {p.deliveryDays ?? "3-6 days"}
            </div>
          </div>

          {/* Action Buttons: Add To Bag & Buy Now */}
          <div className="mt-5 grid grid-cols-2 gap-2.5 sm:gap-3">
            <Button
              variant="outline"
              className="h-11 sm:h-12 border-primary text-primary hover:bg-primary/5 hover:text-primary font-bold text-xs sm:text-sm rounded-lg flex items-center justify-center gap-1.5 sm:gap-2 transition active:scale-95 touch-manipulation cursor-pointer"
              onClick={() => {
                add(p.slug, qty, activeSize, activePrice, activeMrp);
                toast.success("Added to bag", { description: `${qty} × ${p.name} (${activeSize})` });
              }}
            >
              <span>Add To Bag</span>
              <ShoppingBag className="size-4" />
            </Button>
            <Button
              className="h-11 sm:h-12 bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-xs sm:text-sm rounded-lg transition shadow-xs active:scale-95 touch-manipulation cursor-pointer"
              onClick={() => {
                add(p.slug, qty, activeSize, activePrice, activeMrp);
                navigate({ to: "/checkout" });
              }}
            >
              Buy Now
            </Button>
          </div>

          {/* Size Selector Box */}
          <div className="mt-5 sm:mt-6 rounded-xl border bg-card p-4 sm:p-5">
            <h3 className="font-bold text-xs sm:text-sm text-foreground mb-2.5 sm:mb-3">Size</h3>
            <div className="flex flex-wrap gap-2 sm:gap-2.5">
              {variants.map((v) => (
                <button
                  key={v.size}
                  onClick={() => setSelectedVariant(v)}
                  className={`flex-1 sm:flex-initial sm:w-auto min-w-[100px] sm:min-w-32 px-3 sm:px-5 py-2 sm:py-2.5 rounded-lg border text-xs sm:text-sm font-semibold transition cursor-pointer text-center ${
                    selectedVariant.size === v.size
                      ? "border-primary bg-primary/5 text-primary ring-1 ring-primary"
                      : "border-border bg-background text-foreground hover:border-primary/50"
                  }`}
                >
                  {v.size}
                </button>
              ))}
            </div>
          </div>

          {/* Product Information & Product Description Card */}
          <div className="mt-6 rounded-xl border bg-card p-5 sm:p-6 shadow-xs">
            <h3 className="font-bold text-base text-foreground mb-4">Product Information</h3>
            <div className="space-y-3.5 text-sm">
              {productInfoItems.map((item) => (
                <div key={item.label} className="flex justify-between items-start gap-4">
                  <span className="text-muted-foreground text-xs sm:text-sm">{item.label}</span>
                  <span className="font-semibold text-foreground text-right text-xs sm:text-sm">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>

            <hr className="my-6 border-border" />

            <h3 className="font-bold text-base text-foreground mb-4">Product Description</h3>

            <div className={`text-sm text-foreground/90 transition-all ${!expanded ? "max-h-56 overflow-hidden" : ""}`}>
              <ul className="space-y-3.5 list-disc pl-5">
                {displayPoints.map((dp, idx) => (
                  <li key={idx} className="leading-relaxed">
                    <strong className="font-bold text-foreground">{dp.title}: </strong>
                    <span>{dp.content}</span>
                  </li>
                ))}
              </ul>

              {p.highlights && p.highlights.length > 0 && (
                <div className="mt-4 pt-4 border-t border-border/60">
                  <ul className="space-y-2">
                    {p.highlights.map((h) => (
                      <li key={h} className="flex items-center gap-2 text-xs sm:text-sm text-foreground/85">
                        <Leaf className="size-3.5 text-primary shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="mt-4 flex justify-end">
              <button
                onClick={() => setExpanded(!expanded)}
                className="inline-flex items-center gap-1 text-xs font-semibold text-foreground hover:text-primary cursor-pointer transition"
              >
                <span>{expanded ? "Read Less" : "Read More"}</span>
                {expanded ? <ChevronUp className="size-3.5" /> : <ChevronDown className="size-3.5" />}
              </button>
            </div>
          </div>

          {/* How to use */}
          {p.howToUse && (
            <div className="mt-6 rounded-xl border bg-muted/30 p-5 text-sm">
              <h3 className="font-bold text-sm uppercase tracking-wider text-foreground mb-2">How to use</h3>
              <p className="text-muted-foreground leading-relaxed">{p.howToUse}</p>
            </div>
          )}
        </div>
      </div>

      {/* Available Offers Dialog */}
      <Dialog open={offersOpen} onOpenChange={setOffersOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 font-display text-2xl">
              <Tag className="size-5 text-primary" />
              Available Offers
            </DialogTitle>
            <DialogDescription>
              Special promotions automatically available for your order:
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-3 py-2">
            <div className="rounded-xl border bg-secondary/40 p-4 flex items-start gap-3">
              <CheckCircle className="size-5 text-primary shrink-0 mt-0.5" />
              <div>
                <h4 className="font-semibold text-sm">Extra discounts of Rs 300 at checkout</h4>
                <p className="text-xs text-muted-foreground mt-0.5">Instant discount automatically applied towards your checkout total.</p>
              </div>
            </div>
            <div className="rounded-xl border bg-secondary/40 p-4 flex items-start gap-3">
              <CheckCircle className="size-5 text-primary shrink-0 mt-0.5" />
              <div>
                <h4 className="font-semibold text-sm">Save Min 50% on all orders</h4>
                <p className="text-xs text-muted-foreground mt-0.5">Special promotional savings across our catalog collection.</p>
              </div>
            </div>
            <div className="rounded-xl border bg-secondary/40 p-4 flex items-start gap-3">
              <CheckCircle className="size-5 text-primary shrink-0 mt-0.5" />
              <div>
                <h4 className="font-semibold text-sm">Free Delivery Nationwide</h4>
                <p className="text-xs text-muted-foreground mt-0.5">Zero shipping fee on every single order across India.</p>
              </div>
            </div>
            <div className="rounded-xl border bg-secondary/40 p-4 flex items-start gap-3">
              <CheckCircle className="size-5 text-primary shrink-0 mt-0.5" />
              <div>
                <h4 className="font-semibold text-sm">Cash on Delivery Available</h4>
                <p className="text-xs text-muted-foreground mt-0.5">Pay safely with cash when your package arrives.</p>
              </div>
            </div>
          </div>
          <Button onClick={() => setOffersOpen(false)} variant="hero" className="w-full mt-2">
            Got it
          </Button>
        </DialogContent>
      </Dialog>

      {/* Return Policy Dialog */}
      <Dialog open={returnOpen} onOpenChange={setReturnOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 font-display text-2xl">
              <RotateCcw className="size-5 text-primary" />
              Easy 5 Days Return Policy
            </DialogTitle>
            <DialogDescription>
              Hassle-free return and exchange guarantee:
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-3 py-2 text-sm text-foreground/90">
            <p className="leading-relaxed">
              Returns and exchanges are applicable within 5 days of delivery for damaged, leaked, or incorrect items.
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs text-muted-foreground">
              <li>Consumable foods & cosmetic serums must have seals intact for non-defective returns.</li>
              <li>Free replacement or 100% refund for transit damages or leakage.</li>
              <li>Simply reach out via WhatsApp at +91-9322222251 or email brightsteelmumbai@yahoo.com with your Order ID and photo.</li>
            </ul>
            <div className="pt-1 text-center">
              <Link
                to="/policies/$slug"
                params={{ slug: "returns" }}
                onClick={() => setReturnOpen(false)}
                className="text-xs font-semibold text-primary underline hover:text-primary/80"
              >
                Read Complete Return & Refund Policy →
              </Link>
            </div>
          </div>
          <Button onClick={() => setReturnOpen(false)} variant="hero" className="w-full mt-2">
            Close
          </Button>
        </DialogContent>
      </Dialog>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="mt-16 sm:mt-24">
          <h2 className="mb-6 sm:mb-8 font-display text-2xl sm:text-3xl">You may also like</h2>
          <div className="grid grid-cols-2 gap-3 sm:gap-4 gap-y-8 sm:gap-y-10 md:grid-cols-4 md:gap-x-6">
            {related.map((r) => <ProductCard key={r.slug} product={r} />)}
          </div>
        </section>
      )}

      {/* Mobile Sticky Action Bar */}
      <div className="fixed bottom-0 inset-x-0 z-30 flex items-center justify-between gap-3 border-t bg-background/95 px-4 py-3 backdrop-blur-md md:hidden shadow-lg">
        <div className="flex flex-col">
          <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">Price</span>
          <span className="text-base font-bold text-foreground leading-none mt-0.5">{formatINR(activePrice)}</span>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            className="h-10 border-primary text-primary hover:bg-primary/5 text-xs font-bold px-3 gap-1.5 rounded-lg active:scale-95 touch-manipulation"
            onClick={() => {
              add(p.slug, qty, activeSize, activePrice, activeMrp);
              toast.success("Added to bag", { description: `${qty} × ${p.name} (${activeSize})` });
            }}
          >
            <ShoppingBag className="size-3.5" />
            <span>Add</span>
          </Button>
          <Button
            size="sm"
            className="h-10 bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-bold px-4 rounded-lg active:scale-95 touch-manipulation shadow-xs"
            onClick={() => {
              add(p.slug, qty, activeSize, activePrice, activeMrp);
              navigate({ to: "/checkout" });
            }}
          >
            Buy Now
          </Button>
        </div>
      </div>
    </div>
  );
}
