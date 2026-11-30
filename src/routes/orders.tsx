import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import {
  Search,
  Package,
  Truck,
  CheckCircle2,
  Clock,
  MapPin,
  AlertCircle,
  XCircle,
  RotateCcw,
  Loader2,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { trackOrderServerFn, cancelOrderServerFn } from "@/api/actions";
import type { OrderRecord } from "@/api/store";
import { formatINR } from "@/lib/pricing";

export const Route = createFileRoute("/orders")({
  validateSearch: (s: Record<string, unknown>) => ({
    q: typeof s["q"] === "string" ? s["q"] : "",
  }),
  head: () => ({
    meta: [
      { title: "Track Order — JAIN'S PRAKRUTIK" },
      { name: "description", content: "Track your delivery status, courier partner, and order progress in real-time." },
      { property: "og:title", content: "Track Order — JAIN'S PRAKRUTIK" },
      { property: "og:description", content: "Track your delivery status in real-time." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: OrdersPage,
});

function OrdersPage() {
  const { q } = Route.useSearch();
  const [searchInput, setSearchInput] = useState(q || "");
  const [loading, setLoading] = useState(false);
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [searched, setSearched] = useState(false);
  const [searchMessage, setSearchMessage] = useState("");

  // Cancel dialog state
  const [cancelModalOrder, setCancelModalOrder] = useState<OrderRecord | null>(null);
  const [cancelReason, setCancelReason] = useState("");
  const [cancelling, setCancelling] = useState(false);

  const fetchOrders = async (queryText: string) => {
    if (!queryText.trim()) return;
    setLoading(true);
    try {
      let secretToken: string | undefined;
      try {
        const cached = JSON.parse(localStorage.getItem("jp-recent-orders") || "[]");
        const found = cached.find((o: any) => o.id === queryText.trim() || o.customer?.phone === queryText.trim());
        if (found?.secretToken) secretToken = found.secretToken;
      } catch {
        /* ignore */
      }
      const res = await trackOrderServerFn({ data: { query: queryText.trim(), secretToken } });
      setSearched(true);
      setSearchMessage(res.message);
      if (res.found) {
        setOrders(res.orders);
        try {
          const cached = JSON.parse(localStorage.getItem("jp-recent-orders") || "[]");
          const updated = cached.map((c: any) => {
            const match = res.orders.find((ro) => ro.id === c.id);
            return match ? { ...c, ...match } : c;
          });
          localStorage.setItem("jp-recent-orders", JSON.stringify(updated));
        } catch {
          /* ignore */
        }
      } else {
        setOrders([]);
      }
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Error tracking order.");
      setOrders([]);
      setSearched(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (q) {
      setSearchInput(q);
      fetchOrders(q);
    } else {
      // Check for locally cached recent orders with validation (M3)
      try {
        const raw = localStorage.getItem("jp-recent-orders");
        if (raw) {
          const cached = JSON.parse(raw);
          if (Array.isArray(cached)) {
            const valid = cached.filter((o: any) => o && typeof o.id === "string" && o.id.startsWith("JP-"));
            if (valid.length > 0) {
              setOrders(valid);
              setSearched(true);
              setSearchMessage("Showing your recent orders on this device:");

              // Re-fetch live status from server for each cached order
              valid.forEach((ord: any) => {
                trackOrderServerFn({ data: { query: ord.id, secretToken: ord.secretToken } })
                  .then((res) => {
                    if (res.found && res.orders.length > 0) {
                      const updated = res.orders[0];
                      setOrders((prev) => prev.map((o) => (o.id === updated.id ? updated : o)));
                      try {
                        const cur = JSON.parse(localStorage.getItem("jp-recent-orders") || "[]");
                        const next = cur.map((c: any) => (c.id === updated.id ? { ...c, ...updated } : c));
                        localStorage.setItem("jp-recent-orders", JSON.stringify(next));
                      } catch {
                        /* ignore */
                      }
                    }
                  })
                  .catch(() => {});
              });
            }
          }
        }
      } catch {
        /* ignore */
      }
    }
  }, [q]);

  const handleCancelOrder = async () => {
    if (!cancelModalOrder) return;
    setCancelling(true);
    try {
      const res = await cancelOrderServerFn({
        data: {
          orderId: cancelModalOrder.id,
          reason: cancelReason || "Cancelled by customer request",
          secretToken: cancelModalOrder.secretToken,
        },
      });

      if (res.success && res.order) {
        toast.success(res.message);
        setOrders((prev) => prev.map((o) => (o.id === res.order!.id ? res.order! : o)));
        setCancelModalOrder(null);
      }
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Failed to cancel order.");
    } finally {
      setCancelling(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 md:px-8">
      <div className="text-center max-w-xl mx-auto space-y-3">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-primary">Live Tracking</p>
        <h1 className="font-display text-4xl md:text-5xl">Track Your Order</h1>
        <p className="text-muted-foreground text-sm leading-relaxed">
          Enter your Order ID (received via SMS/email at checkout) or 10-digit mobile number to view real-time shipping progress.
        </p>

        {/* Search Bar */}
        <form
          className="mt-6 flex gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            fetchOrders(searchInput);
          }}
        >
          <div className="relative flex-1">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-muted-foreground">
              <Search className="size-4" />
            </div>
            <input
              required
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Enter Order ID (JP-...) or Mobile Number"
              className="h-12 w-full rounded-full border bg-card pl-10 pr-4 text-sm outline-none focus:ring-2 focus:ring-primary font-mono"
            />
          </div>
          <Button type="submit" variant="hero" disabled={loading} className="rounded-full px-6 h-12">
            {loading ? <Loader2 className="size-4 animate-spin" /> : "Track"}
          </Button>
        </form>
      </div>

      {/* Results Area */}
      <div className="mt-12 space-y-8">
        {searched && (
          <p className="text-xs text-muted-foreground text-center font-medium">
            {searchMessage}
          </p>
        )}

        {searched && orders.length === 0 && !loading && (
          <div className="rounded-2xl border bg-card p-10 text-center space-y-4">
            <AlertCircle className="size-12 text-muted-foreground mx-auto" />
            <h3 className="font-display text-xl">No active shipment found</h3>
            <p className="text-xs text-muted-foreground max-w-sm mx-auto">
              Please double check the spelling or format of your Order ID. You can also try searching with your 10-digit phone number.
            </p>
            <div className="pt-2">
              <Button asChild variant="outline" size="sm">
                <Link to="/contact">Need Assistance? Contact Support</Link>
              </Button>
            </div>
          </div>
        )}

        {orders.map((ord) => {
          const isCancelled = ord.status === "Cancelled";
          return (
            <div
              key={ord.id}
              className="rounded-2xl border bg-card overflow-hidden shadow-xs transition hover:shadow-soft"
            >
              {/* Header Bar */}
              <div className="bg-muted/60 p-4 sm:p-5 border-b flex flex-wrap items-center justify-between gap-3 sm:gap-4">
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-sm sm:text-base font-bold text-foreground">#{ord.id}</span>
                    <span
                      className={`text-[10px] sm:text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                        isCancelled
                          ? "bg-destructive/10 text-destructive border border-destructive/20"
                          : ord.status === "Delivered"
                          ? "bg-emerald-100 text-emerald-800"
                          : "bg-primary/10 text-primary border border-primary/20"
                      }`}
                    >
                      {ord.status}
                    </span>
                    <button
                      type="button"
                      title="Refresh live status from server"
                      onClick={() => fetchOrders(ord.id)}
                      className="p-1 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted transition cursor-pointer"
                    >
                      <RotateCcw className={`size-3.5 ${loading ? "animate-spin" : ""}`} />
                    </button>
                  </div>
                  <p className="text-xs text-muted-foreground">Placed on {new Date(ord.createdAt).toLocaleDateString("en-IN", { month: "short", day: "numeric", year: "numeric" })}</p>
                </div>

                <div className="text-left sm:text-right">
                  <span className="text-xs font-medium block">
                    {ord.paymentMethod && (ord.paymentMethod.includes("Razorpay") || ord.paymentMethod.includes("Online")) ? (
                      <span className="text-emerald-700 font-semibold">Paid Online (Razorpay)</span>
                    ) : (
                      <span className="text-muted-foreground">Total Amount (COD)</span>
                    )}
                  </span>
                  <span className="text-sm sm:text-base font-bold text-foreground">{formatINR(ord.total)}</span>
                </div>
              </div>

              {/* Progress Stepper Timeline */}
              <div className="p-4 sm:p-6 border-b">
                <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-4 sm:mb-6">
                  Shipment Progress
                </h4>

                <div className="relative pl-6 space-y-5 sm:space-y-6 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-border">
                  {ord.timeline.map((step, idx) => (
                    <div key={idx} className="relative flex items-start gap-3">
                      <div
                        className={`absolute -left-6 size-4.5 rounded-full border-2 flex items-center justify-center ${
                          step.completed
                            ? "bg-primary border-primary text-primary-foreground"
                            : "bg-background border-muted-foreground/40"
                        }`}
                      >
                        {step.completed && <CheckCircle2 className="size-3" />}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between text-xs sm:text-sm">
                          <span className={`font-semibold ${step.completed ? "text-foreground" : "text-muted-foreground"}`}>
                            {step.step}
                          </span>
                          <span className="text-xs text-muted-foreground">{step.time}</span>
                        </div>
                        <p className="text-xs text-muted-foreground mt-0.5">{step.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Logistics & Delivery Details */}
              <div className="p-4 sm:p-6 grid gap-4 sm:gap-6 md:grid-cols-2 text-xs sm:text-sm bg-muted/20">
                <div className="space-y-1.5 sm:space-y-2">
                  <div className="flex items-center gap-2 text-foreground font-semibold">
                    <Truck className="size-4 text-primary" />
                    <span>Courier Information</span>
                  </div>
                  <p className="text-muted-foreground">Carrier: <b className="text-foreground">{ord.carrier}</b></p>
                  <p className="text-muted-foreground">AWB Tracking: <b className="text-foreground font-mono">{ord.trackingNumber}</b></p>
                  <p className="text-muted-foreground">{ord.estimatedDelivery}</p>
                </div>

                <div className="space-y-1.5 sm:space-y-2">
                  <div className="flex items-center gap-2 text-foreground font-semibold">
                    <MapPin className="size-4 text-primary" />
                    <span>Delivery Address</span>
                  </div>
                  <p className="text-muted-foreground"><b>Recipient:</b> {ord.customer.name} (+91 {ord.customer.phone})</p>
                  <p className="text-muted-foreground">{ord.deliveryAddress.address}, {ord.deliveryAddress.city}, {ord.deliveryAddress.state} - {ord.deliveryAddress.pincode}</p>
                </div>
              </div>

              {/* Items List & Cancel Option */}
              <div className="p-4 sm:p-6 border-t flex flex-wrap items-center justify-between gap-3 sm:gap-4">
                <div className="flex items-center gap-3">
                  <Package className="size-4 text-primary" />
                  <span className="text-xs font-semibold text-foreground">
                    {ord.items.length} {ord.items.length === 1 ? "Product" : "Products"}:{" "}
                    <span className="font-normal text-muted-foreground">
                      {ord.items.map((it) => `${it.qty} × ${it.name} (${it.size})`).join(", ")}
                    </span>
                  </span>
                </div>

                {!isCancelled && ord.status !== "Shipped" && ord.status !== "Delivered" && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setCancelModalOrder(ord);
                      setCancelReason("");
                    }}
                    className="text-xs text-destructive border-destructive/30 hover:bg-destructive/10"
                  >
                    <XCircle className="size-3.5 mr-1" />
                    Cancel Order
                  </Button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Cancel Order Dialog */}
      <Dialog open={!!cancelModalOrder} onOpenChange={(open) => !open && setCancelModalOrder(null)}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 font-display text-xl text-destructive">
              <AlertCircle className="size-5" />
              Cancel Order #{cancelModalOrder?.id}
            </DialogTitle>
            <DialogDescription>
              Are you sure you want to cancel this order? Once cancelled, it cannot be undone.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-2">
            <div>
              <label className="text-xs font-semibold text-foreground block mb-1">Reason for Cancellation</label>
              <select
                value={cancelReason}
                onChange={(e) => setCancelReason(e.target.value)}
                className="w-full h-10 rounded-lg border bg-card px-3 text-sm outline-none"
              >
                <option value="">Select a reason</option>
                <option value="Changed my mind">Changed my mind</option>
                <option value="Ordered by mistake">Ordered by mistake</option>
                <option value="Need to change shipping address">Need to change shipping address</option>
                <option value="Found better alternative">Found better alternative</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="flex gap-3 pt-2">
              <Button variant="outline" className="flex-1" onClick={() => setCancelModalOrder(null)}>
                Keep Order
              </Button>
              <Button
                variant="destructive"
                className="flex-1"
                disabled={cancelling}
                onClick={handleCancelOrder}
              >
                {cancelling ? <Loader2 className="size-4 animate-spin" /> : "Confirm Cancellation"}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
