import { createServerFn } from "@tanstack/react-start";
import { db } from "@/lib/db";
import { createAdminSession, getAdminSession, deleteAdminSession, type AdminSession } from "@/lib/admin-auth";
import { checkRateLimit } from "@/lib/rate-limit";
import { computeOrderTimeline } from "@/lib/order-utils";
import { serverStore } from "./store";
import bcrypt from "bcryptjs";

// ─── Admin Auth ───────────────────────────────────────────────

export const adminLoginServerFn = createServerFn({ method: "POST" })
  .validator((input: { email: string; password: string }) => {
    if (!input.email || !input.email.includes("@")) throw new Error("Valid email required.");
    if (!input.password || input.password.length < 6) throw new Error("Password must be at least 6 characters.");
    return input;
  })
  .handler(async ({ data }) => {
    const emailKey = data.email.toLowerCase().trim();
    const rate = checkRateLimit(`admin-login:${emailKey}`, 5, 15 * 60 * 1000);
    if (!rate.allowed) {
      throw new Error(`Too many login attempts. Please wait ${rate.retryAfterSeconds} seconds before trying again.`);
    }

    const admin = await db.queryOne<{ id: number; name: string; email: string; password: string; role: "superadmin" | "admin" | "manager"; active: number }>(
      "SELECT * FROM admin WHERE email = ? AND active = 1 LIMIT 1",
      [data.email.toLowerCase().trim()]
    );
    if (!admin) throw new Error("Invalid email or password.");
    
    const valid = await bcrypt.compare(data.password, admin.password);
    if (!valid) throw new Error("Invalid email or password.");

    // Update last login
    await db.execute("UPDATE admin SET last_login_at = NOW() WHERE id = ?", [admin.id]);

    const session: AdminSession = { id: admin.id, name: admin.name, email: admin.email, role: admin.role };
    const token = createAdminSession(session);
    return { success: true, token, admin: session };
  });

export const adminLogoutServerFn = createServerFn({ method: "POST" })
  .validator((token: string) => token)
  .handler(async ({ data: token }) => {
    deleteAdminSession(token);
    return { success: true };
  });

export const verifyAdminSessionServerFn = createServerFn({ method: "POST" })
  .validator((token: string) => token)
  .handler(async ({ data: token }) => {
    const session = getAdminSession(token);
    if (!session) throw new Error("Session expired. Please log in again.");
    return { valid: true, admin: session };
  });

// ─── Dashboard Stats ──────────────────────────────────────────

export const adminDashboardStatsServerFn = createServerFn({ method: "POST" })
  .validator((token: string) => token)
  .handler(async ({ data: token }) => {
    const session = getAdminSession(token);
    if (!session) throw new Error("Unauthorized.");

    const [ordersTotal] = await db.query<{ total: number; revenue: number }>(
      "SELECT COUNT(*) as total, COALESCE(SUM(total), 0) as revenue FROM orders WHERE status != 'Cancelled'"
    );
    const [ordersToday] = await db.query<{ total: number }>(
      "SELECT COUNT(*) as total FROM orders WHERE DATE(created_at) = CURDATE()"
    );
    const [products] = await db.query<{ total: number }>("SELECT COUNT(*) as total FROM products WHERE active = 1");
    const [customers] = await db.query<{ total: number }>("SELECT COUNT(*) as total FROM customers");
    const [pendingOrders] = await db.query<{ total: number }>(
      "SELECT COUNT(*) as total FROM orders WHERE status IN ('Confirmed', 'Packed')"
    );
    const recentOrders = await db.query<Record<string, unknown>>(
      "SELECT id, customer_name, customer_phone, total, status, created_at FROM orders ORDER BY created_at DESC LIMIT 10"
    );

    return {
      totalOrders: (ordersTotal as any)?.total ?? 0,
      totalRevenue: (ordersTotal as any)?.revenue ?? 0,
      todayOrders: (ordersToday as any)?.total ?? 0,
      totalProducts: (products as any)?.total ?? 0,
      totalCustomers: (customers as any)?.total ?? 0,
      pendingOrders: (pendingOrders as any)?.total ?? 0,
      recentOrders,
    };
  });

// ─── Products CRUD ────────────────────────────────────────────

export const adminListProductsServerFn = createServerFn({ method: "POST" })
  .validator((input: { token: string; page?: number; search?: string }) => input)
  .handler(async ({ data }) => {
    const session = getAdminSession(data.token);
    if (!session) throw new Error("Unauthorized.");
    const page = data.page ?? 1;
    const limit = 20;
    const offset = (page - 1) * limit;
    const search = data.search ? `%${data.search}%` : "%";
    const products = await db.query(
      "SELECT p.*, c.name as category_name FROM products p LEFT JOIN categories c ON p.category_id = c.id WHERE (p.name LIKE ? OR p.slug LIKE ?) ORDER BY p.sort_order ASC, p.created_at DESC LIMIT ? OFFSET ?",
      [search, search, limit, offset]
    );
    const normalized = (products as any[]).map((p) => {
      let images: string[] = [];
      if (Array.isArray(p.images)) {
        images = p.images;
      } else if (typeof p.images === "string") {
        try {
          images = JSON.parse(p.images);
        } catch {
          images = p.images ? [p.images] : [];
        }
      }
      return { ...p, images };
    });
    const [count] = await db.query<{ total: number }>(
      "SELECT COUNT(*) as total FROM products WHERE name LIKE ? OR slug LIKE ?",
      [search, search]
    );
    return { products: normalized, total: (count as any)?.total ?? 0, page, limit };
  });

export const adminGetProductServerFn = createServerFn({ method: "POST" })
  .validator((input: { token: string; id: number }) => input)
  .handler(async ({ data }) => {
    const session = getAdminSession(data.token);
    if (!session) throw new Error("Unauthorized.");
    const product = (await db.queryOne("SELECT * FROM products WHERE id = ?", [data.id])) as any;
    if (!product) throw new Error("Product not found.");
    if (typeof product.images === "string") {
      try {
        product.images = JSON.parse(product.images);
      } catch {
        product.images = product.images ? [product.images] : [];
      }
    } else if (!Array.isArray(product.images)) {
      product.images = [];
    }
    return product;
  });

export const adminSaveProductServerFn = createServerFn({ method: "POST" })
  .validator((input: { token: string; product: Record<string, unknown>; id?: number }) => {
    if (!input.product?.name || String(input.product.name).trim().length < 2) throw new Error("Product name is required.");
    if (!input.product?.slug) throw new Error("Product slug is required.");
    if (!input.product?.price || Number(input.product.price) <= 0) throw new Error("Valid price is required.");
    return input;
  })
  .handler(async ({ data }) => {
    const session = getAdminSession(data.token);
    if (!session) throw new Error("Unauthorized.");
    const p = data.product;
    const now = new Date().toISOString().slice(0, 19).replace("T", " ");

    if (data.id) {
      await db.execute(
        `UPDATE products SET name=?, slug=?, description=?, category_id=?, price=?, mrp=?, size=?, stock=?,
        ideal_for=?, country_of_origin=?, brand_name=?, ingredients=?, product_type=?, fssai_no=?, pack_of=?,
        delivery_days=?, how_to_use=?, images=?, variants=?, description_points=?, highlights=?,
        best_seller=?, new_arrival=?, active=?, sort_order=?, updated_at=? WHERE id=?`,
        [p.name, p.slug, p.description, p.category_id, p.price, p.mrp, p.size, p.stock ?? 0,
         p.ideal_for, p.country_of_origin ?? "India", p.brand_name, p.ingredients, p.product_type,
         p.fssai_no, p.pack_of ?? 1, p.delivery_days ?? "3-6 days", p.how_to_use,
         JSON.stringify(p.images ?? []), JSON.stringify(p.variants ?? []),
         JSON.stringify(p.description_points ?? []), JSON.stringify(p.highlights ?? []),
         p.best_seller ? 1 : 0, p.new_arrival ? 1 : 0, p.active !== false ? 1 : 0, p.sort_order ?? 0, now, data.id]
      );
      return { success: true, id: data.id, action: "updated" };
    } else {
      const result = await db.execute(
        `INSERT INTO products (name, slug, description, category_id, price, mrp, size, stock,
        ideal_for, country_of_origin, brand_name, ingredients, product_type, fssai_no, pack_of,
        delivery_days, how_to_use, images, variants, description_points, highlights,
        best_seller, new_arrival, active, sort_order, created_at, updated_at)
        VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`,
        [p.name, p.slug, p.description, p.category_id, p.price, p.mrp, p.size, p.stock ?? 0,
         p.ideal_for, p.country_of_origin ?? "India", p.brand_name, p.ingredients, p.product_type,
         p.fssai_no, p.pack_of ?? 1, p.delivery_days ?? "3-6 days", p.how_to_use,
         JSON.stringify(p.images ?? []), JSON.stringify(p.variants ?? []),
         JSON.stringify(p.description_points ?? []), JSON.stringify(p.highlights ?? []),
         p.best_seller ? 1 : 0, p.new_arrival ? 1 : 0, p.active !== false ? 1 : 0, p.sort_order ?? 0, now, now]
      );
      return { success: true, id: result.insertId, action: "created" };
    }
  });

export const adminDeleteProductServerFn = createServerFn({ method: "POST" })
  .validator((input: { token: string; id: number }) => input)
  .handler(async ({ data }) => {
    const session = getAdminSession(data.token);
    if (!session) throw new Error("Unauthorized.");
    await db.execute("UPDATE products SET deleted_at = NOW(), active = 0 WHERE id = ?", [data.id]);
    return { success: true };
  });

// ─── Categories CRUD ──────────────────────────────────────────

export const adminListCategoriesServerFn = createServerFn({ method: "POST" })
  .validator((token: string) => token)
  .handler(async ({ data: token }) => {
    const session = getAdminSession(token);
    if (!session) throw new Error("Unauthorized.");
    return db.query("SELECT * FROM categories ORDER BY sort_order ASC, name ASC");
  });

export const adminSaveCategoryServerFn = createServerFn({ method: "POST" })
  .validator((input: { token: string; category: Record<string, unknown>; id?: number }) => input)
  .handler(async ({ data }) => {
    const session = getAdminSession(data.token);
    if (!session) throw new Error("Unauthorized.");
    const c = data.category;
    const now = new Date().toISOString().slice(0, 19).replace("T", " ");
    if (data.id) {
      await db.execute(
        "UPDATE categories SET name=?, slug=?, short=?, description=?, image_url=?, sort_order=?, active=?, updated_at=? WHERE id=?",
        [c.name, c.slug, c.short, c.description, c.image_url, c.sort_order ?? 0, c.active !== false ? 1 : 0, now, data.id]
      );
      return { success: true, id: data.id };
    } else {
      const r = await db.execute(
        "INSERT INTO categories (name, slug, short, description, image_url, sort_order, active, created_at, updated_at) VALUES (?,?,?,?,?,?,?,?,?)",
        [c.name, c.slug, c.short, c.description, c.image_url, c.sort_order ?? 0, c.active !== false ? 1 : 0, now, now]
      );
      return { success: true, id: r.insertId };
    }
  });

export const adminDeleteCategoryServerFn = createServerFn({ method: "POST" })
  .validator((input: { token: string; id: number }) => input)
  .handler(async ({ data }) => {
    const session = getAdminSession(data.token);
    if (!session) throw new Error("Unauthorized.");
    await db.execute("DELETE FROM categories WHERE id = ?", [data.id]);
    return { success: true };
  });

// ─── Orders ───────────────────────────────────────────────────

export const adminListOrdersServerFn = createServerFn({ method: "POST" })
  .validator((input: { token: string; page?: number; status?: string; search?: string }) => input)
  .handler(async ({ data }) => {
    const session = getAdminSession(data.token);
    if (!session) throw new Error("Unauthorized.");
    const page = data.page ?? 1;
    const limit = 20;
    const offset = (page - 1) * limit;
    const statusClause = data.status && data.status !== "all" ? "AND status = ?" : "";
    const statusVal = data.status && data.status !== "all" ? [data.status] : [];
    const search = data.search ? `%${data.search}%` : "%";
    const orders = await db.query(
      `SELECT id, customer_name, customer_phone, customer_email, total, status, payment_method, created_at, estimated_delivery
       FROM orders WHERE (customer_name LIKE ? OR id LIKE ? OR customer_phone LIKE ?) ${statusClause}
       ORDER BY created_at DESC LIMIT ? OFFSET ?`,
      [search, search, search, ...statusVal, limit, offset]
    );
    const [count] = await db.query<{ total: number }>(
      `SELECT COUNT(*) as total FROM orders WHERE (customer_name LIKE ? OR id LIKE ? OR customer_phone LIKE ?) ${statusClause}`,
      [search, search, search, ...statusVal]
    );
    return { orders, total: (count as any)?.total ?? 0, page, limit };
  });

export const adminUpdateOrderStatusServerFn = createServerFn({ method: "POST" })
  .validator((input: { token: string; orderId: string; status: string }) => input)
  .handler(async ({ data }) => {
    const session = getAdminSession(data.token);
    if (!session) throw new Error("Unauthorized.");

    const validStatuses = ["Confirmed", "Packed", "Shipped", "Out for Delivery", "Delivered", "Cancelled"];
    if (!validStatuses.includes(data.status)) {
      throw new Error(`Invalid order status. Allowed: ${validStatuses.join(", ")}`);
    }

    const rows = await db.query<any>("SELECT * FROM orders WHERE id = ? LIMIT 1", [data.orderId]);
    const existing = rows[0];
    const timeline = computeOrderTimeline(data.status, existing?.created_at);

    await db.execute(
      "UPDATE orders SET status = ?, timeline = ?, updated_at = NOW() WHERE id = ?",
      [data.status, JSON.stringify(timeline), data.orderId]
    );

    const storeOrder = serverStore.orders.get(data.orderId);
    if (storeOrder) {
      storeOrder.status = data.status as any;
      storeOrder.timeline = timeline;
    }

    return { success: true, status: data.status, timeline };
  });

// ─── Customers ────────────────────────────────────────────────

export const adminListCustomersServerFn = createServerFn({ method: "POST" })
  .validator((input: { token: string; page?: number; search?: string }) => input)
  .handler(async ({ data }) => {
    const session = getAdminSession(data.token);
    if (!session) throw new Error("Unauthorized.");
    const page = data.page ?? 1;
    const limit = 20;
    const offset = (page - 1) * limit;
    const search = data.search ? `%${data.search}%` : "%";
    const customers = await db.query(
      "SELECT * FROM customers WHERE name LIKE ? OR phone LIKE ? OR email LIKE ? ORDER BY created_at DESC LIMIT ? OFFSET ?",
      [search, search, search, limit, offset]
    );
    const [count] = await db.query<{ total: number }>(
      "SELECT COUNT(*) as total FROM customers WHERE name LIKE ? OR phone LIKE ? OR email LIKE ?",
      [search, search, search]
    );
    return { customers, total: (count as any)?.total ?? 0, page, limit };
  });

// ─── Reviews ─────────────────────────────────────────────────

export const adminListReviewsServerFn = createServerFn({ method: "POST" })
  .validator((token: string) => token)
  .handler(async ({ data: token }) => {
    const session = getAdminSession(token);
    if (!session) throw new Error("Unauthorized.");
    return db.query("SELECT * FROM reviews ORDER BY created_at DESC LIMIT 100");
  });

export const adminToggleReviewApprovalServerFn = createServerFn({ method: "POST" })
  .validator((input: { token: string; id: number; approved: boolean }) => input)
  .handler(async ({ data }) => {
    const session = getAdminSession(data.token);
    if (!session) throw new Error("Unauthorized.");
    await db.execute("UPDATE reviews SET approved = ? WHERE id = ?", [data.approved ? 1 : 0, data.id]);
    return { success: true };
  });

// ─── Settings ────────────────────────────────────────────────

export const adminGetSettingsServerFn = createServerFn({ method: "POST" })
  .validator((token: string) => token)
  .handler(async ({ data: token }) => {
    const session = getAdminSession(token);
    if (!session) throw new Error("Unauthorized.");
    const rows = await db.query<{ key: string; value: string }>("SELECT `key`, `value`, `label`, `type`, `group` FROM settings ORDER BY `group`, `key`");
    return rows;
  });

export const adminSaveSettingServerFn = createServerFn({ method: "POST" })
  .validator((input: { token: string; key: string; value: string }) => input)
  .handler(async ({ data }) => {
    const session = getAdminSession(data.token);
    if (!session) throw new Error("Unauthorized.");
    await db.execute(
      "INSERT INTO settings (`key`, `value`, `updated_at`) VALUES (?, ?, NOW()) ON DUPLICATE KEY UPDATE `value` = VALUES(`value`), `updated_at` = NOW()",
      [data.key, data.value]
    );
    return { success: true };
  });

// ─── Coupons CRUD ─────────────────────────────────────────────

export const adminListCouponsServerFn = createServerFn({ method: "POST" })
  .validator((token: string) => token)
  .handler(async ({ data: token }) => {
    const session = getAdminSession(token);
    if (!session) throw new Error("Unauthorized.");
    return db.query("SELECT * FROM coupons ORDER BY created_at DESC");
  });

export const adminSaveCouponServerFn = createServerFn({ method: "POST" })
  .validator((input: { token: string; coupon: Record<string, unknown>; id?: number }) => input)
  .handler(async ({ data }) => {
    const session = getAdminSession(data.token);
    if (!session) throw new Error("Unauthorized.");
    const c = data.coupon;
    const now = new Date().toISOString().slice(0, 19).replace("T", " ");
    if (data.id) {
      await db.execute(
        "UPDATE coupons SET code=?, type=?, value=?, min_order=?, description=?, active=?, expires_at=?, updated_at=? WHERE id=?",
        [c.code, c.type, c.value, c.min_order ?? 0, c.description, c.active !== false ? 1 : 0, c.expires_at || null, now, data.id]
      );
    } else {
      await db.execute(
        "INSERT INTO coupons (code, type, value, min_order, description, active, expires_at, created_at, updated_at) VALUES (?,?,?,?,?,?,?,?,?)",
        [c.code, c.type, c.value, c.min_order ?? 0, c.description, c.active !== false ? 1 : 0, c.expires_at || null, now, now]
      );
    }
    return { success: true };
  });

// ─── Product Image Folder & File Management ────────────────────

export const adminUploadProductImagesServerFn = createServerFn({ method: "POST" })
  .validator((input: {
    token: string;
    slug: string;
    files: Array<{ name: string; dataUrl: string }>;
  }) => {
    if (!input.slug || !input.slug.trim()) throw new Error("Product slug is required to create a folder.");
    if (!input.files || input.files.length === 0 || input.files.length > 10) {
      throw new Error("You can upload between 1 and 10 images at once.");
    }
    return input;
  })
  .handler(async ({ data }) => {
    const session = getAdminSession(data.token);
    if (!session) throw new Error("Unauthorized.");

    const cleanSlug = data.slug.toLowerCase().trim().replace(/[^a-z0-9_-]/g, "-").replace(/^-+|-+$/g, "");
    if (!cleanSlug || cleanSlug.includes("..") || cleanSlug.length < 2) {
      throw new Error("Invalid product slug for image folder.");
    }

    const fs = await import("node:fs/promises");
    const path = await import("node:path");

    // Create a dedicated folder for each product: public/uploads/products/{cleanSlug}/
    const uploadDir = path.join(process.cwd(), "public", "uploads", "products", cleanSlug);
    await fs.mkdir(uploadDir, { recursive: true });

    const allowedExts = new Set([".jpg", ".jpeg", ".png", ".webp", ".svg", ".gif"]);
    const savedPaths: string[] = [];

    for (let i = 0; i < data.files.length; i++) {
      const file = data.files[i];
      let ext = ".jpg";
      let base64Data = file.dataUrl;

      // Extract mimetype if dataUrl format
      const matches = file.dataUrl.match(/^data:([A-Za-z-+\/]+);base64,(.+)$/);
      if (matches && matches.length === 3) {
        const mime = matches[1].toLowerCase();
        if (mime.includes("png")) ext = ".png";
        else if (mime.includes("webp")) ext = ".webp";
        else if (mime.includes("svg")) ext = ".svg";
        else if (mime.includes("gif")) ext = ".gif";
        base64Data = matches[2];
      } else {
        const rawExt = path.extname(file.name).toLowerCase();
        if (allowedExts.has(rawExt)) ext = rawExt;
      }

      if (!allowedExts.has(ext)) {
        ext = ".jpg"; // Sanitize extension
      }

      const buffer = Buffer.from(base64Data, "base64");
      if (buffer.length > 10 * 1024 * 1024) {
        throw new Error(`File "${file.name}" exceeds maximum allowed size of 10MB.`);
      }

      const timestamp = Date.now();
      const sanitizedBaseName = path.basename(file.name, path.extname(file.name)).replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 50) || "img";
      const fileName = `${sanitizedBaseName}-${timestamp}-${i + 1}${ext}`;
      const filePath = path.join(uploadDir, fileName);

      await fs.writeFile(filePath, buffer);
      savedPaths.push(`/uploads/products/${cleanSlug}/${fileName}`);
    }

    return {
      success: true,
      folder: `/uploads/products/${cleanSlug}/`,
      uploaded: savedPaths,
    };
  });

export const adminDeleteProductImageServerFn = createServerFn({ method: "POST" })
  .validator((input: { token: string; imagePath: string; productId?: number }) => input)
  .handler(async ({ data }) => {
    const session = getAdminSession(data.token);
    if (!session) throw new Error("Unauthorized.");

    if (data.imagePath && data.imagePath.startsWith("/uploads/products/")) {
      const fs = await import("node:fs/promises");
      const path = await import("node:path");
      const relative = data.imagePath.replace(/^\//, "");
      const fullPath = path.resolve(process.cwd(), "public", relative);
      const safeDir = path.resolve(process.cwd(), "public", "uploads", "products");

      // Prevent directory traversal attacks
      if (fullPath.startsWith(safeDir) && !relative.includes("..")) {
        try {
          await fs.unlink(fullPath);
        } catch {
          /* File may already be deleted */
        }
      } else {
        throw new Error("Unauthorized path traversal attempt.");
      }
    }

    // If productId provided, also remove image from MySQL database record
    if (data.productId) {
      const product = (await db.queryOne("SELECT images FROM products WHERE id = ?", [data.productId])) as any;
      if (product) {
        let imgs: string[] = [];
        try {
          imgs = Array.isArray(product.images) ? product.images : JSON.parse(product.images || "[]");
        } catch {
          imgs = [];
        }
        const updated = imgs.filter((p) => p !== data.imagePath);
        await db.execute("UPDATE products SET images = ?, updated_at = NOW() WHERE id = ?", [
          JSON.stringify(updated),
          data.productId,
        ]);
      }
    }

    return { success: true };
  });

export const adminListProductImagesServerFn = createServerFn({ method: "POST" })
  .validator((input: { token: string; slug: string }) => input)
  .handler(async ({ data }) => {
    const session = getAdminSession(data.token);
    if (!session) throw new Error("Unauthorized.");

    const cleanSlug = data.slug.toLowerCase().trim().replace(/[^a-z0-9_-]/g, "-");
    const fs = await import("node:fs/promises");
    const path = await import("node:path");
    const uploadDir = path.join(process.cwd(), "public", "uploads", "products", cleanSlug);

    try {
      const files = await fs.readdir(uploadDir);
      const images = files
        .filter((f) => /\.(jpg|jpeg|png|webp|gif|svg)$/i.test(f))
        .map((f) => `/uploads/products/${cleanSlug}/${f}`);
      return { folder: `/uploads/products/${cleanSlug}/`, images };
    } catch {
      return { folder: `/uploads/products/${cleanSlug}/`, images: [] };
    }
  });
