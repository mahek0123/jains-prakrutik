import { createFileRoute, Link } from "@tanstack/react-router";
import heroGhee from "@/assets/shop/hero-ghee.jpg";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us — JAIN'S PRAKRUTIK" },
      { name: "description", content: "Jain's Prakrutik is your trusted destination for pure, natural wellness products that nourish from within." },
      { property: "og:title", content: "About Us — JAIN'S PRAKRUTIK" },
      { property: "og:description", content: "Jain's Prakrutik is your trusted destination for pure, natural wellness products that nourish from within." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

const values = [
  { t: "Slow over fast", d: "Ghee is churned the bilona way and oils are pressed in a wooden ghani — preserving vital nutrients, flavours, and authentic goodness." },
  { t: "Nothing to hide", d: "Transparent practices and short ingredient lists you can read. No artificial colours, no chemicals, and no shortcuts." },
  { t: "Made for Jain kitchens", d: "Our premixes, snacks, and foods strictly skip onion and garlic so every health-conscious family can enjoy them without hesitation." },
];

function AboutPage() {
  return (
    <div>
      <section className="relative h-[50vh] min-h-80 overflow-hidden">
        <img src={heroGhee} alt="Jain's Prakrutik" className="absolute inset-0 size-full object-cover" />
        <div className="absolute inset-0 bg-hero-fade" />
        <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-center px-4 md:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-primary">About Us</p>
          <h1 className="mt-2 sm:mt-3 max-w-2xl font-display text-3xl sm:text-4xl md:text-6xl">About Jain's Prakrutik</h1>
          <p className="mt-2 text-xs sm:text-sm italic text-muted-foreground tracking-wide">Nature's Purity, Your Wellness.</p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-10 sm:py-16 text-sm sm:text-base md:text-lg leading-relaxed text-foreground/90 md:px-8 space-y-5 sm:space-y-6">
        <p>
          <strong>Jain's Prakrutik</strong> is your trusted destination for pure, natural wellness products that nourish from within. From cold-pressed oils like almond, coconut, and sesame to wholesome gravies, chutneys, nutritional supplements, and hair care essentials, we bring nature's finest ingredients straight to your home. Every product is crafted with care to support your journey toward holistic health and natural beauty.
        </p>
        <p>
          We cater to health-conscious families, wellness enthusiasts, and anyone seeking authentic, chemical-free alternatives for their daily needs. Whether you're looking to enhance your cooking with pure oils and spices, nourish your hair with natural serums, or boost your nutrition with our supplements and soups, Jain's Prakrutik is here for you. Our products are designed for those who refuse to compromise on quality and purity.
        </p>
        <p>
          At Jain's Prakrutik, we believe that true wellness begins with what we put in and on our bodies. We are committed to sourcing the finest natural ingredients, preserving their goodness through traditional methods, and delivering products that honor both your health and the environment. Our promise is simple: pure products, transparent practices, and a healthier tomorrow for you and your loved ones.
        </p>
        <div className="rounded-xl border-l-4 border-primary bg-secondary/50 p-6 italic font-display text-xl text-primary">
          “Jain's Prakrutik — Nature's Purity, Your Wellness.”
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-6 px-4 md:grid-cols-3 md:px-8">
        {values.map((v) => (
          <div key={v.t} className="rounded-2xl bg-secondary p-8 border">
            <h2 className="font-display text-2xl">{v.t}</h2>
            <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{v.d}</p>
          </div>
        ))}
      </section>

      <div className="mt-16 text-center">
        <Button asChild variant="hero" size="lg">
          <Link to="/collection/$slug" params={{ slug: "all-products" }}>Shop all products</Link>
        </Button>
      </div>
    </div>
  );
}
