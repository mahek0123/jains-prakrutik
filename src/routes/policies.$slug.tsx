import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import {
  ShieldCheck,
  Truck,
  RotateCcw,
  FileText,
  CreditCard,
  Sparkles,
  XCircle,
  HelpCircle,
  Printer,
  Mail,
  Phone,
  MessageCircle,
  ChevronRight,
  MapPin,
  Clock,
} from "lucide-react";
import { policies, CONTACT_INFO, BRAND } from "@/data/catalog";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/policies/$slug")({
  loader: ({ params }) => {
    const p = policies[params.slug];
    if (!p) throw notFound();
    return { slug: params.slug, title: p.title, subtitle: p.subtitle, intro: p.intro };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.title ?? "Policy"} — JAIN'S PRAKRUTIK` },
      {
        name: "description",
        content:
          loaderData?.intro ?? `${loaderData?.title ?? "Store policy"} for JAIN'S PRAKRUTIK natural products.`,
      },
      { property: "og:title", content: `${loaderData?.title ?? "Policy"} — JAIN'S PRAKRUTIK` },
      {
        property: "og:description",
        content:
          loaderData?.intro ?? "Natural A2 Gir cow ghee, cold-pressed oils & wellness products from JAIN'S PRAKRUTIK.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: PolicyPage,
});

const policyNavList = [
  { slug: "shipping", label: "Shipping & Delivery", icon: Truck },
  { slug: "returns", label: "Returns & Refunds", icon: RotateCcw },
  { slug: "cancellation", label: "Order Cancellation", icon: XCircle },
  { slug: "payment", label: "Payment & Billing", icon: CreditCard },
  { slug: "quality", label: "Purity & Jain Guarantee", icon: Sparkles },
  { slug: "privacy", label: "Privacy Policy", icon: ShieldCheck },
  { slug: "terms", label: "Terms of Service", icon: FileText },
  { slug: "grievance", label: "Grievance Redressal", icon: HelpCircle },
];

function PolicyPage() {
  const { slug } = Route.useLoaderData();
  const p = policies[slug]!;
  const currentSlug = p.slug || slug;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:py-12 md:px-8">
      {/* Breadcrumb Navigation */}
      <nav className="mb-6 flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
        <Link to="/" className="hover:text-primary transition-colors">
          Home
        </Link>
        <span>/</span>
        <span className="text-muted-foreground">Legal & Policies</span>
        <span>/</span>
        <span className="font-semibold text-foreground">{p.title}</span>
      </nav>

      {/* Mobile Policy Selector Scrollable Chips */}
      <div className="lg:hidden mb-8">
        <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground mb-2.5">
          Browse All Policies
        </p>
        <div className="flex overflow-x-auto no-scrollbar gap-2 pb-2 -mx-4 px-4">
          {policyNavList.map((item) => {
            const isActive = currentSlug === item.slug;
            const Icon = item.icon;
            return (
              <Link
                key={item.slug}
                to="/policies/$slug"
                params={{ slug: item.slug }}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap border transition shrink-0 ${
                  isActive
                    ? "bg-primary text-primary-foreground border-primary shadow-2xs"
                    : "bg-card text-foreground/80 hover:bg-muted border-border"
                }`}
              >
                <Icon className="size-3.5" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>
      </div>

      <div className="grid gap-10 lg:grid-cols-[260px_1fr]">
        {/* Desktop Sticky Policy Sidebar Navigation */}
        <aside className="hidden lg:block">
          <div className="sticky top-24 rounded-2xl border bg-card p-5 shadow-2xs space-y-4">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-primary">
                Customer Policies
              </p>
              <h2 className="mt-1 font-display text-lg font-bold text-foreground">
                Policy Directory
              </h2>
            </div>

            <nav className="space-y-1">
              {policyNavList.map((item) => {
                const isActive = currentSlug === item.slug;
                const Icon = item.icon;
                return (
                  <Link
                    key={item.slug}
                    to="/policies/$slug"
                    params={{ slug: item.slug }}
                    className={`flex items-center justify-between rounded-xl px-3 py-2.5 text-xs font-semibold transition ${
                      isActive
                        ? "bg-primary text-primary-foreground shadow-xs"
                        : "text-foreground/80 hover:bg-muted hover:text-foreground"
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <Icon className="size-4 shrink-0" />
                      <span>{item.label}</span>
                    </div>
                    <ChevronRight className={`size-3.5 ${isActive ? "text-primary-foreground" : "text-muted-foreground/50"}`} />
                  </Link>
                );
              })}
            </nav>

            <div className="border-t pt-4 space-y-2 text-xs text-muted-foreground">
              <p className="font-semibold text-foreground">Need Clarification?</p>
              <p className="text-[11px] leading-relaxed">
                Our support team is available 6 days a week to answer any policy queries.
              </p>
              <a
                href={`https://wa.me/${CONTACT_INFO.phoneRaw.replace(/[^0-9]/g, "")}?text=Hi%20JAIN%27S%20PRAKRUTIK%2C%20I%20have%20a%20policy%20question.`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 hover:underline"
              >
                <MessageCircle className="size-3.5" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        </aside>

        {/* Policy Document Content */}
        <article className="rounded-2xl border bg-card p-6 sm:p-10 shadow-xs space-y-8">
          {/* Header */}
          <div className="border-b pb-6 sm:pb-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                {p.badge && (
                  <span className="rounded-full bg-primary/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-primary border border-primary/20">
                    {p.badge}
                  </span>
                )}
                <span className="text-xs text-muted-foreground">
                  Updated: {p.lastUpdated || "November 2026"}
                </span>
              </div>
              <button
                type="button"
                onClick={() => window.print()}
                className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-foreground py-1 px-2 rounded-lg hover:bg-muted transition cursor-pointer"
              >
                <Printer className="size-3.5" />
                <span>Print Document</span>
              </button>
            </div>

            <h1 className="mt-4 font-display text-2xl sm:text-4xl text-foreground font-semibold leading-tight">
              {p.title}
            </h1>
            {p.subtitle && (
              <p className="mt-2.5 text-sm sm:text-base text-primary font-medium leading-relaxed">
                {p.subtitle}
              </p>
            )}
            {p.intro && (
              <p className="mt-4 text-xs sm:text-sm text-foreground/80 leading-relaxed bg-secondary/50 p-4 rounded-xl border border-border/70">
                {p.intro}
              </p>
            )}
          </div>

          {/* Structured Sections */}
          {p.sections && p.sections.length > 0 ? (
            <div className="space-y-8 text-foreground/90">
              {p.sections.map((sec, idx) => (
                <section key={idx} className="space-y-3">
                  <h2 className="font-display text-lg sm:text-xl font-bold text-foreground tracking-tight">
                    {sec.heading}
                  </h2>
                  <div className="space-y-2.5 text-xs sm:text-sm leading-relaxed text-foreground/85">
                    {sec.content.map((para, pIdx) => (
                      <p key={pIdx}>{para}</p>
                    ))}
                  </div>
                  {sec.list && sec.list.length > 0 && (
                    <ul className="mt-3 space-y-2 pl-2 text-xs sm:text-sm">
                      {sec.list.map((item, lIdx) => (
                        <li key={lIdx} className="flex items-start gap-2.5 leading-relaxed">
                          <span className="size-1.5 rounded-full bg-primary mt-2 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </div>
          ) : (
            /* Fallback to simple body paragraphs */
            <div className="space-y-5 text-xs sm:text-sm leading-relaxed text-foreground/85">
              {p.body?.map((b, i) => (
                <p key={i}>{b}</p>
              ))}
            </div>
          )}

          {/* Official Verification & Support Card */}
          <div className="mt-10 rounded-2xl border bg-muted/40 p-5 sm:p-6 space-y-4">
            <div className="flex items-center gap-2.5 text-foreground font-semibold text-sm">
              <ShieldCheck className="size-5 text-primary" />
              <span>Official Policy Guarantee — {BRAND}</span>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Every shipment is backed by our direct customer assurance from Mumbai. For questions regarding this policy, order cancellation, returns, or courier escalation, please reach out to our team:
            </p>

            <div className="grid gap-3 sm:grid-cols-2 text-xs pt-1">
              <div className="flex items-start gap-2 text-muted-foreground">
                <MapPin className="size-4 shrink-0 text-turmeric mt-0.5" />
                <span>{CONTACT_INFO.address}</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Mail className="size-4 shrink-0 text-turmeric" />
                <a href={`mailto:${CONTACT_INFO.email}`} className="text-foreground hover:text-primary font-medium">
                  {CONTACT_INFO.email}
                </a>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Phone className="size-4 shrink-0 text-turmeric" />
                <a href={`tel:${CONTACT_INFO.phoneRaw}`} className="text-foreground hover:text-primary font-medium">
                  {CONTACT_INFO.phone}
                </a>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Clock className="size-4 shrink-0 text-turmeric" />
                <span>Operating Hours: {CONTACT_INFO.hours}</span>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap gap-3">
              <Button asChild variant="hero" size="sm" className="gap-2">
                <a
                  href={`https://wa.me/${CONTACT_INFO.phoneRaw.replace(/[^0-9]/g, "")}?text=Hi%20JAIN%27S%20PRAKRUTIK%2C%20I%20have%20an%20inquiry%20regarding%20${encodeURIComponent(p.title)}.`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="size-4" />
                  <span>WhatsApp Support</span>
                </a>
              </Button>
              <Button asChild variant="outline" size="sm">
                <Link to="/contact">Contact Support Page</Link>
              </Button>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}
