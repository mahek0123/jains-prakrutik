import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Star, MessageSquarePlus, CheckCircle, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { products, reviews as initialReviews } from "@/data/catalog";
import { submitReviewServerFn } from "@/api/actions";

export const Route = createFileRoute("/reviews")({
  head: () => ({
    meta: [
      { title: "Customer Reviews — JAIN'S PRAKRUTIK" },
      { name: "description", content: "What our customers say about our pure A2 ghee, wood-pressed oils and wellness products." },
      { property: "og:title", content: "Customer Reviews — JAIN'S PRAKRUTIK" },
      { property: "og:description", content: "What our customers say about our pure A2 ghee, wood-pressed oils and wellness products." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ReviewsPage,
});

function ReviewsPage() {
  const [reviewList, setReviewList] = useState(initialReviews);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [rating, setRating] = useState(5);
  const [isSubmitting, setIsSubmitting] = useState(false);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 md:px-8">
      <div className="text-center max-w-2xl mx-auto space-y-4">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-primary">Customer Testimonials</p>
        <h1 className="font-display text-3xl sm:text-4xl md:text-5xl">From our customers</h1>
        <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed">
          Real feedback from families across India who bring our slow-crafted bilona ghee, ghani-pressed oils, and ayurvedic remedies into their homes.
        </p>
        <div className="pt-2">
          <Button variant="hero" onClick={() => setDialogOpen(true)} className="gap-2">
            <MessageSquarePlus className="size-4" />
            Write a Review
          </Button>
        </div>
      </div>

      {reviewList.length === 0 ? (
        <div className="mt-12 rounded-2xl border border-dashed bg-card/50 p-12 text-center text-muted-foreground max-w-lg mx-auto">
          <p className="text-base font-medium text-foreground">No customer reviews yet.</p>
          <p className="mt-2 text-xs leading-relaxed">
            Be the first verified customer to share your thoughts on our authentic bilona ghee, wood-pressed oils, or ayurvedic products!
          </p>
          <div className="pt-4">
            <Button variant="outline" onClick={() => setDialogOpen(true)} className="gap-2">
              <MessageSquarePlus className="size-4" /> Write First Review
            </Button>
          </div>
        </div>
      ) : (
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {reviewList.map((r, idx) => (
            <figure key={`${r.name}-${idx}`} className="rounded-2xl border bg-card p-6 shadow-xs flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-1 text-turmeric">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="size-4 fill-turmeric text-turmeric" />
                  ))}
                </div>
                <blockquote className="mt-4 text-sm leading-relaxed text-foreground/90 font-serif italic">
                  “{r.text}”
                </blockquote>
              </div>
              <figcaption className="mt-6 border-t pt-3 flex items-center justify-between text-xs text-muted-foreground">
                <div>
                  <span className="font-semibold text-foreground block">{r.name}</span>
                  <span className="text-[11px]">{r.product}</span>
                </div>
                <div className="text-right">
                  <span className="text-[11px] block">{r.date}</span>
                  <span className="text-[10px] text-emerald-700 font-medium inline-flex items-center gap-0.5">
                    <CheckCircle className="size-3" /> Verified
                  </span>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      )}

      {/* Write a Review Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="font-display text-2xl">Share Your Experience</DialogTitle>
            <DialogDescription>
              We'd love to hear how our natural products fit into your everyday life.
            </DialogDescription>
          </DialogHeader>

          <form
            className="space-y-4 py-2"
            onSubmit={async (e) => {
              e.preventDefault();
              setIsSubmitting(true);
              const data = new FormData(e.currentTarget);
              try {
                const res = await submitReviewServerFn({
                  data: {
                    name: String(data.get("name") || ""),
                    product: String(data.get("product") || ""),
                    phone: String(data.get("phone") || "") || undefined,
                    rating,
                    text: String(data.get("text") || ""),
                  },
                });

                if (res.success && res.review) {
                  setReviewList([res.review, ...reviewList]);
                  toast.success(res.message);
                  setDialogOpen(false);
                }
              } catch (err: unknown) {
                toast.error(err instanceof Error ? err.message : "Failed to submit review.");
              } finally {
                setIsSubmitting(false);
              }
            }}
          >
            <div>
              <label className="text-xs font-semibold text-foreground block mb-1.5">Rating</label>
              <div className="flex gap-1.5">
                {[1, 2, 3, 4, 5].map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setRating(s)}
                    className="p-1 cursor-pointer transition hover:scale-110"
                  >
                    <Star
                      className={`size-6 ${
                        s <= rating ? "fill-turmeric text-turmeric" : "text-muted-foreground/40"
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-foreground block mb-1.5">Product</label>
              <select
                name="product"
                className="w-full h-11 rounded-lg border bg-card px-3 text-sm outline-none focus:ring-1 focus:ring-primary"
              >
                {products.map((p) => (
                  <option key={p.slug} value={p.name}>
                    {p.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-foreground block mb-1.5">Your Name</label>
              <input
                required
                name="name"
                placeholder="e.g. Radhika M."
                className="w-full h-11 rounded-lg border bg-card px-4 text-sm outline-none focus:ring-1 focus:ring-primary"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-foreground block mb-1.5">Mobile Number (Optional)</label>
              <input
                name="phone"
                type="tel"
                placeholder="10-digit phone to verify your purchase"
                className="w-full h-11 rounded-lg border bg-card px-4 text-sm outline-none focus:ring-1 focus:ring-primary"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-foreground block mb-1.5">Your Review</label>
              <textarea
                required
                name="text"
                rows={4}
                placeholder="How was the texture, aroma, or quality?"
                className="w-full rounded-lg border bg-card p-3 text-sm outline-none focus:ring-1 focus:ring-primary"
              />
            </div>

            <Button type="submit" variant="hero" disabled={isSubmitting} className="w-full mt-2">
              {isSubmitting ? (
                <span className="flex items-center gap-2">
                  <Loader2 className="size-4 animate-spin" /> Publishing...
                </span>
              ) : (
                "Publish Review"
              )}
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
