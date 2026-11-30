import { Link } from "@tanstack/react-router";
import { Mail, MapPin, Phone, Clock, MessageCircle } from "lucide-react";
import { BRAND, categories, CONTACT_INFO } from "@/data/catalog";

export function SiteFooter() {
  return (
    <footer className="mt-20 sm:mt-24 bg-leaf text-leaf-foreground">
      <div className="mx-auto grid max-w-7xl gap-8 sm:gap-10 px-4 py-12 sm:py-16 grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 md:px-8">
        {/* Brand & Address Column */}
        <div className="sm:col-span-2 lg:col-span-5 space-y-4">
          <p className="font-display text-2xl sm:text-3xl italic">{BRAND}</p>
          <p className="text-xs sm:text-sm opacity-90 leading-relaxed max-w-md">{CONTACT_INFO.blurb}</p>
          
          <div className="pt-2 space-y-3 text-xs opacity-85">
            <div className="flex items-start gap-2.5">
              <MapPin className="size-4 shrink-0 mt-0.5 text-turmeric" />
              <span className="leading-relaxed">{CONTACT_INFO.address}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Mail className="size-4 shrink-0 text-turmeric" />
              <a href={`mailto:${CONTACT_INFO.email}`} className="hover:underline break-all">
                {CONTACT_INFO.email}
              </a>
            </div>
            <div className="flex items-center gap-2.5">
              <Phone className="size-4 shrink-0 text-turmeric" />
              <a href={`tel:${CONTACT_INFO.phoneRaw}`} className="hover:underline">
                {CONTACT_INFO.phone}
              </a>
            </div>
            <div className="flex items-center gap-2.5">
              <Clock className="size-4 shrink-0 text-turmeric" />
              <span>Support: {CONTACT_INFO.hours}</span>
            </div>
          </div>
        </div>

        {/* Shop Column */}
        <div className="sm:col-span-1 lg:col-span-3">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-turmeric">Shop</p>
          <ul className="space-y-2.5 text-xs sm:text-sm">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link to="/collection/$slug" params={{ slug: c.slug }} className="opacity-80 hover:opacity-100 hover:underline block py-0.5">
                  {c.name}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/collection/$slug" params={{ slug: "all-products" }} className="opacity-80 hover:opacity-100 hover:underline block py-0.5 font-medium">
                All Products
              </Link>
            </li>
          </ul>
        </div>

        {/* Policy Column */}
        <div className="sm:col-span-1 lg:col-span-2">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-turmeric">Policies</p>
          <ul className="space-y-2 text-xs sm:text-sm">
            <li>
              <Link to="/policies/$slug" params={{ slug: "shipping" }} className="opacity-80 hover:opacity-100 hover:underline block py-0.5">
                Shipping & Delivery
              </Link>
            </li>
            <li>
              <Link to="/policies/$slug" params={{ slug: "returns" }} className="opacity-80 hover:opacity-100 hover:underline block py-0.5">
                Return & Refund Policy
              </Link>
            </li>
            <li>
              <Link to="/policies/$slug" params={{ slug: "cancellation" }} className="opacity-80 hover:opacity-100 hover:underline block py-0.5">
                Cancellation Policy
              </Link>
            </li>
            <li>
              <Link to="/policies/$slug" params={{ slug: "payment" }} className="opacity-80 hover:opacity-100 hover:underline block py-0.5">
                Payment & Billing
              </Link>
            </li>
            <li>
              <Link to="/policies/$slug" params={{ slug: "quality" }} className="opacity-80 hover:opacity-100 hover:underline block py-0.5">
                Quality & Jain Guarantee
              </Link>
            </li>
            <li>
              <Link to="/policies/$slug" params={{ slug: "privacy" }} className="opacity-80 hover:opacity-100 hover:underline block py-0.5">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link to="/policies/$slug" params={{ slug: "terms" }} className="opacity-80 hover:opacity-100 hover:underline block py-0.5">
                Terms of Service
              </Link>
            </li>
            <li>
              <Link to="/policies/$slug" params={{ slug: "grievance" }} className="opacity-80 hover:opacity-100 hover:underline block py-0.5">
                Grievance Redressal
              </Link>
            </li>
          </ul>
        </div>

        {/* Quick Links / Help Column */}
        <div className="sm:col-span-2 lg:col-span-2">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-turmeric">Connect</p>
          <ul className="space-y-2 text-xs sm:text-sm">
            <li>
              <Link to="/about" className="opacity-80 hover:opacity-100 hover:underline block py-0.5">
                About Us
              </Link>
            </li>
            <li>
              <Link to="/orders" className="opacity-80 hover:opacity-100 hover:underline block py-0.5">
                Track Order
              </Link>
            </li>
            <li>
              <Link to="/contact" className="opacity-80 hover:opacity-100 hover:underline block py-0.5">
                Contact Us
              </Link>
            </li>
            <li>
              <Link to="/reviews" className="opacity-80 hover:opacity-100 hover:underline block py-0.5">
                Customer Reviews
              </Link>
            </li>
            <li>
              <a
                href={`https://wa.me/${CONTACT_INFO.phoneRaw.replace(/[^0-9]/g, "")}?text=Hi%20JAIN%27S%20PRAKRUTIK%2C%20I%20have%20an%20inquiry.`}
                target="_blank"
                rel="noopener noreferrer"
                className="opacity-80 hover:opacity-100 hover:underline inline-flex items-center gap-1.5 py-0.5"
              >
                <MessageCircle className="size-3.5 text-turmeric" />
                <span>WhatsApp Support</span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-leaf-foreground/15 py-5 text-center text-xs opacity-70 px-4">
        © {new Date().getFullYear()} {BRAND}. All rights reserved.
      </div>
    </footer>
  );
}
