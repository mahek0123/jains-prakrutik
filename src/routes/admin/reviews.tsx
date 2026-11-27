import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Star, CheckCircle, XCircle, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { adminListReviewsServerFn, adminToggleReviewApprovalServerFn } from "@/api/admin-actions";

export const Route = createFileRoute("/admin/reviews")({
  head: () => ({ meta: [{ title: "Reviews Moderation — Admin" }] }),
  component: AdminReviews,
});

function AdminReviews() {
  const navigate = useNavigate();
  const [reviews, setReviews] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const token = () => localStorage.getItem("jp-admin-token") || "";

  const load = async () => {
    setLoading(true);
    try {
      const res = await adminListReviewsServerFn({ data: token() });
      setReviews(res as any[]);
    } catch {
      navigate({ to: "/admin/login" });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleToggle = async (id: number, currentApproved: boolean) => {
    try {
      await adminToggleReviewApprovalServerFn({
        data: { token: token(), id, approved: !currentApproved },
      });
      toast.success(!currentApproved ? "Review approved and visible on store!" : "Review hidden from store.");
      load();
    } catch (err: any) {
      toast.error(err.message || "Failed to update review status.");
    }
  };

  return (
    <div className="p-6 md:p-8 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-zinc-900 tracking-tight">Customer Reviews Moderation</h1>
        <p className="text-sm text-zinc-500 mt-1">Manage verified buyer testimonials appearing on your storefront</p>
      </div>

      {/* Reviews Table */}
      <div className="rounded-xl bg-white border border-zinc-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-zinc-50 text-xs uppercase tracking-wider text-zinc-500 border-b border-zinc-200">
              <tr>
                <th className="px-6 py-3 font-semibold">Reviewer</th>
                <th className="px-6 py-3 font-semibold">Product</th>
                <th className="px-6 py-3 font-semibold">Rating</th>
                <th className="px-6 py-3 font-semibold">Review Text</th>
                <th className="px-6 py-3 font-semibold">Status</th>
                <th className="px-6 py-3 font-semibold text-right">Moderation Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200">
              {loading ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center">
                    <Loader2 className="size-6 animate-spin mx-auto text-zinc-400" />
                  </td>
                </tr>
              ) : reviews.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-zinc-400">
                    No customer reviews to moderate.
                  </td>
                </tr>
              ) : (
                reviews.map((r: any) => (
                  <tr key={r.id} className="hover:bg-zinc-50/80 transition">
                    <td className="px-6 py-4 font-semibold text-zinc-900">{r.name}</td>
                    <td className="px-6 py-4 text-xs font-medium text-zinc-600">{r.product || "A2 Gir Cow Ghee"}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-0.5 text-amber-500">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className={`size-3.5 ${i < r.rating ? "fill-amber-400 text-amber-400" : "text-zinc-200"}`} />
                        ))}
                      </div>
                    </td>
                    <td className="px-6 py-4 max-w-sm text-zinc-700 italic text-xs leading-relaxed">
                      “{r.text}”
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${r.approved ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"}`}>
                        {r.approved ? "Approved" : "Pending"}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button
                        onClick={() => handleToggle(r.id, !!r.approved)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-semibold transition cursor-pointer ${
                          r.approved
                            ? "bg-red-50 text-red-700 hover:bg-red-100 border border-red-200"
                            : "bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200"
                        }`}
                      >
                        {r.approved ? (
                          <>
                            <XCircle className="size-3.5" /> Reject
                          </>
                        ) : (
                          <>
                            <CheckCircle className="size-3.5" /> Approve
                          </>
                        )}
                      </button>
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
