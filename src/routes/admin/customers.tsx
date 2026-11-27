import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Search, Loader2, Users } from "lucide-react";
import { adminListCustomersServerFn } from "@/api/admin-actions";
import { formatINR } from "@/lib/pricing";

export const Route = createFileRoute("/admin/customers")({
  head: () => ({ meta: [{ title: "Customers Directory — Admin" }] }),
  component: AdminCustomers,
});

function AdminCustomers() {
  const navigate = useNavigate();
  const [customers, setCustomers] = useState<any[]>([]);
  const [total, setTotal] = useState(0);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const token = () => localStorage.getItem("jp-admin-token") || "";

  const load = async () => {
    setLoading(true);
    try {
      const res = await adminListCustomersServerFn({
        data: { token: token(), search },
      });
      setCustomers(res.customers as any[]);
      setTotal(res.total);
    } catch {
      navigate({ to: "/admin/login" });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, [search]);

  return (
    <div className="p-6 md:p-8 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-zinc-900 tracking-tight">Customers Directory</h1>
        <p className="text-sm text-zinc-500 mt-1">{total} registered shoppers in MySQL database</p>
      </div>

      {/* Search Input */}
      <div className="relative max-w-sm">
        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-zinc-400">
          <Search className="size-4" />
        </div>
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by customer name, phone, or email..."
          className="h-10 w-full rounded-lg border bg-white pl-9 pr-4 text-sm outline-none focus:ring-2 focus:ring-emerald-600 transition"
        />
      </div>

      {/* Customers Table */}
      <div className="rounded-xl bg-white border border-zinc-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-zinc-50 text-xs uppercase tracking-wider text-zinc-500 border-b border-zinc-200">
              <tr>
                <th className="px-6 py-3 font-semibold">Customer</th>
                <th className="px-6 py-3 font-semibold">Phone</th>
                <th className="px-6 py-3 font-semibold">Email</th>
                <th className="px-6 py-3 font-semibold">Location</th>
                <th className="px-6 py-3 font-semibold">Orders Placed</th>
                <th className="px-6 py-3 font-semibold">Total Spent</th>
                <th className="px-6 py-3 font-semibold">Joined Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200">
              {loading ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center">
                    <Loader2 className="size-6 animate-spin mx-auto text-zinc-400" />
                  </td>
                </tr>
              ) : customers.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-zinc-400">
                    <Users className="size-10 mx-auto mb-2 opacity-30" />
                    <p>No customers found.</p>
                  </td>
                </tr>
              ) : (
                customers.map((c: any) => (
                  <tr key={c.id} className="hover:bg-zinc-50/80 transition">
                    <td className="px-6 py-4 font-semibold text-zinc-900">{c.name}</td>
                    <td className="px-6 py-4 text-zinc-600 font-mono text-xs">{c.phone}</td>
                    <td className="px-6 py-4 text-zinc-500 text-xs">{c.email || "—"}</td>
                    <td className="px-6 py-4 text-zinc-600">{c.city ? `${c.city}, ${c.state || "India"}` : "India"}</td>
                    <td className="px-6 py-4 text-zinc-900 font-semibold">{c.total_orders ?? 1}</td>
                    <td className="px-6 py-4 font-bold text-zinc-900">{formatINR(Number(c.total_spent ?? 0))}</td>
                    <td className="px-6 py-4 text-xs text-zinc-500">
                      {new Date(c.created_at).toLocaleDateString("en-IN")}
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
