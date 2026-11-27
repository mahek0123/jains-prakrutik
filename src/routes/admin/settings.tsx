import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Settings, Save, Loader2, Check } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { adminGetSettingsServerFn, adminSaveSettingServerFn } from "@/api/admin-actions";

export const Route = createFileRoute("/admin/settings")({
  head: () => ({ meta: [{ title: "Store Settings — Admin" }] }),
  component: AdminSettings,
});

function AdminSettings() {
  const navigate = useNavigate();
  const [settings, setSettings] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [savingKey, setSavingKey] = useState<string | null>(null);

  const token = () => localStorage.getItem("jp-admin-token") || "";

  const load = async () => {
    setLoading(true);
    try {
      const res = await adminGetSettingsServerFn({ data: token() });
      const map: Record<string, string> = {};
      (res as any[]).forEach((s) => {
        map[s.key] = s.value;
      });
      setSettings(map);
    } catch {
      navigate({ to: "/admin/login" });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleSave = async (key: string, value: string) => {
    setSavingKey(key);
    try {
      await adminSaveSettingServerFn({
        data: { token: token(), key, value },
      });
      toast.success("Setting updated in database!");
    } catch (err: any) {
      toast.error(err.message || "Failed to update setting.");
    } finally {
      setSavingKey(null);
    }
  };

  const fields = [
    { key: "site_name", label: "Store Name", desc: "Display name in header, invoice, and footer" },
    { key: "site_email", label: "Customer Support Email", desc: "Contact email for support inquiries" },
    { key: "site_phone", label: "Support Phone & WhatsApp", desc: "Customer care hotline (e.g. +91 - 9322222251)" },
    { key: "fssai_no", label: "FSSAI License Number", desc: "Printed on all product detail specifications" },
    { key: "free_shipping_threshold", label: "Free Shipping Threshold (₹)", desc: "Minimum cart value for ₹0 shipping (0 = always free)" },
    { key: "cod_enabled", label: "Cash on Delivery (1 = Yes, 0 = No)", desc: "Enable COD option on checkout screen" },
    { key: "promo_banner", label: "Announcement Ticker Marquee", desc: "Scrolling promotional announcement text" },
  ];

  const inp = "h-10 w-full rounded-lg border bg-white px-3 text-sm outline-none focus:ring-2 focus:ring-emerald-600 transition";

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <div className="size-8 animate-spin rounded-full border-4 border-zinc-200 border-t-emerald-600" />
      </div>
    );
  }

  return (
    <div className="p-6 md:p-8 space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl font-bold text-zinc-900 tracking-tight">Store Configuration & Settings</h1>
        <p className="text-sm text-zinc-500 mt-1">Global e-commerce options stored in MySQL settings table</p>
      </div>

      <div className="rounded-xl bg-white border border-zinc-200 shadow-xs divide-y divide-zinc-200">
        {fields.map((f) => (
          <div key={f.key} className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="max-w-md">
              <label className="text-sm font-bold text-zinc-900 block">{f.label}</label>
              <p className="text-xs text-zinc-500 mt-0.5">{f.desc}</p>
            </div>
            <div className="flex items-center gap-2 flex-1 max-w-md">
              <input
                value={settings[f.key] ?? ""}
                onChange={(e) => setSettings({ ...settings, [f.key]: e.target.value })}
                className={inp}
              />
              <Button
                size="sm"
                disabled={savingKey === f.key}
                onClick={() => handleSave(f.key, settings[f.key] ?? "")}
                className="bg-zinc-900 hover:bg-zinc-800 text-white shrink-0 cursor-pointer"
              >
                {savingKey === f.key ? (
                  <Loader2 className="size-4 animate-spin" />
                ) : (
                  <span className="flex items-center gap-1.5">
                    <Save className="size-3.5" /> Save
                  </span>
                )}
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
