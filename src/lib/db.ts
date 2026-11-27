import mysql from "mysql2/promise";
import bcrypt from "bcryptjs";
import { products as catalogProducts, categories as catalogCategories, reviews as catalogReviews } from "@/data/catalog";

// MySQL connection pool
let pool: mysql.Pool | null = null;
let useMock = false;

function getPool(): mysql.Pool {
  if (!pool) {
    const dbUrl = process.env.DATABASE_URL;
    if (dbUrl) {
      pool = mysql.createPool(dbUrl + "?waitForConnections=true&connectionLimit=10&queueLimit=0");
    } else {
      pool = mysql.createPool({
        host: process.env.DB_HOST || "localhost",
        port: parseInt(process.env.DB_PORT || "3306"),
        user: process.env.DB_USER || "root",
        password: process.env.DB_PASSWORD || "",
        database: process.env.DB_NAME || "jains_prakrutik",
        waitForConnections: true,
        connectionLimit: 10,
        queueLimit: 0,
        charset: "utf8mb4",
        timezone: "+00:00",
      });
    }
  }
  return pool;
}

// ── In-Memory Fallback State (Active when MySQL server is unreachable) ──
interface MockDbState {
  admin: Array<{ id: number; name: string; email: string; password: string; role: "superadmin" | "admin" | "manager"; active: number; last_login_at?: string }>;
  products: Array<any>;
  categories: Array<any>;
  orders: Array<any>;
  customers: Array<any>;
  reviews: Array<any>;
  coupons: Array<any>;
  settings: Map<string, { key: string; value: string; label: string; type: string; group: string }>;
}

declare global {
  var __JP_MOCK_DB__: MockDbState | undefined;
}

function getMockDb(): MockDbState {
  if (!globalThis.__JP_MOCK_DB__) {
    // Hash default admin password "Admin@123"
    const hash = bcrypt.hashSync("Admin@123", 10);
    const admin = [
      {
        id: 1,
        name: "Super Admin",
        email: "admin@jainsprakrutik.shop",
        password: hash,
        role: "superadmin" as const,
        active: 1,
      },
    ];

    const categories = catalogCategories.map((c, i) => ({
      id: i + 1,
      name: c.name,
      slug: c.slug,
      short: c.short,
      description: c.blurb,
      image_url: c.image,
      sort_order: i + 1,
      active: 1,
    }));

    const products = catalogProducts.map((p, i) => {
      const cat = categories.find((c) => c.slug === p.category);
      return {
        id: i + 1,
        name: p.name,
        slug: p.slug,
        description: p.description,
        category_id: cat ? cat.id : 1,
        category_name: cat ? cat.name : "Wellness",
        brand_id: 1,
        brand_name: p.brandName || "Jains Prakrutik",
        price: p.price,
        mrp: p.mrp || p.price,
        size: p.size,
        stock: 50,
        ideal_for: p.idealFor || "Daily Wellness",
        country_of_origin: p.countryOfOrigin || "India",
        ingredients: p.ingredients || "Pure Ayurvedic Actives",
        product_type: p.productType || "Natural Ayurvedic",
        fssai_no: p.fssaiNo || "21520043000048",
        pack_of: p.packOf || 1,
        delivery_days: p.deliveryDays || "3-6 days",
        how_to_use: p.howToUse || "Apply or consume as advised.",
        images: p.images,
        variants: p.variants || [],
        description_points: p.descriptionPoints || [],
        highlights: p.highlights || [],
        best_seller: p.bestSeller ? 1 : 0,
        new_arrival: p.newArrival ? 1 : 0,
        active: 1,
        sort_order: i + 1,
        created_at: new Date().toISOString(),
      };
    });

    const customers: any[] = [];
    const orders: any[] = [];
    const reviews: any[] = [];

    const coupons = [
      { id: 1, code: "EXTRA300", type: "flat", value: 300, min_order: 800, description: "Extra ₹300 off on checkout orders above ₹800", active: 1, created_at: new Date().toISOString() },
      { id: 2, code: "WELCOME50", type: "percent", value: 15, min_order: 500, description: "Special 15% promotional discount on your cart", active: 1, created_at: new Date().toISOString() },
      { id: 3, code: "FREESHIP", type: "shipping", value: 0, min_order: 0, description: "100% Free Shipping nationwide", active: 1, created_at: new Date().toISOString() },
    ];

    const settings = new Map<string, { key: string; value: string; label: string; type: string; group: string }>([
      ["site_name", { key: "site_name", value: "JAIN'S PRAKRUTIK", label: "Store Name", type: "string", group: "general" }],
      ["site_email", { key: "site_email", value: "jainsprakrutik@gmail.com", label: "Contact Email", type: "string", group: "general" }],
      ["site_phone", { key: "site_phone", value: "+91 - 9322222251", label: "Contact Phone", type: "string", group: "general" }],
      ["fssai_no", { key: "fssai_no", value: "21520043000048", label: "FSSAI License", type: "string", group: "general" }],
      ["free_shipping_threshold", { key: "free_shipping_threshold", value: "0", label: "Free Shipping Min (₹)", type: "number", group: "shipping" }],
      ["cod_enabled", { key: "cod_enabled", value: "1", label: "Cash on Delivery", type: "boolean", group: "payment" }],
      ["promo_banner", { key: "promo_banner", value: "Free Shipping Across India 🌿 100% Natural & Traditional Methods 🌿 24/7 Customer Support", label: "Header Ticker Text", type: "string", group: "general" }],
    ]);

    globalThis.__JP_MOCK_DB__ = { admin, products, categories, orders, customers, reviews, coupons, settings };
  }
  return globalThis.__JP_MOCK_DB__;
}

// ── Mock SQL Execution ──
function executeMockQuery<T>(sql: string, values: any[] = []): T[] {
  const mock = getMockDb();
  const s = sql.trim().toUpperCase();

  // Admin select
  if (s.startsWith("SELECT * FROM ADMIN WHERE EMAIL")) {
    const email = String(values[0] || "").toLowerCase().trim();
    const found = mock.admin.find((a) => a.email.toLowerCase() === email && a.active === 1);
    return (found ? [found] : []) as T[];
  }

  // Dashboard stats & order queries
  if (s.includes("FROM ORDERS WHERE STATUS != 'CANCELLED'")) {
    const valid = mock.orders.filter((o) => o.status !== "Cancelled");
    const revenue = valid.reduce((sum, o) => sum + Number(o.total || 0), 0);
    return [{ total: valid.length, revenue }] as T[];
  }
  if (s.includes("FROM ORDERS WHERE DATE(CREATED_AT) = CURDATE()")) {
    return [{ total: mock.orders.length }] as T[];
  }
  if (s.includes("FROM ORDERS WHERE STATUS IN ('CONFIRMED', 'PACKED')")) {
    const pending = mock.orders.filter((o) => o.status === "Confirmed" || o.status === "Packed");
    return [{ total: pending.length }] as T[];
  }
  if (s.includes("SELECT COUNT(*) AS TOTAL FROM ORDERS")) {
    return [{ total: mock.orders.length }] as T[];
  }
  if (s.includes("FROM ORDERS WHERE") && (s.includes("ID = ?") || s.includes("TRACKING_NUMBER = ?") || s.includes("CUSTOMER_PHONE = ?") || s.includes("PHONE = ?"))) {
    const q = String(values[0] || "").toUpperCase().trim();
    const phone = String(values[2] || values[1] || values[0] || "").replace(/[^0-9]/g, "").slice(-10);
    const matches = mock.orders.filter((o) => {
      const oId = String(o.id || "").toUpperCase().trim();
      const oTrack = String(o.tracking_number || "").toUpperCase().trim();
      const oPhone = String(o.customer_phone || "").replace(/[^0-9]/g, "").slice(-10);
      return oId === q || oTrack === q || (phone.length === 10 && oPhone === phone);
    });
    return matches as T[];
  }
  if (s.startsWith("SELECT ID, CUSTOMER_NAME") && s.includes("FROM ORDERS")) {
    const search = values[0] ? String(values[0]).replace(/%/g, "").toLowerCase() : "";
    let list = [...mock.orders];
    if (search) {
      list = list.filter((o) => o.customer_name?.toLowerCase().includes(search) || o.id?.toLowerCase().includes(search) || o.customer_phone?.includes(search));
    }
    return list as T[];
  }
  if (s.includes("FROM ORDERS")) {
    return mock.orders as T[];
  }

  // Customers queries
  if (s.includes("FROM CUSTOMERS WHERE PHONE = ?")) {
    const phone = String(values[0] || "").replace(/[^0-9]/g, "").slice(-10);
    const found = mock.customers.find((c) => String(c.phone || "").replace(/[^0-9]/g, "").slice(-10) === phone);
    return (found ? [found] : []) as T[];
  }
  if (s.includes("FROM CUSTOMERS")) {
    if (s.includes("COUNT(*)")) return [{ total: mock.customers.length }] as T[];
    const search = values[0] ? String(values[0]).replace(/%/g, "").toLowerCase() : "";
    let list = mock.customers;
    if (search) list = list.filter((c) => c.name?.toLowerCase().includes(search) || c.phone?.includes(search));
    return list as T[];
  }

  // Products
  if (s.startsWith("SELECT P.*") || s.includes("FROM PRODUCTS")) {
    if (s.includes("COUNT(*)")) return [{ total: mock.products.length }] as T[];
    if (s.includes("WHERE P.SLUG = ?") || s.includes("WHERE SLUG = ?")) {
      const slug = String(values[0] || "").toLowerCase().trim();
      const p = mock.products.find((x) => x.slug === slug || x.slug?.toLowerCase().includes(slug));
      return (p ? [p] : []) as T[];
    }
    if (s.includes("WHERE P.CATEGORY_ID = ?") || s.includes("WHERE CATEGORY_ID = ?")) {
      const catId = Number(values[0]);
      return mock.products.filter((p) => p.category_id === catId && p.active === 1) as T[];
    }
    if (s.includes("WHERE P.ACTIVE = 1") || s.includes("WHERE ACTIVE = 1")) {
      return mock.products.filter((p) => p.active === 1) as T[];
    }
    const search = values[0] ? String(values[0]).replace(/%/g, "").toLowerCase() : "";
    let list = mock.products;
    if (search) list = list.filter((p) => p.name?.toLowerCase().includes(search) || p.slug?.toLowerCase().includes(search));
    return list as T[];
  }
  if (s.startsWith("SELECT * FROM PRODUCTS WHERE ID =")) {
    const id = Number(values[0]);
    const p = mock.products.find((x) => x.id === id);
    return (p ? [p] : []) as T[];
  }

  // Categories
  if (s.includes("FROM CATEGORIES WHERE SLUG = ?")) {
    const slug = String(values[0] || "").toLowerCase().trim();
    const c = mock.categories.find((x) => x.slug === slug || (slug === "wood-pressed-oils" && x.slug === "wood-pressed-oil"));
    return (c ? [c] : []) as T[];
  }
  if (s.includes("FROM CATEGORIES")) {
    return mock.categories as T[];
  }

  // Reviews
  if (s.includes("FROM REVIEWS")) {
    return mock.reviews as T[];
  }

  // Coupons
  if (s.includes("FROM COUPONS")) {
    return mock.coupons as T[];
  }

  // Settings
  if (s.includes("FROM SETTINGS")) {
    return Array.from(mock.settings.values()) as T[];
  }

  return [] as T[];
}

function executeMockMutation(sql: string, values: any[] = []): { insertId: number; affectedRows: number } {
  const mock = getMockDb();
  const s = sql.trim().toUpperCase();

  // Admin last login update
  if (s.startsWith("UPDATE ADMIN SET LAST_LOGIN_AT")) {
    return { insertId: 0, affectedRows: 1 };
  }

  // Orders creation
  if (s.startsWith("INSERT INTO ORDERS")) {
    const orderRecord = {
      id: values[0],
      tracking_number: values[1],
      carrier: values[2],
      status: values[3],
      customer_id: values[4],
      customer_name: values[5],
      customer_phone: values[6],
      customer_email: values[7],
      address: values[8],
      city: values[9],
      state: values[10],
      pincode: values[11],
      payment_method: values[12],
      items: typeof values[13] === "string" ? JSON.parse(values[13]) : (values[13] || []),
      subtotal: Number(values[14] || 0),
      discount: Number(values[15] || 0),
      coupon_code: values[16],
      shipping: Number(values[17] || 0),
      total: Number(values[18] || 0),
      estimated_delivery: values[19],
      timeline: typeof values[20] === "string" ? JSON.parse(values[20]) : (values[20] || []),
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    mock.orders.unshift(orderRecord);
    return { insertId: 1, affectedRows: 1 };
  }

  // Orders update status or cancel or payment
  if (s.startsWith("UPDATE ORDERS SET")) {
    const id = values[values.length - 1];
    const order = mock.orders.find((o) => o.id === id);
    if (order) {
      if (s.includes("PAYMENT_METHOD = ?")) {
        order.payment_method = values[0];
      }
      if (s.includes("STATUS = ?")) {
        order.status = values[s.includes("PAYMENT_METHOD = ?") ? 1 : 0];
      } else if (s.includes("STATUS = 'CONFIRMED'")) {
        order.status = "Confirmed";
      }
      if (s.includes("CANCEL_REASON = ?")) {
        order.cancel_reason = values[1];
      }
      if (s.includes("TIMELINE = ?")) {
        const timeVal = values.find((v) => typeof v === "string" && v.startsWith("["));
        if (timeVal) {
          order.timeline = JSON.parse(timeVal);
        }
      }
      order.updated_at = new Date().toISOString();
    }
    return { insertId: 0, affectedRows: 1 };
  }

  // Customers insertion
  if (s.startsWith("INSERT INTO CUSTOMERS")) {
    const newId = mock.customers.length + 1;
    const custRecord = {
      id: newId,
      name: values[0],
      phone: values[1],
      email: values[2],
      address: values[3],
      city: values[4],
      state: values[5],
      pincode: values[6],
      total_orders: Number(values[7] || 1),
      total_spent: Number(values[8] || 0),
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    mock.customers.push(custRecord);
    return { insertId: newId, affectedRows: 1 };
  }

  // Customers update
  if (s.startsWith("UPDATE CUSTOMERS SET")) {
    const id = Number(values[values.length - 1]);
    const cust = mock.customers.find((c) => c.id === id);
    if (cust) {
      cust.name = values[0];
      if (values[1]) cust.email = values[1];
      cust.address = values[2];
      cust.city = values[3];
      cust.state = values[4];
      cust.pincode = values[5];
      cust.total_orders = (cust.total_orders || 0) + 1;
      cust.total_spent = (cust.total_spent || 0) + Number(values[6] || 0);
      cust.updated_at = new Date().toISOString();
    }
    return { insertId: id, affectedRows: 1 };
  }

  // Products save
  if (s.startsWith("UPDATE PRODUCTS SET")) {
    const id = Number(values[values.length - 1]);
    const p = mock.products.find((x) => x.id === id);
    if (p) {
      p.name = values[0];
      p.slug = values[1];
      p.description = values[2];
      p.category_id = values[3];
      p.price = values[4];
      p.mrp = values[5];
      p.size = values[6];
      p.stock = values[7];
      p.ideal_for = values[8];
      p.brand_name = values[10];
      p.ingredients = values[11];
      p.product_type = values[12];
      p.best_seller = values[20];
      p.new_arrival = values[21];
      p.active = values[22];
    }
    return { insertId: id, affectedRows: 1 };
  }
  if (s.startsWith("INSERT INTO PRODUCTS")) {
    const newId = mock.products.length + 1;
    const cat = mock.categories.find((c) => c.id === values[3]);
    mock.products.unshift({
      id: newId,
      name: values[0],
      slug: values[1],
      description: values[2],
      category_id: values[3],
      category_name: cat ? cat.name : "Wellness",
      price: values[4],
      mrp: values[5],
      size: values[6],
      stock: values[7],
      ideal_for: values[8],
      country_of_origin: values[9],
      brand_name: values[10],
      ingredients: values[11],
      product_type: values[12],
      fssai_no: values[13],
      pack_of: values[14],
      delivery_days: values[15],
      how_to_use: values[16],
      best_seller: values[21],
      new_arrival: values[22],
      active: values[23],
      images: [],
      created_at: new Date().toISOString(),
    });
    return { insertId: newId, affectedRows: 1 };
  }
  if (s.startsWith("UPDATE PRODUCTS SET DELETED_AT")) {
    const id = Number(values[0]);
    const idx = mock.products.findIndex((x) => x.id === id);
    if (idx !== -1) mock.products.splice(idx, 1);
    return { insertId: 0, affectedRows: 1 };
  }

  // Orders update
  if (s.startsWith("UPDATE ORDERS SET")) {
    const orderId = String(values[values.length - 1]);
    const ord = mock.orders.find((x) => x.id === orderId);
    if (ord) {
      if (values[0]) ord.status = values[0];
      if (values[1] && typeof values[1] === "string" && values[1].startsWith("[")) {
        try {
          ord.timeline = JSON.parse(values[1]);
        } catch {
          ord.timeline = values[1];
        }
      }
      ord.updated_at = new Date().toISOString();
    }
    return { insertId: 0, affectedRows: ord ? 1 : 0 };
  }

  // Categories
  if (s.startsWith("INSERT INTO CATEGORIES")) {
    const newId = mock.categories.length + 1;
    mock.categories.push({ id: newId, name: values[0], slug: values[1], short: values[2], description: values[3], image_url: values[4], sort_order: values[5], active: values[6] });
    return { insertId: newId, affectedRows: 1 };
  }
  if (s.startsWith("UPDATE CATEGORIES SET")) {
    const id = Number(values[values.length - 1]);
    const c = mock.categories.find((x) => x.id === id);
    if (c) { c.name = values[0]; c.slug = values[1]; c.short = values[2]; c.description = values[3]; }
    return { insertId: id, affectedRows: 1 };
  }
  if (s.startsWith("DELETE FROM CATEGORIES")) {
    const id = Number(values[0]);
    const idx = mock.categories.findIndex((x) => x.id === id);
    if (idx !== -1) mock.categories.splice(idx, 1);
    return { insertId: 0, affectedRows: 1 };
  }

  // Review approval
  if (s.startsWith("UPDATE REVIEWS SET APPROVED")) {
    const approved = values[0];
    const id = Number(values[1]);
    const r = mock.reviews.find((x) => x.id === id);
    if (r) r.approved = approved;
    return { insertId: 0, affectedRows: 1 };
  }

  // Settings
  if (s.includes("INSERT INTO SETTINGS")) {
    const key = values[0];
    const val = values[1];
    const existing = mock.settings.get(key);
    if (existing) {
      existing.value = val;
    } else {
      mock.settings.set(key, { key, value: val, label: key, type: "string", group: "general" });
    }
    return { insertId: 0, affectedRows: 1 };
  }

  // Coupons
  if (s.startsWith("INSERT INTO COUPONS")) {
    const newId = mock.coupons.length + 1;
    mock.coupons.push({ id: newId, code: values[0], type: values[1], value: values[2], min_order: values[3], description: values[4], active: values[5] });
    return { insertId: newId, affectedRows: 1 };
  }

  return { insertId: 1, affectedRows: 1 };
}

// ── Public Database Query Functions ──
export async function query<T = unknown>(sql: string, values?: unknown[]): Promise<T[]> {
  if (useMock) {
    return executeMockQuery<T>(sql, values);
  }
  try {
    const p = getPool();
    const [rows] = await p.execute(sql, values);
    return rows as T[];
  } catch (err: any) {
    // If MySQL connection fails (e.g. server offline or refused), fallback to in-memory state
    if (err?.code === "ECONNREFUSED" || err?.code === "ENOTFOUND" || err?.code === "ER_ACCESS_DENIED_ERROR" || !process.env.DB_HOST) {
      useMock = true;
      return executeMockQuery<T>(sql, values);
    }
    throw err;
  }
}

export async function queryOne<T = unknown>(sql: string, values?: unknown[]): Promise<T | null> {
  const rows = await query<T>(sql, values);
  return rows[0] ?? null;
}

export async function execute(sql: string, values?: unknown[]): Promise<{ insertId: number; affectedRows: number }> {
  if (useMock) {
    return executeMockMutation(sql, values);
  }
  try {
    const p = getPool();
    const [result] = await p.execute(sql, values);
    return result as { insertId: number; affectedRows: number };
  } catch (err: any) {
    if (err?.code === "ECONNREFUSED" || err?.code === "ENOTFOUND" || err?.code === "ER_ACCESS_DENIED_ERROR" || !process.env.DB_HOST) {
      useMock = true;
      return executeMockMutation(sql, values);
    }
    throw err;
  }
}

export const db = { query, queryOne, execute };
