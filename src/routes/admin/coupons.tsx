import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Plus, Tag, Loader2, ChevronDown } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { adminListCouponsServerFn, adminSaveCouponServerFn } from "@/api/admin-actions";
import { formatINR } from "@/lib/pricing";

export const Route = createFileRoute("/admin/coupons")({
  head: () => ({ meta: [{ title: "Coupons & Offers — Admin" }] }),
  component: AdminCoupons,
});

const emptyCoupon = {
  code: "",
  type: "flat",
  value: "",
  min_order: "0",
  description: "",
  active: true,
};

function AdminCoupons() {
  const navigate = useNavigate();
  const [coupons, setCoupons] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({ ...emptyCoupon });

  const token = () => localStorage.getItem("jp-admin-token") || "";

  const load = async () => {
    setLoading(true);
    try {
      const res = await adminListCouponsServerFn({ data: token() });
      setCoupons(res as any[]);
    } catch {
      navigate({ to: "/admin/login" });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await adminSaveCouponServerFn({
        data: {
          token: token(),
          coupon: {
            ...form,
            code: form.code.trim().toUpperCase(),
            value: Number(form.value),
            min_order: Number(form.min_order),
          },
        },
      });
      toast.success("Coupon saved in database!");
      setDialogOpen(false);
      setForm({ ...emptyCoupon });
      load();
    } catch (err: any) {
      toast.error(err.message || "Failed to save coupon.");
    } finally {
      setSaving(false);
    }
  };

  const f = (k: string, v: unknown) => setForm((p) => ({ ...p, [k]: v }));
  const inp = "h-9 w-full rounded-lg border bg-white px-3 text-sm outline-none focus:ring-2 focus:ring-emerald-600 transition";

  return (
    <div className="p-6 md:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-zinc-900 tracking-tight">Coupons & Promotional Offers</h1>
          <p className="text-sm text-zinc-500 mt-1">Discount codes applicable during checkout in MySQL database</p>
        </div>
        <Button onClick={() => setDialogOpen(true)} className="bg-emerald-600 hover:bg-emerald-700 text-white gap-2 shadow-xs cursor-pointer">
          <Plus className="size-4" /> Add Coupon
        </Button>
      </div>

      {/* Coupons Table */}
      <div className="rounded-xl bg-white border border-zinc-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-zinc-50 text-xs uppercase tracking-wider text-zinc-500 border-b border-zinc-200">
              <tr>
                <th className="px-6 py-3 font-semibold">Coupon Code</th>
                <th className="px-6 py-3 font-semibold">Discount Type</th>
                <th className="px-6 py-3 font-semibold">Discount Value</th>
                <th className="px-6 py-3 font-semibold">Min Order</th>
                <th className="px-6 py-3 font-semibold">Description</th>
                <th className="px-6 py-3 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200">
              {loading ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center">
                    <Loader2 className="size-6 animate-spin mx-auto text-zinc-400" />
                  </td>
                </tr>
              ) : coupons.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-zinc-400">
                    <Tag className="size-10 mx-auto mb-2 opacity-30" />
                    <p>No coupons available.</p>
                  </td>
                </tr>
              ) : (
                coupons.map((c: any) => (
                  <tr key={c.id || c.code} className="hover:bg-zinc-50/80 transition">
                    <td className="px-6 py-4 font-mono font-bold text-zinc-900 text-xs tracking-wider bg-zinc-50/60">
                      {c.code}
                    </td>
                    <td className="px-6 py-4 capitalize text-zinc-600">{c.type}</td>
                    <td className="px-6 py-4 font-bold text-emerald-700">
                      {c.type === "percent" ? `${c.value}% OFF` : c.type === "shipping" ? "Free Shipping" : `₹${c.value} OFF`}
                    </td>
                    <td className="px-6 py-4 text-zinc-600 font-medium">
                      {Number(c.min_order) > 0 ? formatINR(Number(c.min_order)) : "No minimum"}
                    </td>
                    <td className="px-6 py-4 text-xs text-zinc-600">{c.description || "—"}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${c.active ? "bg-emerald-100 text-emerald-800" : "bg-zinc-100 text-zinc-600"}`}>
                        {c.active ? "Active" : "Inactive"}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Coupon Modal */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold">Create Promo Coupon</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSave} className="space-y-4 py-2">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">Coupon Code *</label>
              <input required value={form.code} onChange={(e) => f("code", e.target.value.toUpperCase())} className={`${inp} uppercase font-mono`} placeholder="e.g. FESTIVE200" />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">Discount Type</label>
              <div className="relative inline-flex items-center w-full">
                <select value={form.type} onChange={(e) => f("type", e.target.value)} className={`${inp} appearance-none pr-8 cursor-pointer`}>
                  <option value="flat">Flat ₹ (Rupees Discount)</option>
                  <option value="percent">Percent % Discount</option>
                  <option value="shipping">Free Shipping</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3 text-zinc-500">
                  <ChevronDown className="size-4 stroke-[2.25]" />
                </div>
              </div>
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">Discount Amount / % *</label>
              <input required type="number" value={form.value} onChange={(e) => f("value", e.target.value)} className={inp} placeholder="e.g. 200 for ₹200 off, or 10 for 10%" />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">Minimum Cart Amount (₹)</label>
              <input type="number" value={form.min_order} onChange={(e) => f("min_order", e.target.value)} className={inp} placeholder="e.g. 999" />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">Offer Description</label>
              <input value={form.description} onChange={(e) => f("description", e.target.value)} className={inp} placeholder="e.g. Save ₹200 on orders above ₹999" />
            </div>
            <div className="flex justify-end gap-3 pt-2">
              <Button type="button" variant="outline" onClick={() => setDialogOpen(false)} className="cursor-pointer">
                Cancel
              </Button>
              <Button type="submit" disabled={saving} className="bg-emerald-600 hover:bg-emerald-700 text-white cursor-pointer shadow-xs">
                {saving ? <Loader2 className="size-4 animate-spin mr-2" /> : null}
                Save Coupon
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
