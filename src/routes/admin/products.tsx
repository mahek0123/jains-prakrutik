import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, useRef } from "react";
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  ChevronLeft,
  ChevronRight,
  Loader2,
  Package,
  Upload,
  Image as ImageIcon,
  FolderOpen,
  CheckCircle2,
  Star,
  ExternalLink,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import {
  adminListProductsServerFn,
  adminSaveProductServerFn,
  adminDeleteProductServerFn,
  adminUploadProductImagesServerFn,
  adminDeleteProductImageServerFn,
  adminListProductImagesServerFn,
} from "@/api/admin-actions";
import { formatINR } from "@/lib/pricing";

export const Route = createFileRoute("/admin/products")({
  head: () => ({ meta: [{ title: "Products & Images — Admin" }] }),
  component: AdminProducts,
});

const emptyProduct = {
  name: "",
  slug: "",
  description: "",
  price: "",
  mrp: "",
  size: "",
  stock: "50",
  category_id: "1",
  brand_name: "Jains Prakrutik",
  ideal_for: "",
  country_of_origin: "India",
  ingredients: "",
  product_type: "",
  fssai_no: "21520043000048",
  pack_of: "1",
  delivery_days: "3-6 days",
  best_seller: false,
  new_arrival: false,
  active: true,
  sort_order: "0",
  images: [] as string[],
};

function AdminProducts() {
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [products, setProducts] = useState<any[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  // Modal & Edit State
  const [dialogOpen, setDialogOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [uploadingImages, setUploadingImages] = useState(false);
  const [editProduct, setEditProduct] = useState<any | null>(null);
  const [form, setForm] = useState({ ...emptyProduct });
  const [manualImageUrl, setManualImageUrl] = useState("");

  const token = () => localStorage.getItem("jp-admin-token") || "";

  const load = async (p = page, q = search) => {
    setLoading(true);
    try {
      const res = await adminListProductsServerFn({ data: { token: token(), page: p, search: q } });
      setProducts(res.products as any[]);
      setTotal(res.total);
    } catch {
      navigate({ to: "/admin/login" });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, [page, search]);

  const openAdd = () => {
    setEditProduct(null);
    setForm({ ...emptyProduct, images: [] });
    setManualImageUrl("");
    setDialogOpen(true);
  };

  const openEdit = async (p: any) => {
    setEditProduct(p);
    let currentImages: string[] = [];
    if (Array.isArray(p.images)) {
      currentImages = p.images;
    } else if (typeof p.images === "string") {
      try {
        currentImages = JSON.parse(p.images);
      } catch {
        currentImages = p.images ? [p.images] : [];
      }
    }

    setForm({
      name: p.name,
      slug: p.slug,
      description: p.description || "",
      price: String(p.price),
      mrp: String(p.mrp || ""),
      size: p.size || "",
      stock: String(p.stock || 0),
      category_id: String(p.category_id || 1),
      brand_name: p.brand_name || "Jains Prakrutik",
      ideal_for: p.ideal_for || "",
      country_of_origin: p.country_of_origin || "India",
      ingredients: p.ingredients || "",
      product_type: p.product_type || "",
      fssai_no: p.fssai_no || "21520043000048",
      pack_of: String(p.pack_of || 1),
      delivery_days: p.delivery_days || "3-6 days",
      best_seller: !!p.best_seller,
      new_arrival: !!p.new_arrival,
      active: !!p.active,
      sort_order: String(p.sort_order || 0),
      images: currentImages,
    });
    setManualImageUrl("");
    setDialogOpen(true);

    // Also fetch files existing on the server folder to synchronize
    if (p.slug) {
      try {
        const diskRes = await adminListProductImagesServerFn({
          data: { token: token(), slug: p.slug },
        });
        if (diskRes.images && diskRes.images.length > 0) {
          setForm((prev) => {
            const combined = Array.from(new Set([...prev.images, ...diskRes.images]));
            return { ...prev, images: combined };
          });
        }
      } catch {
        /* Ignore if folder not created yet */
      }
    }
  };

  // Auto-generate slug when name changes if adding new product
  const handleNameChange = (name: string) => {
    setForm((prev) => {
      const updates: any = { name };
      if (!editProduct && !prev.slug) {
        updates.slug = name
          .toLowerCase()
          .trim()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-|-$/g, "");
      }
      return { ...prev, ...updates };
    });
  };

  // Upload image files directly to the product's server folder
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    if (!form.slug.trim()) {
      toast.error("Please provide a product slug first so a folder can be created on the server.");
      return;
    }

    setUploadingImages(true);
    try {
      const filePayloads: Array<{ name: string; dataUrl: string }> = [];

      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const dataUrl = await new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result as string);
          reader.onerror = reject;
          reader.readAsDataURL(file);
        });
        filePayloads.push({ name: file.name, dataUrl });
      }

      const res = await adminUploadProductImagesServerFn({
        data: {
          token: token(),
          slug: form.slug.trim(),
          files: filePayloads,
        },
      });

      if (res.success && res.uploaded) {
        setForm((prev) => ({
          ...prev,
          images: [...prev.images, ...res.uploaded],
        }));
        toast.success(`Uploaded ${res.uploaded.length} image(s) to folder ${res.folder}`);
      }
    } catch (err: any) {
      toast.error(err.message || "Failed to upload images.");
    } finally {
      setUploadingImages(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  // Remove image from list and optionally delete from server disk
  const handleRemoveImage = async (imagePath: string) => {
    if (!confirm("Delete this image from the product folder?")) return;
    try {
      await adminDeleteProductImageServerFn({
        data: {
          token: token(),
          imagePath,
          productId: editProduct?.id,
        },
      });
      setForm((prev) => ({
        ...prev,
        images: prev.images.filter((img) => img !== imagePath),
      }));
      toast.success("Image removed.");
    } catch (err: any) {
      toast.error(err.message || "Error removing image.");
    }
  };

  // Set selected image as primary cover image (index 0)
  const handleSetCover = (index: number) => {
    if (index === 0) return;
    setForm((prev) => {
      const nextImages = [...prev.images];
      const [chosen] = nextImages.splice(index, 1);
      nextImages.unshift(chosen);
      return { ...prev, images: nextImages };
    });
    toast.info("Image set as primary cover.");
  };

  // Add image by manual URL
  const handleAddManualUrl = () => {
    const url = manualImageUrl.trim();
    if (!url) return;
    setForm((prev) => ({
      ...prev,
      images: [...prev.images, url],
    }));
    setManualImageUrl("");
    toast.success("Image URL added.");
  };

  // Save product to MySQL
  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await adminSaveProductServerFn({
        data: {
          token: token(),
          id: editProduct?.id,
          product: {
            ...form,
            price: Number(form.price),
            mrp: Number(form.mrp) || undefined,
            stock: Number(form.stock),
            pack_of: Number(form.pack_of),
            sort_order: Number(form.sort_order),
            category_id: form.category_id ? Number(form.category_id) : 1,
            images: form.images,
          },
        },
      });
      toast.success(editProduct ? "Product & images updated in MySQL!" : "Product & folder created in MySQL!");
      setDialogOpen(false);
      load();
    } catch (err: any) {
      toast.error(err.message || "Failed to save product.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: number, name: string) => {
    if (!confirm(`Are you sure you want to delete "${name}"?`)) return;
    try {
      await adminDeleteProductServerFn({ data: { token: token(), id } });
      toast.success("Product deleted.");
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
          <h1 className="text-2xl font-bold text-zinc-900 tracking-tight">Products & Image Management</h1>
          <p className="text-sm text-zinc-500 mt-1">
            {total} products · Stored in MySQL with server folder storage
          </p>
        </div>
        <Button onClick={openAdd} className="bg-emerald-600 hover:bg-emerald-700 text-white gap-2 shadow-xs cursor-pointer">
          <Plus className="size-4" /> Add Product
        </Button>
      </div>

      {/* Search Input */}
      <div className="relative max-w-sm">
        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-zinc-400">
          <Search className="size-4" />
        </div>
        <input
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          placeholder="Search products by name or slug..."
          className="h-10 w-full rounded-lg border bg-white pl-9 pr-4 text-sm outline-none focus:ring-2 focus:ring-emerald-600 transition"
        />
      </div>

      {/* Table */}
      <div className="rounded-xl bg-white border border-zinc-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-zinc-50 text-xs uppercase tracking-wider text-zinc-500 border-b border-zinc-200">
              <tr>
                <th className="px-6 py-3 font-semibold">Image & Product</th>
                <th className="px-6 py-3 font-semibold">Category</th>
                <th className="px-6 py-3 font-semibold">Price</th>
                <th className="px-6 py-3 font-semibold">Stock</th>
                <th className="px-6 py-3 font-semibold">Images Stored</th>
                <th className="px-6 py-3 font-semibold">Status</th>
                <th className="px-6 py-3 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200">
              {loading ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center">
                    <Loader2 className="size-6 animate-spin mx-auto text-zinc-400" />
                  </td>
                </tr>
              ) : products.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-zinc-400">
                    <Package className="size-10 mx-auto mb-2 opacity-30" />
                    <p>No products found.</p>
                  </td>
                </tr>
              ) : (
                products.map((p: any) => {
                  const coverImage = Array.isArray(p.images) && p.images.length > 0 ? p.images[0] : null;
                  const imgCount = Array.isArray(p.images) ? p.images.length : 0;
                  return (
                    <tr key={p.id} className="hover:bg-zinc-50/80 transition">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="size-12 shrink-0 rounded-lg border bg-zinc-100 overflow-hidden flex items-center justify-center">
                            {coverImage ? (
                              <img src={coverImage} alt={p.name} className="size-full object-cover" />
                            ) : (
                              <ImageIcon className="size-5 text-zinc-400" />
                            )}
                          </div>
                          <div>
                            <p className="font-semibold text-zinc-900 line-clamp-1">{p.name}</p>
                            <p className="text-xs text-zinc-400 font-mono mt-0.5">{p.slug}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-zinc-600">{p.category_name || "Wellness"}</td>
                      <td className="px-6 py-4 font-bold text-zinc-900">{formatINR(Number(p.price))}</td>
                      <td className="px-6 py-4 text-zinc-600">{p.stock}</td>
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full bg-zinc-100 text-zinc-700">
                          <ImageIcon className="size-3" /> {imgCount} {imgCount === 1 ? "image" : "images"}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${p.active ? "bg-emerald-100 text-emerald-800" : "bg-zinc-100 text-zinc-600"}`}>
                          {p.active ? "Active" : "Draft"}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => openEdit(p)}
                            className="p-1.5 rounded-md hover:bg-zinc-100 text-zinc-500 hover:text-zinc-900 cursor-pointer transition"
                            title="Edit Product & Manage Images"
                          >
                            <Pencil className="size-4" />
                          </button>
                          <button
                            onClick={() => handleDelete(p.id, p.name)}
                            className="p-1.5 rounded-md hover:bg-red-50 text-zinc-500 hover:text-red-600 cursor-pointer transition"
                            title="Delete Product"
                          >
                            <Trash2 className="size-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Bar */}
        {total > 20 && (
          <div className="flex items-center justify-between border-t border-zinc-200 px-6 py-3 text-sm text-zinc-500">
            <span>Showing {Math.min((page - 1) * 20 + 1, total)}–{Math.min(page * 20, total)} of {total}</span>
            <div className="flex gap-1">
              <button disabled={page === 1} onClick={() => setPage((p) => p - 1)} className="p-1 rounded hover:bg-zinc-100 disabled:opacity-30 cursor-pointer">
                <ChevronLeft className="size-4" />
              </button>
              <button disabled={page * 20 >= total} onClick={() => setPage((p) => p + 1)} className="p-1 rounded hover:bg-zinc-100 disabled:opacity-30 cursor-pointer">
                <ChevronRight className="size-4" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Add / Edit Product Modal */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold flex items-center justify-between">
              <span>{editProduct ? `Edit Product: ${editProduct.name}` : "Add New Product"}</span>
            </DialogTitle>
          </DialogHeader>

          <form onSubmit={handleSave} className="space-y-6 py-2">
            {/* ── SECTION 1: Product Images & Server Folder ── */}
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-4 sm:p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-emerald-200/60 pb-3">
                <div>
                  <h3 className="font-bold text-sm text-emerald-950 flex items-center gap-2">
                    <ImageIcon className="size-4 text-emerald-700" />
                    Product Images & Server Folder
                  </h3>
                  <p className="text-xs text-zinc-600 mt-0.5">
                    Server directory:{" "}
                    <span className="font-mono bg-white px-2 py-0.5 rounded border border-zinc-200 text-zinc-800">
                      /public/uploads/products/{form.slug ? form.slug.toLowerCase().replace(/[^a-z0-9_-]/g, "-") : "{product-slug}"}/
                    </span>
                  </p>
                </div>

                {/* Upload Button */}
                <div>
                  <input
                    type="file"
                    ref={fileInputRef}
                    multiple
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                  <Button
                    type="button"
                    disabled={uploadingImages}
                    onClick={() => fileInputRef.current?.click()}
                    className="bg-emerald-700 hover:bg-emerald-800 text-white text-xs gap-1.5 cursor-pointer shadow-xs"
                  >
                    {uploadingImages ? (
                      <Loader2 className="size-3.5 animate-spin" />
                    ) : (
                      <Upload className="size-3.5" />
                    )}
                    {uploadingImages ? "Saving to server..." : "Upload New Images"}
                  </Button>
                </div>
              </div>

              {/* Images Grid */}
              {form.images.length > 0 ? (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
                  {form.images.map((imgUrl, index) => (
                    <div
                      key={`${imgUrl}-${index}`}
                      className="group relative rounded-lg border bg-white overflow-hidden shadow-xs hover:border-emerald-500 transition"
                    >
                      <div className="aspect-square w-full bg-zinc-100 flex items-center justify-center overflow-hidden">
                        <img src={imgUrl} alt={`Product ${index + 1}`} className="size-full object-cover" />
                      </div>

                      {/* Primary Cover Badge */}
                      {index === 0 ? (
                        <span className="absolute top-1.5 left-1.5 inline-flex items-center gap-1 rounded bg-emerald-700 px-1.5 py-0.5 text-[10px] font-bold text-white shadow-xs">
                          <Star className="size-2.5 fill-white" /> Cover
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleSetCover(index)}
                          className="absolute top-1.5 left-1.5 opacity-0 group-hover:opacity-100 rounded bg-zinc-900/80 hover:bg-emerald-700 text-white px-1.5 py-0.5 text-[10px] font-medium transition cursor-pointer"
                        >
                          Set Cover
                        </button>
                      )}

                      {/* Delete Button */}
                      <button
                        type="button"
                        onClick={() => handleRemoveImage(imgUrl)}
                        className="absolute top-1.5 right-1.5 opacity-0 group-hover:opacity-100 size-6 rounded bg-red-600 hover:bg-red-700 text-white flex items-center justify-center transition cursor-pointer"
                        title="Delete image file"
                      >
                        <Trash2 className="size-3" />
                      </button>

                      <div className="p-1.5 text-[10px] font-mono text-zinc-500 truncate bg-white border-t">
                        {imgUrl.split("/").pop()}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="py-6 text-center text-zinc-500 bg-white/70 rounded-lg border border-dashed border-emerald-200">
                  <FolderOpen className="size-8 mx-auto text-emerald-600 mb-1 opacity-70" />
                  <p className="text-xs font-semibold text-zinc-700">No images saved for this product yet.</p>
                  <p className="text-[11px] text-zinc-500">
                    Click "Upload New Images" above. A dedicated folder will automatically be created on the server.
                  </p>
                </div>
              )}

              {/* Optional: Add image via URL */}
              <div className="flex gap-2 pt-1">
                <input
                  type="text"
                  value={manualImageUrl}
                  onChange={(e) => setManualImageUrl(e.target.value)}
                  placeholder="Or paste an existing image URL or path..."
                  className="h-8 flex-1 rounded-md border bg-white px-3 text-xs outline-none focus:ring-1 focus:ring-emerald-600"
                />
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={handleAddManualUrl}
                  className="h-8 text-xs cursor-pointer"
                >
                  Add URL
                </Button>
              </div>
            </div>

            {/* ── SECTION 2: General Information ── */}
            <div className="grid grid-cols-2 gap-3">
              <div className="col-span-2 space-y-1">
                <label className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">Product Name *</label>
                <input
                  required
                  value={form.name}
                  onChange={(e) => handleNameChange(e.target.value)}
                  className={inp}
                  placeholder="e.g. A2 Gir Cow Ghee"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">
                  Product Slug (Folder Name) *
                </label>
                <input
                  required
                  value={form.slug}
                  onChange={(e) => f("slug", e.target.value)}
                  className={`${inp} font-mono`}
                  placeholder="e.g. a2-gir-cow-ghee"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">Size / Weight</label>
                <input value={form.size} onChange={(e) => f("size", e.target.value)} className={inp} placeholder="e.g. 500 ml or 1 Liter" />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">Sale Price (₹) *</label>
                <input required type="number" value={form.price} onChange={(e) => f("price", e.target.value)} className={inp} placeholder="e.g. 1699" />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">MRP (₹)</label>
                <input type="number" value={form.mrp} onChange={(e) => f("mrp", e.target.value)} className={inp} placeholder="e.g. 1899" />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">Stock Available</label>
                <input type="number" value={form.stock} onChange={(e) => f("stock", e.target.value)} className={inp} />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">Pack Quantity</label>
                <input type="number" value={form.pack_of} onChange={(e) => f("pack_of", e.target.value)} className={inp} />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">Product Type</label>
                <input value={form.product_type} onChange={(e) => f("product_type", e.target.value)} className={inp} placeholder="e.g. Bilona Ghee (Ayurvedic)" />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">FSSAI License No</label>
                <input value={form.fssai_no} onChange={(e) => f("fssai_no", e.target.value)} className={inp} />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">Country of Origin</label>
                <input value={form.country_of_origin} onChange={(e) => f("country_of_origin", e.target.value)} className={inp} />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">Delivery Time</label>
                <input value={form.delivery_days} onChange={(e) => f("delivery_days", e.target.value)} className={inp} placeholder="e.g. 3-6 days" />
              </div>

              <div className="col-span-2 space-y-1">
                <label className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">Ideal For</label>
                <input value={form.ideal_for} onChange={(e) => f("ideal_for", e.target.value)} className={inp} placeholder="e.g. Daily cooking, Ayurvedic wellness, immunity" />
              </div>

              <div className="col-span-2 space-y-1">
                <label className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">Ingredients</label>
                <input value={form.ingredients} onChange={(e) => f("ingredients", e.target.value)} className={inp} placeholder="e.g. 100% Pure A2 Gir Cow Curd Churned Butter" />
              </div>

              <div className="col-span-2 space-y-1">
                <label className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">Description</label>
                <textarea
                  value={form.description}
                  onChange={(e) => f("description", e.target.value)}
                  rows={3}
                  className="w-full rounded-lg border bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-emerald-600 transition"
                  placeholder="Detailed description of the product, benefits, and ritual..."
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-5 pt-2 border-t border-zinc-100">
              <label className="flex items-center gap-2 text-sm font-medium cursor-pointer">
                <input type="checkbox" checked={form.best_seller} onChange={(e) => f("best_seller", e.target.checked)} className="size-4 accent-emerald-600" />
                <span>Best Seller Badge</span>
              </label>
              <label className="flex items-center gap-2 text-sm font-medium cursor-pointer">
                <input type="checkbox" checked={form.new_arrival} onChange={(e) => f("new_arrival", e.target.checked)} className="size-4 accent-emerald-600" />
                <span>New Arrival Badge</span>
              </label>
              <label className="flex items-center gap-2 text-sm font-medium cursor-pointer">
                <input type="checkbox" checked={form.active} onChange={(e) => f("active", e.target.checked)} className="size-4 accent-emerald-600" />
                <span>Active on Store</span>
              </label>
            </div>

            <div className="flex justify-end gap-3 pt-3 border-t border-zinc-100">
              <Button type="button" variant="outline" onClick={() => setDialogOpen(false)} className="cursor-pointer">
                Cancel
              </Button>
              <Button type="submit" disabled={saving || uploadingImages} className="bg-emerald-600 hover:bg-emerald-700 text-white cursor-pointer shadow-xs">
                {saving ? <Loader2 className="size-4 animate-spin mr-2" /> : null}
                {editProduct ? "Update Product & Images" : "Save Product to MySQL"}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
