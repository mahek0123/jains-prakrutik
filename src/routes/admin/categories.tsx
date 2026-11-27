import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, Loader2, Tags } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { adminListCategoriesServerFn, adminSaveCategoryServerFn, adminDeleteCategoryServerFn } from "@/api/admin-actions";

export const Route = createFileRoute("/admin/categories")({
  head: () => ({ meta: [{ title: "Categories — Admin" }] }),
  component: AdminCategories,
});

const emptyCategory = {
  name: "",
  slug: "",
  short: "",
  description: "",
  image_url: "",
  sort_order: "0",
  active: true,
};

function AdminCategories() {
  const navigate = useNavigate();
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [editCategory, setEditCategory] = useState<any | null>(null);
  const [form, setForm] = useState({ ...emptyCategory });

  const token = () => localStorage.getItem("jp-admin-token") || "";

  const load = async () => {
    setLoading(true);
    try {
      const res = await adminListCategoriesServerFn({ data: token() });
      setCategories(res as any[]);
    } catch {
      navigate({ to: "/admin/login" });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const openAdd = () => {
    setEditCategory(null);
    setForm({ ...emptyCategory });
    setDialogOpen(true);
  };

  const openEdit = (c: any) => {
    setEditCategory(c);
    setForm({
      name: c.name,
      slug: c.slug,
      short: c.short || "",
      description: c.description || "",
      image_url: c.image_url || "",
      sort_order: String(c.sort_order || 0),
      active: !!c.active,
    });
    setDialogOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await adminSaveCategoryServerFn({
        data: {
          token: token(),
          id: editCategory?.id,
          category: {
            ...form,
            sort_order: Number(form.sort_order),
          },
        },
      });
      toast.success(editCategory ? "Category updated in database!" : "Category created in database!");
      setDialogOpen(false);
      load();
    } catch (err: any) {
      toast.error(err.message || "Failed to save category.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: number, name: string) => {
    if (!confirm(`Are you sure you want to delete category "${name}"?`)) return;
    try {
      await adminDeleteCategoryServerFn({ data: { token: token(), id } });
      toast.success("Category deleted.");
      load();
    } catch (err: any) {
      toast.error(err.message);
    }
  };

  const f = (k: string, v: unknown) => setForm((p) => ({ ...p, [k]: v }));
  const inp = "h-9 w-full rounded-lg border bg-white px-3 text-sm outline-none focus:ring-2 focus:ring-emerald-600 transition";

  return (
    <div className="p-6 md:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-zinc-900 tracking-tight">Categories</h1>
          <p className="text-sm text-zinc-500 mt-1">Organize storefront collections and navigation</p>
        </div>
        <Button onClick={openAdd} className="bg-emerald-600 hover:bg-emerald-700 text-white gap-2 shadow-xs cursor-pointer">
          <Plus className="size-4" /> Add Category
        </Button>
      </div>

      {/* Categories Table */}
      <div className="rounded-xl bg-white border border-zinc-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-zinc-50 text-xs uppercase tracking-wider text-zinc-500 border-b border-zinc-200">
              <tr>
                <th className="px-6 py-3 font-semibold">Image</th>
                <th className="px-6 py-3 font-semibold">Category Name</th>
                <th className="px-6 py-3 font-semibold">Short Label</th>
                <th className="px-6 py-3 font-semibold">Slug</th>
                <th className="px-6 py-3 font-semibold">Sort Order</th>
                <th className="px-6 py-3 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200">
              {loading ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center">
                    <Loader2 className="size-6 animate-spin mx-auto text-zinc-400" />
                  </td>
                </tr>
              ) : categories.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-zinc-400">
                    <Tags className="size-10 mx-auto mb-2 opacity-30" />
                    <p>No categories found.</p>
                  </td>
                </tr>
              ) : (
                categories.map((c: any) => (
                  <tr key={c.id} className="hover:bg-zinc-50/80 transition">
                    <td className="px-6 py-3">
                      {c.image_url ? (
                        <img
                          src={c.image_url}
                          alt={c.name}
                          className="size-10 rounded-lg object-cover border border-zinc-200 shadow-2xs"
                          onError={(e) => {
                            (e.target as HTMLElement).style.display = "none";
                          }}
                        />
                      ) : (
                        <div className="size-10 rounded-lg bg-zinc-100 flex items-center justify-center text-zinc-400">
                          <Tags className="size-4" />
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4 font-semibold text-zinc-900">{c.name}</td>
                    <td className="px-6 py-4 text-zinc-600">{c.short || c.name}</td>
                    <td className="px-6 py-4 text-xs font-mono text-zinc-500">{c.slug}</td>
                    <td className="px-6 py-4 text-zinc-600">{c.sort_order ?? 0}</td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => openEdit(c)}
                          className="p-1.5 rounded-md hover:bg-zinc-100 text-zinc-500 hover:text-zinc-900 cursor-pointer transition"
                          title="Edit Category"
                        >
                          <Pencil className="size-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(c.id, c.name)}
                          className="p-1.5 rounded-md hover:bg-red-50 text-zinc-500 hover:text-red-600 cursor-pointer transition"
                          title="Delete Category"
                        >
                          <Trash2 className="size-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Category Modal */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold">{editCategory ? "Edit Category" : "Add New Category"}</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSave} className="space-y-4 py-2">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">Category Name *</label>
              <input required value={form.name} onChange={(e) => f("name", e.target.value)} className={inp} placeholder="e.g. A2 Cow Ghee" />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">Slug *</label>
              <input required value={form.slug} onChange={(e) => f("slug", e.target.value)} className={inp} placeholder="e.g. a2-cow-ghee" />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">Short Header Name</label>
              <input value={form.short} onChange={(e) => f("short", e.target.value)} className={inp} placeholder="e.g. Ghee" />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">Description</label>
              <textarea value={form.description} onChange={(e) => f("description", e.target.value)} rows={2} className="w-full rounded-lg border bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-emerald-600" />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">Image URL / Path</label>
              <input value={form.image_url} onChange={(e) => f("image_url", e.target.value)} className={inp} placeholder="e.g. /uploads/categories/ghee/image-1.png" />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">Sort Order</label>
              <input type="number" value={form.sort_order} onChange={(e) => f("sort_order", e.target.value)} className={inp} />
            </div>
            <div className="flex justify-end gap-3 pt-2">
              <Button type="button" variant="outline" onClick={() => setDialogOpen(false)} className="cursor-pointer">
                Cancel
              </Button>
              <Button type="submit" disabled={saving} className="bg-emerald-600 hover:bg-emerald-700 text-white cursor-pointer shadow-xs">
                {saving ? <Loader2 className="size-4 animate-spin mr-2" /> : null}
                {editCategory ? "Update Category" : "Save Category"}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
