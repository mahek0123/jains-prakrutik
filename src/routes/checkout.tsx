import { createFileRoute, Link } from "@tanstack/react-router";
import {
  CheckCircle2,
  ShieldCheck,
  Tag,
  Truck,
  Check,
  Loader2,
  ArrowRight,
  CreditCard,
  Mail,
  Printer,
  Smartphone,
  Sparkles,
  Lock,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/cart";
import { formatINR } from "@/lib/pricing";
import { PROMO_BANNER } from "@/data/catalog";
import {
  createOrderServerFn,
  verifyRazorpayPaymentServerFn,
  validateCouponServerFn,
  checkPincodeServerFn,
} from "@/api/actions";
import type { OrderRecord } from "@/api/store";

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      { title: "Checkout — JAIN'S PRAKRUTIK" },
      { name: "description", content: "Enter your delivery details and place your order." },
      { property: "og:title", content: "Checkout — JAIN'S PRAKRUTIK" },
      { property: "og:description", content: "Enter your delivery details and place your order." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: CheckoutPage,
});

const field = "h-11 sm:h-12 w-full rounded-lg border bg-card px-4 text-sm outline-none focus:ring-2 focus:ring-ring transition";

function loadRazorpayScript(): Promise<boolean> {
  return new Promise((resolve) => {
    if (typeof window === "undefined") return resolve(false);
    if ((window as any).Razorpay) return resolve(true);

    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

function CheckoutPage() {
  const { lines, totals, clear } = useCart();
  const [order, setOrder] = useState<OrderRecord | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<"online" | "cod">("online");

  // Simulated test modal for Razorpay placeholder mode
  const [testModalData, setTestModalData] = useState<{
    order: OrderRecord;
    razorpay: { orderId: string; amount: number; currency: string; keyId: string };
  } | null>(null);

  // Coupon state
  const [couponInput, setCouponInput] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<{ code: string; discount: number; description: string } | null>(null);
  const [couponLoading, setCouponLoading] = useState(false);

  // PIN code check state
  const [pincodeStatus, setPincodeStatus] = useState<{ serviceable?: boolean; message?: string } | null>(null);

  const discountAmount = appliedCoupon ? appliedCoupon.discount : 0;
  const finalPayable = Math.max(0, totals.total - discountAmount);

  const handleApplyCoupon = async () => {
    if (!couponInput.trim()) return;
    setCouponLoading(true);
    try {
      const res = await validateCouponServerFn({
        data: { code: couponInput.trim(), subtotal: totals.subtotal },
      });
      if (res.valid) {
        setAppliedCoupon({ code: res.code!, discount: res.discount, description: res.description! });
        toast.success(res.message);
      } else {
        toast.error(res.message);
      }
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Failed to apply coupon.");
    } finally {
      setCouponLoading(false);
    }
  };

  const handlePincodeChange = async (val: string) => {
    const clean = val.replace(/[^0-9]/g, "");
    if (clean.length === 6) {
      try {
        const res = await checkPincodeServerFn({ data: clean });
        setPincodeStatus({ serviceable: res.serviceable, message: res.message });
      } catch {
        setPincodeStatus(null);
      }
    } else {
      setPincodeStatus(null);
    }
  };

  const finalizeOrder = (confirmedOrder: OrderRecord, message?: string) => {
    setOrder(confirmedOrder);
    clear();
    try {
      const recent = JSON.parse(localStorage.getItem("jp-recent-orders") || "[]");
      recent.unshift(confirmedOrder);
      localStorage.setItem("jp-recent-orders", JSON.stringify(recent.slice(0, 10)));
    } catch {
      /* ignore */
    }
    if (message) toast.success(message);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSimulatePayment = async () => {
    if (!testModalData) return;
    setIsSubmitting(true);
    try {
      const verifyRes = await verifyRazorpayPaymentServerFn({
        data: {
          orderId: testModalData.order.id,
          razorpayOrderId: testModalData.razorpay.orderId,
          razorpayPaymentId: `pay_sim_${Date.now().toString(36)}`,
          razorpaySignature: "mock_sig_valid",
        },
      });

      if (verifyRes.success && verifyRes.order) {
        setTestModalData(null);
        finalizeOrder(verifyRes.order, verifyRes.message);
      }
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Payment verification failed.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (order) {
    const isPaidOnline = order.paymentMethod.toLowerCase().includes("razorpay") || order.paymentMethod.toLowerCase().includes("online");

    return (
      <div className="mx-auto max-w-2xl px-4 py-10 sm:py-16 text-center">
        <CheckCircle2 className="mx-auto size-14 sm:size-16 text-primary animate-in zoom-in" />
        <h1 className="mt-4 sm:mt-6 font-display text-2xl sm:text-4xl">Thank you, {order.customer.name}!</h1>
        <p className="mt-3 text-muted-foreground leading-relaxed">
          Your order <b className="text-foreground font-mono">#{order.id}</b> for {formatINR(order.total)} has been successfully confirmed.
          Our team is packing it at our Mumbai facility.
        </p>

        {/* Payment Verification Status Badge */}
        <div className="mt-4 flex justify-center">
          {isPaidOnline ? (
            <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 border border-emerald-200 px-4 py-1.5 text-xs font-semibold text-emerald-800 shadow-2xs">
              <CheckCircle2 className="size-4 text-emerald-600" />
              <span>Payment Verified • {order.paymentMethod}</span>
            </div>
          ) : (
            <div className="inline-flex items-center gap-2 rounded-full bg-amber-50 border border-amber-200 px-4 py-1.5 text-xs font-semibold text-amber-800 shadow-2xs">
              <Truck className="size-4 text-amber-600" />
              <span>Cash on Delivery • Pay {formatINR(order.total)} upon arrival</span>
            </div>
          )}
        </div>

        {/* Yahoo Email Receipt Notification Banner */}
        <div className="mt-6 rounded-2xl border border-primary/20 bg-secondary/40 p-4 text-left flex items-start gap-3.5 shadow-2xs">
          <div className="rounded-full bg-primary/10 p-2.5 text-primary shrink-0 mt-0.5">
            <Mail className="size-5" />
          </div>
          <div className="space-y-1">
            <p className="text-sm font-semibold text-foreground flex items-center gap-1.5">
              <span>Order Receipt Sent to Email</span>
              <span className="text-[10px] font-bold uppercase tracking-wider bg-primary/15 text-primary px-2 py-0.5 rounded-full">Delivered</span>
            </p>
            <p className="text-xs text-muted-foreground leading-relaxed">
              A complete itemized invoice receipt with order breakdown and live Delhivery tracking link has been dispatched to{" "}
              <b className="text-foreground">{order.customer.email || "your provided email address"}</b>.
            </p>
          </div>
        </div>

        {/* Order Details Summary Box */}
        <div className="mt-6 rounded-2xl border bg-muted/40 p-6 text-left space-y-4">
          <div className="flex flex-wrap justify-between items-center gap-2 border-b pb-4 text-sm">
            <div>
              <span className="text-xs text-muted-foreground block">Tracking ID</span>
              <span className="font-mono font-semibold text-foreground">{order.trackingNumber}</span>
            </div>
            <div className="text-right">
              <span className="text-xs text-muted-foreground block">Estimated Delivery</span>
              <span className="font-medium text-primary">{order.estimatedDelivery}</span>
            </div>
          </div>

          <div className="text-xs space-y-1.5 text-muted-foreground">
            <p><b className="text-foreground">Deliver to:</b> {order.customer.name}, {order.deliveryAddress.address}, {order.deliveryAddress.city}, {order.deliveryAddress.state} - {order.deliveryAddress.pincode}</p>
            <p><b className="text-foreground">Phone:</b> +91 {order.customer.phone}</p>
            <p><b className="text-foreground">Payment:</b> {order.paymentMethod}</p>
          </div>

          <div className="border-t pt-3 space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Items Ordered</span>
            {order.items.map((it) => (
              <div key={`${it.slug}-${it.size}`} className="flex justify-between text-xs sm:text-sm">
                <span>{it.qty} × {it.name} ({it.size})</span>
                <span className="font-semibold">{formatINR(it.price * it.qty)}</span>
              </div>
            ))}
          </div>

          <div className="border-t pt-3 text-xs space-y-1 text-muted-foreground">
            <div className="flex justify-between"><span>Subtotal:</span><span>{formatINR(order.subtotal)}</span></div>
            {order.discount > 0 && (
              <div className="flex justify-between text-primary font-medium"><span>Discount:</span><span>-{formatINR(order.discount)}</span></div>
            )}
            <div className="flex justify-between"><span>Shipping:</span><span className="font-semibold text-primary">FREE</span></div>
            <div className="flex justify-between text-sm font-bold text-foreground border-t pt-1.5">
              <span>Total Amount:</span><span>{formatINR(order.total)}</span>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button
            type="button"
            variant="outline"
            size="lg"
            onClick={() => window.print()}
            className="gap-2 cursor-pointer"
          >
            <Printer className="size-4" /> Print Tax Receipt
          </Button>
          <Button asChild variant="hero" size="lg">
            <Link to="/">Continue Shopping</Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link to="/orders" search={{ q: order.id }}>Track Order <ArrowRight className="size-4 ml-1.5" /></Link>
          </Button>
        </div>
      </div>
    );
  }

  if (lines.length === 0) {
    return (
      <div className="mx-auto max-w-xl px-4 py-24 text-center">
        <h1 className="font-display text-4xl">Nothing to check out</h1>
        <p className="mt-3 text-muted-foreground">Your bag is currently empty.</p>
        <Button asChild variant="hero" size="lg" className="mt-8">
          <Link to="/collection/$slug" params={{ slug: "all-products" }}>Shop products</Link>
        </Button>
      </div>
    );
  }

  return (
    <>
      {/* Razorpay Test Simulation Dialog (Active when placeholder keys are in .env) */}
      {testModalData && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-2xl border bg-background p-6 shadow-2xl space-y-5 animate-in zoom-in-95">
            <div className="flex items-center gap-3 border-b pb-4">
              <div className="rounded-full bg-primary/10 p-2.5 text-primary">
                <CreditCard className="size-6" />
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-foreground">Razorpay Test Checkout</h3>
                <p className="text-xs text-muted-foreground">Simulated Payment Environment</p>
              </div>
            </div>

            <div className="rounded-xl bg-muted/50 p-4 text-xs space-y-2 border">
              <div className="flex justify-between"><span className="text-muted-foreground">Order ID:</span><span className="font-mono font-semibold">{testModalData.order.id}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Amount:</span><span className="font-bold text-primary text-sm">{formatINR(testModalData.order.total)}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Customer:</span><span>{testModalData.order.customer.name}</span></div>
            </div>

            <div className="rounded-lg bg-amber-50 border border-amber-200 p-3 text-xs text-amber-900 leading-relaxed">
              <strong>Notice:</strong> Your <code className="bg-amber-100 px-1 py-0.5 rounded font-mono">.env</code> currently holds Razorpay placeholders. Once you add your live Razorpay Key ID and Secret, the official Razorpay payment modal will open automatically.
            </div>

            <div className="flex flex-col gap-2 pt-2">
              <Button
                type="button"
                variant="hero"
                size="lg"
                disabled={isSubmitting}
                onClick={handleSimulatePayment}
                className="w-full gap-2 shadow-xs cursor-pointer font-semibold"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="size-4 animate-spin" /> Verifying Payment...
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="size-4" /> Simulate Successful Payment
                  </>
                )}
              </Button>
              <Button
                type="button"
                variant="outline"
                disabled={isSubmitting}
                onClick={() => setTestModalData(null)}
                className="w-full cursor-pointer text-xs"
              >
                Cancel
              </Button>
            </div>
          </div>
        </div>
      )}

      <form
        className="mx-auto grid max-w-6xl gap-8 lg:gap-10 px-4 py-8 sm:py-12 lg:grid-cols-[1fr_380px] md:px-8"
        onSubmit={async (e) => {
          e.preventDefault();
          setIsSubmitting(true);
          const data = new FormData(e.currentTarget);

          const customer = {
            name: String(data.get("name") || ""),
            phone: String(data.get("phone") || ""),
            email: String(data.get("email") || "") || undefined,
          };

          const deliveryAddress = {
            address: String(data.get("address") || ""),
            city: String(data.get("city") || ""),
            state: String(data.get("state") || ""),
            pincode: String(data.get("pincode") || ""),
          };

          const items = lines.map((l) => ({
            slug: l.slug,
            name: l.name,
            size: l.size,
            qty: l.qty,
            price: l.price,
            image: l.image,
          }));

          try {
            const res = await createOrderServerFn({
              data: {
                customer,
                deliveryAddress,
                items,
                couponCode: appliedCoupon?.code,
                paymentMethod,
              },
            });

            if (res.success && res.order) {
              // 1. If Online Payment selected:
              if (paymentMethod === "online" && res.razorpay) {
                // If in mock / placeholder mode:
                if (res.razorpay.isMock) {
                  setTestModalData({
                    order: res.order,
                    razorpay: {
                      orderId: res.razorpay.orderId,
                      amount: res.razorpay.amount,
                      currency: res.razorpay.currency,
                      keyId: res.razorpay.keyId,
                    },
                  });
                  return;
                }

                // If live or valid Razorpay keys:
                const sdkLoaded = await loadRazorpayScript();
                if (!sdkLoaded) {
                  toast.error("Failed to load Razorpay payment SDK. Please check your internet connection.");
                  return;
                }

                const options = {
                  key: res.razorpay.keyId,
                  amount: res.razorpay.amount,
                  currency: res.razorpay.currency || "INR",
                  name: "Jain's Prakrutik",
                  description: `Order #${res.order.id}`,
                  order_id: res.razorpay.orderId,
                  prefill: {
                    name: customer.name,
                    email: customer.email || "",
                    contact: customer.phone,
                  },
                  notes: {
                    orderId: res.order.id,
                    address: deliveryAddress.address,
                  },
                  theme: {
                    color: "#1b4d3e",
                  },
                  modal: {
                    ondismiss: () => {
                      setIsSubmitting(false);
                      toast.info("Payment window dismissed. You can retry payment whenever ready.");
                    },
                  },
                  handler: async (response: any) => {
                    setIsSubmitting(true);
                    try {
                      const verifyRes = await verifyRazorpayPaymentServerFn({
                        data: {
                          orderId: res.order.id,
                          razorpayOrderId: response.razorpay_order_id,
                          razorpayPaymentId: response.razorpay_payment_id,
                          razorpaySignature: response.razorpay_signature,
                        },
                      });

                      if (verifyRes.success && verifyRes.order) {
                        finalizeOrder(verifyRes.order, verifyRes.message);
                      }
                    } catch (vErr: unknown) {
                      toast.error(vErr instanceof Error ? vErr.message : "Payment verification failed.");
                    } finally {
                      setIsSubmitting(false);
                    }
                  },
                };

                const rzp = new (window as any).Razorpay(options);
                rzp.on("payment.failed", (failRes: any) => {
                  toast.error(failRes?.error?.description || "Payment failed. Please try again.");
                  setIsSubmitting(false);
                });
                rzp.open();
                return;
              }

              // 2. If Cash on Delivery selected:
              finalizeOrder(res.order, res.message);
            }
          } catch (err: unknown) {
            toast.error(err instanceof Error ? err.message : "Failed to place order.");
          } finally {
            if (paymentMethod === "cod") {
              setIsSubmitting(false);
            }
          }
        }}
      >
        <div>
          <div className="mb-6 rounded-xl border border-primary/20 bg-secondary/50 p-4 flex items-center gap-3 text-xs md:text-sm">
            <Tag className="size-4 text-primary shrink-0" />
            <span className="font-medium text-foreground">{PROMO_BANNER}</span>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl">Checkout</h1>

          {/* 1. Contact Information */}
          <h2 className="mt-8 text-xs font-bold uppercase tracking-[0.2em] text-primary">1. Contact Information</h2>
          <div className="mt-3 grid gap-3 md:grid-cols-2">
            <input required name="name" placeholder="Full Name" className={field} />
            <input
              required
              name="phone"
              type="tel"
              pattern="[0-9]{10}"
              title="10-digit mobile number"
              placeholder="10-digit Mobile Number"
              className={field}
            />
            <div className="md:col-span-2 space-y-1">
              <input
                required
                name="email"
                type="email"
                placeholder="Email Address (for Yahoo email receipt & tracking)"
                className={field}
              />
              <p className="text-[11px] text-muted-foreground flex items-center gap-1.5 pl-1">
                <Mail className="size-3 text-primary" /> An itemized invoice receipt and tracking link will be sent to this email.
              </p>
            </div>
          </div>

          {/* 2. Delivery Address */}
          <h2 className="mt-8 text-xs font-bold uppercase tracking-[0.2em] text-primary">2. Delivery Address</h2>
          <div className="mt-3 grid gap-3 md:grid-cols-2">
            <input required name="address" placeholder="Flat / House No., Building, Street, Area" className={`${field} md:col-span-2`} />
            <input required name="city" placeholder="City / Town" className={field} />
            <input required name="state" placeholder="State" className={field} />
            <div>
              <input
                required
                name="pincode"
                pattern="[0-9]{6}"
                title="6-digit pin code"
                placeholder="6-digit PIN Code"
                onChange={(e) => handlePincodeChange(e.target.value)}
                className={field}
              />
              {pincodeStatus && (
                <p className="mt-1.5 text-xs text-primary font-medium flex items-center gap-1.5">
                  <Check className="size-3.5" /> {pincodeStatus.message}
                </p>
              )}
            </div>
          </div>

          {/* 3. Payment Option */}
          <h2 className="mt-8 text-xs font-bold uppercase tracking-[0.2em] text-primary">3. Payment Option</h2>
          <div className="mt-3 space-y-3">
            {/* Razorpay Online Payment Card */}
            <label
              className={`flex items-start gap-3.5 rounded-xl border p-4 text-sm cursor-pointer transition-all ${
                paymentMethod === "online"
                  ? "border-primary bg-primary/5 ring-2 ring-primary/20 shadow-xs"
                  : "border-border bg-card hover:border-primary/50"
              }`}
            >
              <input
                type="radio"
                name="payment"
                value="online"
                checked={paymentMethod === "online"}
                onChange={() => setPaymentMethod("online")}
                className="accent-primary size-4.5 mt-0.5 cursor-pointer"
              />
              <div className="flex-1 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-semibold text-foreground flex items-center gap-2">
                    Online Payment via Razorpay
                    <span className="rounded-full bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-wider px-2 py-0.5">
                      Fastest
                    </span>
                  </span>
                  <div className="flex items-center gap-1.5 text-xs text-primary font-medium">
                    <ShieldCheck className="size-4" /> 256-bit SSL Secured
                  </div>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Pay securely using UPI (Google Pay, PhonePe, Paytm, BHIM), Credit/Debit Cards, NetBanking, or Wallets.
                </p>
                <div className="flex flex-wrap items-center gap-2 pt-1 text-[11px] text-muted-foreground/90">
                  <span className="inline-flex items-center gap-1 rounded-md bg-background px-2 py-1 border text-xs font-semibold">
                    <Smartphone className="size-3 text-emerald-600" /> UPI (GPay/PhonePe)
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-md bg-background px-2 py-1 border text-xs font-semibold">
                    <CreditCard className="size-3 text-blue-600" /> All Cards
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-md bg-background px-2 py-1 border text-xs font-semibold">
                    NetBanking & Wallets
                  </span>
                </div>
              </div>
            </label>

            {/* Cash on Delivery Card */}
            <label
              className={`flex items-start gap-3.5 rounded-xl border p-4 text-sm cursor-pointer transition-all ${
                paymentMethod === "cod"
                  ? "border-primary bg-primary/5 ring-2 ring-primary/20 shadow-xs"
                  : "border-border bg-card hover:border-primary/50"
              }`}
            >
              <input
                type="radio"
                name="payment"
                value="cod"
                checked={paymentMethod === "cod"}
                onChange={() => setPaymentMethod("cod")}
                className="accent-primary size-4.5 mt-0.5 cursor-pointer"
              />
              <div className="flex-1">
                <span className="font-semibold text-foreground block">Cash on Delivery (COD)</span>
                <span className="text-xs text-muted-foreground block mt-0.5">
                  Pay in cash at your doorstep when your express parcel arrives.
                </span>
              </div>
              <Truck className="size-5 text-muted-foreground shrink-0 mt-0.5" />
            </label>
          </div>
        </div>

        {/* Order Summary & Coupon Card */}
        <aside className="h-fit rounded-2xl bg-muted/70 border p-5 sm:p-6 space-y-6 lg:sticky lg:top-24">
          <div>
            <h2 className="font-display text-2xl">Order Summary</h2>
            <ul className="mt-4 space-y-3 max-h-64 overflow-y-auto pr-1 divide-y divide-border/60">
              {lines.map((l) => (
                <li key={`${l.slug}-${l.size}`} className="flex items-center gap-3 text-sm pt-2 first:pt-0">
                  <img src={l.image} alt="" className="size-12 rounded-lg object-cover border bg-background" />
                  <div className="flex-1 min-w-0">
                    <p className="line-clamp-1 font-medium">{l.name}</p>
                    <p className="text-xs text-muted-foreground">{l.qty} × {l.size} ({formatINR(l.price)})</p>
                  </div>
                  <span className="font-semibold shrink-0">{formatINR(l.price * l.qty)}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Promo Code Box */}
          <div className="border-t pt-4">
            <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground block mb-2">
              Have a Promo Code?
            </label>
            <div className="flex gap-2">
              <input
                value={couponInput}
                onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                placeholder="e.g. EXTRA300"
                className="h-10 flex-1 rounded-lg border bg-card px-3 text-xs uppercase font-mono outline-none focus:ring-1 focus:ring-primary"
              />
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={couponLoading || !couponInput.trim()}
                onClick={handleApplyCoupon}
                className="h-10 px-4 text-xs font-semibold"
              >
                {couponLoading ? <Loader2 className="size-3.5 animate-spin" /> : "Apply"}
              </Button>
            </div>
            {appliedCoupon && (
              <div className="mt-2 text-xs text-primary font-medium flex items-center justify-between bg-primary/10 px-2.5 py-1.5 rounded-md">
                <span>Code <b>{appliedCoupon.code}</b> applied (-{formatINR(appliedCoupon.discount)})</span>
                <button
                  type="button"
                  onClick={() => setAppliedCoupon(null)}
                  className="text-xs text-destructive hover:underline ml-2"
                >
                  Remove
                </button>
              </div>
            )}
          </div>

          {/* Totals Breakdown */}
          <dl className="space-y-2 border-t pt-4 text-sm">
            <div className="flex justify-between"><dt className="text-muted-foreground">Subtotal</dt><dd>{formatINR(totals.subtotal)}</dd></div>
            {totals.savings > 0 && (
              <div className="flex justify-between text-muted-foreground">
                <dt>Catalog MRP Discount</dt>
                <dd className="font-semibold text-emerald-700">-{formatINR(totals.savings)}</dd>
              </div>
            )}
            {appliedCoupon && (
              <div className="flex justify-between text-primary font-medium">
                <dt>Coupon ({appliedCoupon.code})</dt>
                <dd>-{formatINR(appliedCoupon.discount)}</dd>
              </div>
            )}
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Shipping</dt>
              <dd className="text-primary font-medium">Free</dd>
            </div>
            <div className="flex justify-between border-t pt-3 text-base font-bold">
              <dt>{paymentMethod === "online" ? "Total Payable Online" : "Total to Pay (COD)"}</dt>
              <dd>{formatINR(finalPayable)}</dd>
            </div>
          </dl>

          <Button
            type="submit"
            variant="hero"
            size="lg"
            disabled={isSubmitting}
            className="w-full shadow-md h-12 text-base font-semibold gap-2 cursor-pointer"
          >
            {isSubmitting ? (
              <span className="flex items-center gap-2">
                <Loader2 className="size-4 animate-spin" />
                {paymentMethod === "online" ? "Connecting to Razorpay..." : "Processing Order..."}
              </span>
            ) : paymentMethod === "online" ? (
              <>
                <Lock className="size-4" /> Pay with Razorpay • {formatINR(finalPayable)}
              </>
            ) : (
              <>
                <ShieldCheck className="size-4" /> Place Order (COD) • {formatINR(finalPayable)}
              </>
            )}
          </Button>

          <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground pt-1">
            <Truck className="size-3.5 text-primary" />
            <span>Dispatched within 24–48 hours across India</span>
          </div>
        </aside>
      </form>
    </>
  );
}
