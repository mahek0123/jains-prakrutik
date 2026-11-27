import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Search, Loader2, Package, Filter, CheckCircle2, ChevronDown } from "lucide-react";
import { toast } from "sonner";
import { adminListOrdersServerFn, adminUpdateOrderStatusServerFn } from "@/api/admin-actions";
import { formatINR } from "@/lib/pricing";

export const Route = createFileRoute("/admin/orders")({
  head: () => ({ meta: [{ title: "Orders Management — Admin" }] }),
  component: AdminOrders,
});

const STATUSES = ["all", "Confirmed", "Packed", "Shipped", "Out for Delivery", "Delivered", "Cancelled"];

const STATUS_COLORS: Record<string, string> = {
  Confirmed: "bg-blue-100 text-blue-800 border-blue-200",
  Packed: "bg-purple-100 text-purple-800 border-purple-200",
  Shipped: "bg-yellow-100 text-yellow-800 border-yellow-200",
  "Out for Delivery": "bg-orange-100 text-orange-800 border-orange-200",
  Delivered: "bg-emerald-100 text-emerald-800 border-emerald-200",
  Cancelled: "bg-red-100 text-red-800 border-red-200",
};

function AdminOrders() {
  const navigate = useNavigate();
  const [orders, setOrders] = useState<any[]>([]);
  const [total, setTotal] = useState(0);
  const [statusFilter, setStatusFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const token = () => localStorage.getItem("jp-admin-token") || "";

  const load = async () => {
    setLoading(true);
    try {
      const res = await adminListOrdersServerFn({
        data: { token: token(), status: statusFilter, search },
      });
      setOrders(res.orders as any[]);
      setTotal(res.total);
    } catch {
      navigate({ to: "/admin/login" });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, [statusFilter, search]);

  const handleStatusChange = async (orderId: string, newStatus: string) => {
    setUpdatingId(orderId);
    try {
      await adminUpdateOrderStatusServerFn({
        data: { token: token(), orderId, status: newStatus },
      });
      toast.success(`Order #${orderId} marked as ${newStatus}`);
      load();
    } catch (err: any) {
      toast.error(err.message || "Failed to update status.");
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <div className="p-6 md:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-zinc-900 tracking-tight">Orders Management</h1>
          <p className="text-sm text-zinc-500 mt-1">{total} orders recorded in MySQL database</p>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2 border-b border-zinc-200 pb-3">
        {STATUSES.map((st) => (
          <button
            key={st}
            onClick={() => setStatusFilter(st)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition cursor-pointer ${
              statusFilter === st
                ? "bg-zinc-900 text-white shadow-xs"
                : "bg-white border text-zinc-600 hover:bg-zinc-100"
            }`}
          >
            {st}
          </button>
        ))}
      </div>

      {/* Search Input */}
      <div className="relative max-w-sm">
        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-zinc-400">
          <Search className="size-4" />
        </div>
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by Order ID, customer name, phone..."
          className="h-10 w-full rounded-lg border bg-white pl-9 pr-4 text-sm outline-none focus:ring-2 focus:ring-emerald-600 transition"
        />
      </div>

      {/* Orders Table */}
      <div className="rounded-xl bg-white border border-zinc-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-zinc-50 text-xs uppercase tracking-wider text-zinc-500 border-b border-zinc-200">
              <tr>
                <th className="px-6 py-3 font-semibold">Order ID</th>
                <th className="px-6 py-3 font-semibold">Customer</th>
                <th className="px-6 py-3 font-semibold">Amount</th>
                <th className="px-6 py-3 font-semibold">Payment</th>
                <th className="px-6 py-3 font-semibold">Status</th>
                <th className="px-6 py-3 font-semibold">Change Status</th>
                <th className="px-6 py-3 font-semibold">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200">
              {loading ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center">
                    <Loader2 className="size-6 animate-spin mx-auto text-zinc-400" />
                  </td>
                </tr>
              ) : orders.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-zinc-400">
                    <Package className="size-10 mx-auto mb-2 opacity-30" />
                    <p>No orders matching your criteria.</p>
                  </td>
                </tr>
              ) : (
                orders.map((o: any) => (
                  <tr key={o.id} className="hover:bg-zinc-50/80 transition">
                    <td className="px-6 py-4 font-mono font-bold text-zinc-900">#{o.id}</td>
                    <td className="px-6 py-4">
                      <p className="font-semibold text-zinc-900">{o.customer_name}</p>
                      <p className="text-xs text-zinc-500">{o.customer_phone}</p>
                    </td>
                    <td className="px-6 py-4 font-bold text-zinc-900">{formatINR(Number(o.total))}</td>
                    <td className="px-6 py-4">
                      <span
                        className={`text-xs font-semibold px-2.5 py-1 rounded-md inline-block ${
                          o.payment_method?.toLowerCase().includes("razorpay")
                            ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                            : "text-zinc-700 bg-zinc-100 border border-zinc-200"
                        }`}
                      >
                        {o.payment_method}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold border ${STATUS_COLORS[o.status] ?? "bg-zinc-100 text-zinc-700"}`}>
                        {o.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="relative inline-flex items-center">
                        <select
                          disabled={updatingId === o.id}
                          value={o.status}
                          onChange={(e) => handleStatusChange(o.id, e.target.value)}
                          className="h-8 appearance-none rounded-md border border-zinc-200 bg-white pl-2.5 pr-7 text-xs font-semibold text-zinc-800 shadow-2xs outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 cursor-pointer disabled:opacity-50"
                        >
                          <option value="Confirmed">Confirmed</option>
                          <option value="Packed">Packed</option>
                          <option value="Shipped">Shipped</option>
                          <option value="Out for Delivery">Out for Delivery</option>
                          <option value="Delivered">Delivered</option>
                          <option value="Cancelled">Cancelled</option>
                        </select>
                        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-2 text-zinc-500">
                          <ChevronDown className="size-3.5 stroke-[2.25]" />
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-xs text-zinc-500">
                      {new Date(o.created_at).toLocaleDateString("en-IN")}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
