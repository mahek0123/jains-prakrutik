import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ShoppingCart, Package, Users, IndianRupee, Clock, ArrowUpRight, TrendingUp } from "lucide-react";
import { adminDashboardStatsServerFn } from "@/api/admin-actions";
import { formatINR } from "@/lib/pricing";

export const Route = createFileRoute("/admin/dashboard")({
  head: () => ({ meta: [{ title: "Dashboard — Admin" }] }),
  component: AdminDashboard,
});

const STATUS_COLORS: Record<string, string> = {
  Confirmed: "bg-blue-100 text-blue-800",
  Packed: "bg-purple-100 text-purple-800",
  Shipped: "bg-yellow-100 text-yellow-800",
  "Out for Delivery": "bg-orange-100 text-orange-800",
  Delivered: "bg-emerald-100 text-emerald-800",
  Cancelled: "bg-red-100 text-red-800",
};

function AdminDashboard() {
  const navigate = useNavigate();
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("jp-admin-token");
    if (!token) {
      navigate({ to: "/admin/login" });
      return;
    }
    adminDashboardStatsServerFn({ data: token })
      .then(setStats)
      .catch(() => navigate({ to: "/admin/login" }))
      .finally(() => setLoading(false));
  }, [navigate]);

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <div className="size-8 animate-spin rounded-full border-4 border-zinc-200 border-t-emerald-600" />
      </div>
    );
  }

  const statCards = [
    { label: "Total Revenue", value: formatINR(Number(stats?.totalRevenue ?? 0)), icon: IndianRupee, color: "text-emerald-600", bg: "bg-emerald-50", change: "+14% this month" },
    { label: "Total Orders", value: String(stats?.totalOrders ?? 0), icon: ShoppingCart, color: "text-blue-600", bg: "bg-blue-50", change: `${stats?.todayOrders ?? 0} today` },
    { label: "Total Customers", value: String(stats?.totalCustomers ?? 0), icon: Users, color: "text-purple-600", bg: "bg-purple-50", change: "Active shoppers" },
    { label: "Pending Orders", value: String(stats?.pendingOrders ?? 0), icon: Clock, color: "text-amber-600", bg: "bg-amber-50", change: "Needs fulfillment" },
  ];

  return (
    <div className="p-6 md:p-8 space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-zinc-900 tracking-tight">Dashboard Overview</h1>
        <p className="text-sm text-zinc-500 mt-1">Real-time metrics, active orders, and sales activity across India.</p>
      </div>

      {/* KPI Stats Grid */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {statCards.map((s) => (
          <div key={s.label} className="rounded-xl bg-white border border-zinc-200 p-5 shadow-xs transition hover:shadow-md">
            <div className={`inline-flex size-10 items-center justify-center rounded-lg ${s.bg} mb-3`}>
              <s.icon className={`size-5 ${s.color}`} />
            </div>
            <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">{s.label}</p>
            <p className="mt-1 text-2xl font-bold text-zinc-900">{s.value}</p>
            <p className="mt-2 text-xs text-zinc-400 flex items-center gap-1">
              <TrendingUp className="size-3 text-emerald-600" /> {s.change}
            </p>
          </div>
        ))}
      </div>

      {/* Recent Orders Section */}
      <div className="rounded-xl bg-white border border-zinc-200 shadow-xs overflow-hidden">
        <div className="border-b border-zinc-200 px-6 py-4 flex items-center justify-between">
          <div>
            <h2 className="font-bold text-zinc-900">Recent Customer Orders</h2>
            <p className="text-xs text-zinc-500">Latest transactions from your storefront</p>
          </div>
          <button
            onClick={() => navigate({ to: "/admin/orders" })}
            className="text-xs font-semibold text-emerald-700 hover:underline flex items-center gap-1 cursor-pointer"
          >
            View all orders <ArrowUpRight className="size-3" />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-zinc-50 text-xs uppercase tracking-wider text-zinc-500 border-b border-zinc-200">
              <tr>
                <th className="px-6 py-3 font-semibold">Order ID</th>
                <th className="px-6 py-3 font-semibold">Customer</th>
                <th className="px-6 py-3 font-semibold">Phone</th>
                <th className="px-6 py-3 font-semibold">Amount</th>
                <th className="px-6 py-3 font-semibold">Status</th>
                <th className="px-6 py-3 font-semibold">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200">
              {((stats?.recentOrders as any[]) ?? []).map((o: any) => (
                <tr key={o.id} className="hover:bg-zinc-50/80 transition">
                  <td className="px-6 py-4 font-mono font-semibold text-zinc-900">#{o.id}</td>
                  <td className="px-6 py-4 font-medium text-zinc-900">{o.customer_name}</td>
                  <td className="px-6 py-4 text-zinc-600">{o.customer_phone}</td>
                  <td className="px-6 py-4 font-bold text-zinc-900">{formatINR(Number(o.total))}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${STATUS_COLORS[o.status] ?? "bg-zinc-100 text-zinc-700"}`}>
                      {o.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-xs text-zinc-500">{new Date(o.created_at).toLocaleDateString("en-IN")}</td>
                </tr>
              ))}
              {!((stats?.recentOrders as any[]) ?? []).length && (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-zinc-400">
                    No orders registered in the system yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
