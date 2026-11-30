import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { policies } from "@/data/catalog";

export const Route = createFileRoute("/policies/$slug")({
  loader: ({ params }) => {
    const p = policies[params.slug];
    if (!p) throw notFound();
    return { slug: params.slug, title: p.title };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.title ?? "Policy"} — JAIN'S PRAKRUTIK` },
      { name: "description", content: `${loaderData?.title ?? "Store policy"} for JAIN'S PRAKRUTIK.` },
      { property: "og:title", content: `${loaderData?.title ?? "Policy"} — JAIN'S PRAKRUTIK` },
      { property: "og:description", content: `${loaderData?.title ?? "Store policy"} for JAIN'S PRAKRUTIK.` },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: PolicyPage,
});

function PolicyPage() {
  const { slug } = Route.useLoaderData();
  const p = policies[slug]!;
  return (
    <article className="mx-auto max-w-4xl px-4 py-10 sm:py-16 md:px-8">
      <nav className="mb-6 text-xs text-muted-foreground">
        <Link to="/" className="hover:text-primary">Home</Link> /{" "}
        <span className="text-foreground">{p.title}</span>
      </nav>
      <h1 className="font-display text-3xl sm:text-4xl md:text-5xl">{p.title}</h1>
      {p.subtitle && (
        <p className="mt-2 text-base text-primary font-medium">{p.subtitle}</p>
      )}
      <div className="mt-8 space-y-6 leading-relaxed text-foreground/85 border-t pt-8">
        {p.body.map((b, i) => (
          <p key={i} className="text-base leading-relaxed">
            {b}
          </p>
        ))}
      </div>
    </article>
  );
}
