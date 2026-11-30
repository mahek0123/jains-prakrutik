import { createFileRoute } from "@tanstack/react-router";
import { Mail, MessageCircle, Clock, MapPin, Phone, Loader2, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { CONTACT_INFO } from "@/data/catalog";
import { submitContactInquiryServerFn } from "@/api/actions";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Us — JAIN'S PRAKRUTIK" },
      { name: "description", content: "Questions about an order or a product? Get in touch with JAIN'S PRAKRUTIK." },
      { property: "og:title", content: "Contact Us — JAIN'S PRAKRUTIK" },
      { property: "og:description", content: "Questions about an order or a product? Get in touch with JAIN'S PRAKRUTIK." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ContactPage,
});

const field = "w-full rounded-lg border bg-card px-4 py-3 text-base sm:text-sm outline-none focus:ring-2 focus:ring-ring transition";

function ContactPage() {
  const [response, setResponse] = useState<{ ticketId: string; message: string } | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  return (
    <div className="mx-auto grid max-w-6xl gap-12 px-4 py-12 md:grid-cols-2 md:px-8">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-primary">Get In Touch</p>
        <h1 className="mt-2 font-display text-4xl md:text-5xl">We'd love to hear from you</h1>
        <p className="mt-4 text-muted-foreground leading-relaxed">
          Questions about an order, a product, bulk buying, or traditional wellness rituals — reach out to us anytime.
        </p>
        
        <ul className="mt-8 space-y-5 text-sm">
          <li className="flex items-start gap-3">
            <MapPin className="size-5 shrink-0 text-primary mt-0.5" />
            <div>
              <span className="font-semibold block text-foreground">Address</span>
              <span className="text-muted-foreground">{CONTACT_INFO.address}</span>
            </div>
          </li>
          <li className="flex items-center gap-3">
            <Phone className="size-5 shrink-0 text-primary" />
            <div>
              <span className="font-semibold block text-foreground">Phone Support</span>
              <a href={`tel:${CONTACT_INFO.phoneRaw}`} className="text-muted-foreground hover:text-primary">
                {CONTACT_INFO.phone}
              </a>
            </div>
          </li>
          <li className="flex items-center gap-3">
            <MessageCircle className="size-5 shrink-0 text-primary" />
            <div>
              <span className="font-semibold block text-foreground">WhatsApp Support</span>
              <a
                href={`https://wa.me/${CONTACT_INFO.phoneRaw.replace(/[^0-9]/g, "")}?text=Hi%20JAIN%27S%20PRAKRUTIK%2C%20I%20have%20an%20inquiry.`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary underline"
              >
                Chat with our support team (24/7)
              </a>
            </div>
          </li>
          <li className="flex items-center gap-3">
            <Mail className="size-5 shrink-0 text-primary" />
            <div>
              <span className="font-semibold block text-foreground">Email</span>
              <a href={`mailto:${CONTACT_INFO.email}`} className="text-muted-foreground hover:text-primary">
                {CONTACT_INFO.email}
              </a>
            </div>
          </li>
          <li className="flex items-center gap-3">
            <Clock className="size-5 shrink-0 text-primary" />
            <div>
              <span className="font-semibold block text-foreground">Availability</span>
              <span className="text-muted-foreground">{CONTACT_INFO.hours}</span>
            </div>
          </li>
        </ul>
      </div>

      {response ? (
        <div className="rounded-2xl bg-secondary p-10 text-center border animate-in zoom-in space-y-3">
          <CheckCircle2 className="size-14 text-primary mx-auto" />
          <h2 className="font-display text-3xl text-primary">Inquiry Submitted!</h2>
          <p className="text-sm font-semibold text-foreground">
            Support Ticket: <span className="font-mono bg-background px-2.5 py-1 rounded border">{response.ticketId}</span>
          </p>
          <p className="text-sm text-muted-foreground max-w-sm mx-auto">
            {response.message}
          </p>
          <Button variant="outline" className="mt-4" onClick={() => setResponse(null)}>
            Send Another Message
          </Button>
        </div>
      ) : (
        <form
          className="space-y-4 rounded-2xl bg-secondary p-8 border shadow-xs"
          onSubmit={async (e) => {
            e.preventDefault();
            setIsSubmitting(true);
            const data = new FormData(e.currentTarget);
            try {
              const res = await submitContactInquiryServerFn({
                data: {
                  name: String(data.get("name") || ""),
                  phone: String(data.get("phone") || ""),
                  email: String(data.get("email") || "") || undefined,
                  message: String(data.get("message") || ""),
                },
              });
              if (res.success) {
                setResponse({ ticketId: res.ticketId, message: res.message });
                toast.success("Inquiry received!", { description: `Ticket #${res.ticketId}` });
              }
            } catch (err: unknown) {
              toast.error(err instanceof Error ? err.message : "Failed to send message.");
            } finally {
              setIsSubmitting(false);
            }
          }}
        >
          <h2 className="font-display text-2xl mb-2">Send us a message</h2>
          <input required name="name" placeholder="Your full name" className={field} />
          <input
            required
            name="phone"
            type="tel"
            placeholder="Mobile number (10 digits)"
            pattern="[0-9]{10}"
            title="10-digit mobile number"
            className={field}
          />
          <input name="email" type="email" placeholder="Email address (optional)" className={field} />
          <textarea required name="message" rows={4} placeholder="How can we help you today?" className={field} />
          <Button type="submit" variant="hero" size="lg" disabled={isSubmitting} className="w-full">
            {isSubmitting ? (
              <span className="flex items-center gap-2">
                <Loader2 className="size-4 animate-spin" /> Sending...
              </span>
            ) : (
              "Send Message"
            )}
          </Button>
        </form>
      )}
    </div>
  );
}
