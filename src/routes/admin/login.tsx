import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Loader2, Lock, Store, ShieldCheck, ArrowRight } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { adminLoginServerFn } from "@/api/admin-actions";

export const Route = createFileRoute("/admin/login")({
  head: () => ({
    meta: [
      { title: "Admin Sign In — JAIN'S PRAKRUTIK" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AdminLoginPage,
});

function AdminLoginPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("admin@jainsprakrutik.shop");
  const [password, setPassword] = useState("Admin@123");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await adminLoginServerFn({ data: { email, password } });
      localStorage.setItem("jp-admin-token", res.token);
      localStorage.setItem("jp-admin-data", JSON.stringify(res.admin));
      toast.success(`Welcome back, ${res.admin.name}!`);
      navigate({ to: "/admin/dashboard" });
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Invalid credentials.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex size-14 items-center justify-center rounded-2xl bg-emerald-600 mb-4 shadow-lg shadow-emerald-900/50">
            <Store className="size-7 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-white tracking-tight">JAIN'S PRAKRUTIK</h1>
          <p className="text-zinc-400 text-xs mt-1 uppercase tracking-widest font-semibold">Store Management Portal</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-zinc-900 rounded-2xl p-7 space-y-5 border border-zinc-800 shadow-2xl">
          <div className="flex items-center gap-2 pb-2 border-b border-zinc-800">
            <ShieldCheck className="size-4 text-emerald-400" />
            <span className="text-xs font-semibold text-zinc-300">Administrator Authentication</span>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-zinc-400">Email Address</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@jainsprakrutik.shop"
              className="w-full h-11 rounded-lg bg-zinc-800/80 border border-zinc-700 px-4 text-sm text-white placeholder:text-zinc-500 outline-none focus:ring-2 focus:ring-emerald-500 transition"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-zinc-400">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full h-11 rounded-lg bg-zinc-800/80 border border-zinc-700 px-4 text-sm text-white placeholder:text-zinc-500 outline-none focus:ring-2 focus:ring-emerald-500 transition"
            />
          </div>

          <Button
            type="submit"
            disabled={loading}
            className="w-full h-11 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-lg shadow-md transition cursor-pointer"
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <Loader2 className="size-4 animate-spin" /> Verifying...
              </span>
            ) : (
              <span className="flex items-center gap-2">
                <Lock className="size-4" /> Sign In to Dashboard <ArrowRight className="size-4 ml-1" />
              </span>
            )}
          </Button>

          <div className="rounded-lg bg-zinc-800/50 border border-zinc-700/60 p-3 text-xs text-zinc-400 space-y-1">
            <p className="font-semibold text-zinc-300">Initial Setup Credentials:</p>
            <p>Email: <span className="font-mono text-emerald-400">admin@jainsprakrutik.shop</span></p>
            <p>Password: <span className="font-mono text-emerald-400">Admin@123</span></p>
          </div>
        </form>

        <p className="text-center text-zinc-600 text-xs mt-6">
          Connected to MySQL backend · JAIN'S PRAKRUTIK
        </p>
      </div>
    </div>
  );
}
