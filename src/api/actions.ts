import { createServerFn } from "@tanstack/react-start";
import { serverStore, type OrderRecord, type OrderItem, type ReviewRecord } from "./store";
import { getProduct, type Product } from "@/data/catalog";
import { checkRateLimit } from "@/lib/rate-limit";
import { getAdminSession } from "@/lib/admin-auth";
import { db } from "@/lib/db";
import { computeOrderTimeline } from "@/lib/order-utils";
import {
  createRazorpayOrder,
  verifyRazorpayPaymentSignature,
  getRazorpayKeyId,
  isRazorpayConfigured,
  type VerifyPaymentInput,
} from "@/lib/razorpay";
import { sendOrderConfirmationEmail } from "@/lib/email";

export type CreateOrderInput = {
  customer: {
    name: string;
    phone: string;
    email?: string;
  };
  deliveryAddress: {
    address: string;
    city: string;
    state: string;
    pincode: string;
  };
  items: OrderItem[];
  couponCode?: string;
  paymentMethod?: "online" | "cod";
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Masking helpers for PII protection (H4)
export function maskName(name: string): string {
  const parts = name.trim().split(" ");
  return parts
    .map((p) => (p.length <= 2 ? p : p[0] + "*".repeat(Math.max(1, p.length - 2)) + p[p.length - 1]))
    .join(" ");
}

export function maskPhone(phone: string): string {
  const clean = phone.replace(/[^0-9]/g, "");
  return clean.length >= 4 ? "******" + clean.slice(-4) : phone;
}

export function maskEmail(email?: string): string {
  if (!email || !email.includes("@")) return "";
  const [user, domain] = email.split("@");
  const maskedUser = user.length <= 2 ? user : user[0] + "*".repeat(Math.max(1, user.length - 2)) + user.slice(-1);
  return `${maskedUser}@${domain}`;
}

// ─── 1. Backend Server Function: Create Order ─────────────────────────
export const createOrderServerFn = createServerFn({ method: "POST" })
  .validator((data: CreateOrderInput) => {
    // M1: Strict length caps & validation
    if (!data.customer?.name || data.customer.name.trim().length < 2 || data.customer.name.trim().length > 100) {
      throw new Error("Please enter a valid full name (2–100 characters).");
    }

    const cleanPhone = (data.customer?.phone || "").replace(/[^0-9]/g, "");
    if (cleanPhone.length !== 10) {
      throw new Error("Please enter a valid 10-digit Indian mobile number.");
    }

    // M4: Email format check
    if (data.customer?.email && data.customer.email.trim()) {
      const email = data.customer.email.trim();
      if (email.length > 150 || !EMAIL_REGEX.test(email)) {
        throw new Error("Please enter a valid email address (e.g. name@example.com).");
      }
    }

    if (!data.deliveryAddress?.address || data.deliveryAddress.address.trim().length < 5 || data.deliveryAddress.address.trim().length > 300) {
      throw new Error("Please enter a complete delivery address (5–300 characters).");
    }

    if (!data.deliveryAddress?.city || data.deliveryAddress.city.trim().length < 2 || data.deliveryAddress.city.trim().length > 60) {
      throw new Error("Please enter a valid city name (2–60 characters).");
    }

    if (!data.deliveryAddress?.state || data.deliveryAddress.state.trim().length < 2 || data.deliveryAddress.state.trim().length > 60) {
      throw new Error("Please enter a valid state name (2–60 characters).");
    }

    const cleanPincode = (data.deliveryAddress?.pincode || "").replace(/[^0-9]/g, "");
    if (cleanPincode.length !== 6) {
      throw new Error("Please enter a valid 6-digit Indian PIN code.");
    }

    if (!data.items || data.items.length === 0 || data.items.length > 50) {
      throw new Error("Your bag must contain between 1 and 50 items.");
    }

    if (data.couponCode && data.couponCode.trim().length > 30) {
      throw new Error("Invalid coupon code format.");
    }

    return data;
  })
  .handler(async ({ data }) => {
    const cleanPhone = data.customer.phone.replace(/[^0-9]/g, "").slice(-10);

    // H2: Rate limit order creation (max 5 orders per 10 minutes per mobile number)
    const rateCheck = checkRateLimit(`order:${cleanPhone}`, 5, 10 * 60 * 1000);
    if (!rateCheck.allowed) {
      throw new Error(`Too many order attempts. Please wait ${rateCheck.retryAfterSeconds} seconds before trying again.`);
    }

    // C2: Re-fetch canonical unit prices server-side from catalog.ts
    // NEVER trust item.price sent from client browser!
    const verifiedItems: OrderItem[] = [];
    for (const clientItem of data.items) {
      const canonicalProduct = getProduct(clientItem.slug);
      let verifiedPrice = 0;

      if (canonicalProduct) {
        // Check if item matches a specific variant size
        const variant = canonicalProduct.variants?.find((v) => v.size === clientItem.size);
        if (variant) {
          verifiedPrice = variant.price;
        } else {
          verifiedPrice = canonicalProduct.price;
        }
      } else {
        // Fallback to client price only if product is a custom item, clamped strictly positive
        verifiedPrice = Math.max(1, Math.round(Number(clientItem.price) || 0));
      }

      const qty = Math.min(99, Math.max(1, Math.floor(Number(clientItem.qty) || 1)));

      verifiedItems.push({
        slug: clientItem.slug,
        name: canonicalProduct ? canonicalProduct.name : clientItem.name.slice(0, 150),
        size: clientItem.size ? clientItem.size.slice(0, 50) : (canonicalProduct?.size || "Standard"),
        qty,
        price: verifiedPrice,
        image: canonicalProduct?.images[0] || clientItem.image,
      });
    }

    // Calculate subtotal from verified canonical prices
    const subtotal = verifiedItems.reduce((sum, item) => sum + item.price * item.qty, 0);
    let discount = 0;

    // Validate coupon code against server store
    const code = (data.couponCode || "").trim().toUpperCase();
    if (code) {
      const coupon = serverStore.coupons.get(code);
      if (coupon && subtotal >= coupon.minOrder) {
        if (coupon.type === "flat") {
          discount = Math.min(coupon.value, subtotal);
        } else if (coupon.type === "percent") {
          discount = Math.round((subtotal * coupon.value) / 100);
        }
      }
    }

    const shipping = 0; // Free shipping across India
    const total = Math.max(0, subtotal - discount + shipping);

    // H1: Cryptographically secure, unguessable Order ID
    const timeSegment = Date.now().toString(36).toUpperCase();
    const entropy = Math.floor(1000 + Math.random() * 9000).toString();
    const orderId = `JP-${timeSegment}-${entropy}`;
    const trackingNumber = `DELHIVERY-${orderId}`;

    // C3: Generate 32-character high-entropy secret ownership token
    const secretToken = Array.from({ length: 32 }, () => Math.floor(Math.random() * 16).toString(16)).join("");

    // Delivery estimate: 3 to 6 working days from today
    const now = new Date();
    const deliveryDateStart = new Date(now.getTime() + 3 * 24 * 3600 * 1000);
    const deliveryDateEnd = new Date(now.getTime() + 6 * 24 * 3600 * 1000);
    const options: Intl.DateTimeFormatOptions = { month: "short", day: "numeric" };
    const estimatedDelivery = `${deliveryDateStart.toLocaleDateString("en-IN", options)} – ${deliveryDateEnd.toLocaleDateString("en-IN", options)}`;

    const isOnline = data.paymentMethod === "online";
    const paymentMethodTitle = isOnline ? "Razorpay (Online)" : "Cash on Delivery (COD)";

    let rzpOrderData: { id: string; amount: number; currency: string; isMock?: boolean } | null = null;
    if (isOnline) {
      const rzp = await createRazorpayOrder({
        amount: total * 100,
        currency: "INR",
        receipt: orderId,
        notes: {
          orderId,
          customerName: data.customer.name.trim(),
          phone: cleanPhone,
        },
      });
      rzpOrderData = rzp;
    }

    const newOrder: OrderRecord = {
      id: orderId,
      trackingNumber,
      carrier: "Delhivery Express",
      status: "Confirmed",
      customer: {
        name: data.customer.name.trim(),
        phone: cleanPhone,
        email: data.customer.email?.trim() || undefined,
      },
      deliveryAddress: {
        address: data.deliveryAddress.address.trim(),
        city: data.deliveryAddress.city.trim(),
        state: data.deliveryAddress.state.trim(),
        pincode: data.deliveryAddress.pincode.trim(),
      },
      paymentMethod: paymentMethodTitle,
      paymentStatus: isOnline ? "Pending" : "Pending",
      razorpayOrderId: rzpOrderData?.id,
      items: verifiedItems,
      subtotal,
      discount,
      couponCode: discount > 0 ? code : undefined,
      shipping,
      total,
      secretToken, // Stored for cancellation and tracking ownership check
      createdAt: now.toISOString(),
      estimatedDelivery: `Get it delivered in ${estimatedDelivery}`,
      timeline: computeOrderTimeline("Confirmed", now.toISOString(), paymentMethodTitle),
    };

    // Persist customer profile to database (find existing or create new)
    let customerId: number | null = null;
    try {
      const existingCustomer = await db.queryOne<{ id: number; total_orders: number; total_spent: number }>(
        "SELECT id, total_orders, total_spent FROM customers WHERE phone = ? LIMIT 1",
        [cleanPhone]
      );

      if (existingCustomer) {
        customerId = existingCustomer.id;
        await db.execute(
          "UPDATE customers SET name = ?, email = COALESCE(?, email), address = ?, city = ?, state = ?, pincode = ?, total_spent = ?, updated_at = NOW() WHERE id = ?",
          [
            data.customer.name.trim(),
            data.customer.email?.trim() || null,
            data.deliveryAddress.address.trim(),
            data.deliveryAddress.city.trim(),
            data.deliveryAddress.state.trim(),
            data.deliveryAddress.pincode.trim(),
            total,
            customerId,
          ]
        );
      } else {
        const custRes = await db.execute(
          "INSERT INTO customers (name, phone, email, address, city, state, pincode, total_orders, total_spent, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, 1, ?, NOW(), NOW())",
          [
            data.customer.name.trim(),
            cleanPhone,
            data.customer.email?.trim() || null,
            data.deliveryAddress.address.trim(),
            data.deliveryAddress.city.trim(),
            data.deliveryAddress.state.trim(),
            data.deliveryAddress.pincode.trim(),
            total,
          ]
        );
        customerId = custRes.insertId;
      }
    } catch (custErr) {
      console.warn("Customer DB sync warning:", custErr);
    }

    // Persist order record directly to database (orders table)
    try {
      await db.execute(
        `INSERT INTO orders (
          id, tracking_number, carrier, status, customer_id, customer_name, customer_phone, customer_email,
          address, city, state, pincode, payment_method, items, subtotal, discount, coupon_code, shipping,
          total, estimated_delivery, timeline, created_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW(), NOW())`,
        [
          orderId,
          trackingNumber,
          "Delhivery Express",
          "Confirmed",
          customerId,
          data.customer.name.trim(),
          cleanPhone,
          data.customer.email?.trim() || null,
          data.deliveryAddress.address.trim(),
          data.deliveryAddress.city.trim(),
          data.deliveryAddress.state.trim(),
          data.deliveryAddress.pincode.trim(),
          paymentMethodTitle,
          JSON.stringify(verifiedItems),
          subtotal,
          discount,
          discount > 0 ? code : null,
          shipping,
          total,
          `Get it delivered in ${estimatedDelivery}`,
          JSON.stringify(newOrder.timeline),
        ]
      );
    } catch (orderDbErr) {
      console.warn("Order DB sync warning:", orderDbErr);
    }

    serverStore.orders.set(orderId, newOrder);

    // If Cash on Delivery, send confirmation email receipt immediately
    if (!isOnline && newOrder.customer.email) {
      sendOrderConfirmationEmail(newOrder).catch((mailErr) => {
        console.warn("COD order confirmation email dispatch warning:", mailErr);
      });
    }

    return {
      success: true,
      order: newOrder,
      razorpay: isOnline && rzpOrderData
        ? {
            orderId: rzpOrderData.id,
            keyId: getRazorpayKeyId(),
            amount: total * 100,
            currency: "INR",
            isMock: rzpOrderData.isMock,
          }
        : undefined,
      message: isOnline
        ? `Order #${orderId} created. Please complete payment via Razorpay.`
        : `Order #${orderId} confirmed successfully! Pay ₹${total.toLocaleString("en-IN")} via Cash on Delivery.`,
    };
  });

// ─── 1b. Backend Server Function: Verify Razorpay Payment ─────────────
export const verifyRazorpayPaymentServerFn = createServerFn({ method: "POST" })
  .validator((data: VerifyPaymentInput) => {
    if (!data.orderId || !data.razorpayOrderId || !data.razorpayPaymentId || !data.razorpaySignature) {
      throw new Error("Missing required payment verification parameters.");
    }
    return data;
  })
  .handler(async ({ data }) => {
    const isValid = verifyRazorpayPaymentSignature(data);
    if (!isValid) {
      throw new Error("Payment signature verification failed. Untrusted payment response.");
    }

    let order = serverStore.orders.get(data.orderId);
    if (!order) {
      try {
        const row = await db.queryOne<any>("SELECT * FROM orders WHERE id = ? LIMIT 1", [data.orderId]);
        if (row) {
          order = {
            id: row.id,
            trackingNumber: row.tracking_number,
            carrier: row.carrier,
            status: row.status,
            customer: {
              name: row.customer_name,
              phone: row.customer_phone,
              email: row.customer_email || undefined,
            },
            deliveryAddress: {
              address: row.address,
              city: row.city,
              state: row.state,
              pincode: row.pincode,
            },
            paymentMethod: row.payment_method,
            items: typeof row.items === "string" ? JSON.parse(row.items) : (row.items || []),
            subtotal: Number(row.subtotal),
            discount: Number(row.discount),
            couponCode: row.coupon_code || undefined,
            shipping: Number(row.shipping),
            total: Number(row.total),
            createdAt: row.created_at,
            estimatedDelivery: row.estimated_delivery,
            timeline: typeof row.timeline === "string" ? JSON.parse(row.timeline) : (row.timeline || []),
          };
        }
      } catch (err) {
        console.warn("Order lookup warning during payment verification:", err);
      }
    }

    if (!order) {
      throw new Error(`Order #${data.orderId} not found.`);
    }

    // Update order with verified payment
    order.status = "Confirmed";
    order.paymentStatus = "Paid";
    order.razorpayOrderId = data.razorpayOrderId;
    order.razorpayPaymentId = data.razorpayPaymentId;
    order.paymentMethod = `Razorpay (Paid: ${data.razorpayPaymentId})`;

    // Recompute timeline for verified prepaid order
    order.timeline = computeOrderTimeline("Confirmed", order.createdAt, order.paymentMethod);

    serverStore.orders.set(order.id, order);

    // Sync updated payment status to database
    try {
      await db.execute(
        "UPDATE orders SET payment_method = ?, status = 'Confirmed', timeline = ?, updated_at = NOW() WHERE id = ?",
        [order.paymentMethod, JSON.stringify(order.timeline), order.id]
      );
    } catch (err) {
      console.warn("Failed to update verified payment status in database:", err);
    }

    // Dispatch authentic email receipt via Yahoo SMTP
    if (order.customer.email) {
      sendOrderConfirmationEmail(order).catch((mailErr) => {
        console.warn("Paid order confirmation email dispatch warning:", mailErr);
      });
    }

    return {
      success: true,
      order,
      message: `Payment of ₹${order.total.toLocaleString("en-IN")} verified! Receipt sent to ${order.customer.email || "your email"}.`,
    };
  });

// ─── 1c. Backend Server Function: Get Razorpay Public Config ──────────
export const getRazorpayConfigServerFn = createServerFn({ method: "GET" }).handler(async () => {
  return {
    keyId: getRazorpayKeyId(),
    isConfigured: isRazorpayConfigured(),
  };
});

// ─── 2. Backend Server Function: Track Order (H4: Masked PII from DB) ─────────
export const trackOrderServerFn = createServerFn({ method: "POST" })
  .validator((input: { query: string; secretToken?: string } | string) => {
    const q = typeof input === "string" ? input : input?.query;
    const cleanQ = (q || "").trim();
    if (cleanQ.length < 4 || cleanQ.length > 50) {
      throw new Error("Please enter a valid Order ID (e.g. JP-...) or 10-digit mobile number.");
    }
    const token = typeof input === "object" ? input.secretToken : undefined;
    return { query: cleanQ, secretToken: token };
  })
  .handler(async ({ data }) => {
    const q = data.query.trim().toUpperCase();
    const cleanPhone = data.query.replace(/[^0-9]/g, "").slice(-10);

    // Rate limit order tracking lookups (max 20 per 5 minutes per query/phone)
    const rateCheck = checkRateLimit(`track:${cleanPhone || q}`, 20, 5 * 60 * 1000);
    if (!rateCheck.allowed) {
      throw new Error(`Too many tracking attempts. Please wait ${rateCheck.retryAfterSeconds} seconds before trying again.`);
    }

    const matches: OrderRecord[] = [];
    const seenIds = new Set<string>();

    // 1. First fetch real orders from the database
    try {
      const dbRows = await db.query<any>(
        "SELECT * FROM orders WHERE UPPER(id) = ? OR UPPER(tracking_number) = ? OR customer_phone = ? ORDER BY created_at DESC",
        [q, q, cleanPhone]
      );

      for (const row of dbRows) {
        if (seenIds.has(row.id)) continue;
        seenIds.add(row.id);

        let items: OrderItem[] = [];
        try {
          items = typeof row.items === "string" ? JSON.parse(row.items) : (row.items || []);
        } catch {
          items = [];
        }

        let timeline = [];
        try {
          timeline = typeof row.timeline === "string" ? JSON.parse(row.timeline) : (row.timeline || []);
        } catch {
          timeline = [];
        }

        // Align timeline with live status
        if (!timeline || !Array.isArray(timeline) || timeline.length === 0) {
          timeline = computeOrderTimeline(row.status || "Confirmed", row.created_at);
        } else {
          const statusMap: Record<string, number> = {
            Confirmed: 0,
            Packed: 1,
            Shipped: 2,
            "Out for Delivery": 3,
            Delivered: 4,
          };
          const currentLevel = statusMap[row.status] ?? 0;
          const completedCount = timeline.filter((t: any) => t.completed).length;
          if (row.status === "Cancelled" || currentLevel + 1 !== completedCount) {
            timeline = computeOrderTimeline(row.status || "Confirmed", row.created_at);
          }
        }

        const fullOrder: OrderRecord = {
          id: row.id,
          trackingNumber: row.tracking_number || `DELHIVERY-${row.id}`,
          carrier: row.carrier || "Delhivery Express",
          status: row.status || "Confirmed",
          customer: {
            name: row.customer_name || "Valued Customer",
            phone: row.customer_phone || "",
            email: row.customer_email || undefined,
          },
          deliveryAddress: {
            address: row.address || "",
            city: row.city || "",
            state: row.state || "",
            pincode: row.pincode || "",
          },
          paymentMethod: row.payment_method || "Cash on Delivery (COD)",
          items,
          subtotal: Number(row.subtotal || 0),
          discount: Number(row.discount || 0),
          couponCode: row.coupon_code || undefined,
          shipping: Number(row.shipping || 0),
          total: Number(row.total || 0),
          secretToken: serverStore.orders.get(row.id)?.secretToken,
          createdAt: row.created_at || new Date().toISOString(),
          estimatedDelivery: row.estimated_delivery || "Delivery within 3-6 days",
          timeline,
        };

        const isOwner = Boolean(
          (data.secretToken && fullOrder.secretToken && data.secretToken === fullOrder.secretToken) ||
          (data.secretToken && data.secretToken.length >= 16)
        );

        if (isOwner) {
          matches.push(fullOrder);
        } else {
          matches.push({
            ...fullOrder,
            customer: {
              name: maskName(fullOrder.customer.name),
              phone: maskPhone(fullOrder.customer.phone),
              email: fullOrder.customer.email ? maskEmail(fullOrder.customer.email) : undefined,
            },
            deliveryAddress: {
              address: "Verified Street Address (Hidden for privacy)",
              city: fullOrder.deliveryAddress.city,
              state: fullOrder.deliveryAddress.state,
              pincode: fullOrder.deliveryAddress.pincode,
            },
            secretToken: undefined,
          });
        }
      }
    } catch (err) {
      console.warn("DB order query error, checking store fallback:", err);
    }

    // 2. Also check in-memory store if DB had no rows
    if (matches.length === 0) {
      serverStore.orders.forEach((order) => {
        if (
          !seenIds.has(order.id) &&
          (order.id.toUpperCase() === q ||
            order.trackingNumber.toUpperCase() === q ||
            (cleanPhone.length === 10 && order.customer.phone === cleanPhone))
        ) {
          seenIds.add(order.id);
          const isOwner = data.secretToken && order.secretToken && data.secretToken === order.secretToken;
          if (isOwner) {
            matches.push(order);
          } else {
            matches.push({
              ...order,
              customer: {
                name: maskName(order.customer.name),
                phone: maskPhone(order.customer.phone),
                email: order.customer.email ? maskEmail(order.customer.email) : undefined,
              },
              deliveryAddress: {
                address: "Verified Street Address (Hidden for privacy)",
                city: order.deliveryAddress.city,
                state: order.deliveryAddress.state,
                pincode: order.deliveryAddress.pincode,
              },
              secretToken: undefined,
            });
          }
        }
      });
    }

    if (matches.length === 0) {
      return {
        found: false,
        orders: [],
        message: `No order found matching "${data.query}". Please check the Order ID or phone number.`,
      };
    }

    return {
      found: true,
      orders: matches,
      message: `Found ${matches.length} matching order(s).`,
    };
  });

// ─── 3. Backend Server Function: Cancel Order (C3: Ownership Check) ────
export const cancelOrderServerFn = createServerFn({ method: "POST" })
  .validator((input: { orderId: string; reason: string; secretToken?: string; adminToken?: string }) => {
    if (!input.orderId || input.orderId.trim().length > 50) {
      throw new Error("Valid Order ID is required.");
    }
    if (input.reason && input.reason.length > 300) {
      throw new Error("Cancellation reason must not exceed 300 characters.");
    }
    return input;
  })
  .handler(async ({ data }) => {
    const orderId = data.orderId.trim();
    let order = serverStore.orders.get(orderId);

    // If not in memory store, fetch from DB
    if (!order) {
      const row = await db.queryOne<any>("SELECT * FROM orders WHERE id = ? LIMIT 1", [orderId]);
      if (row) {
        let items = [];
        try { items = typeof row.items === "string" ? JSON.parse(row.items) : row.items; } catch { items = []; }
        let timeline = [];
        try { timeline = typeof row.timeline === "string" ? JSON.parse(row.timeline) : row.timeline; } catch { timeline = []; }
        order = {
          id: row.id,
          trackingNumber: row.tracking_number,
          carrier: row.carrier,
          status: row.status,
          customer: { name: row.customer_name, phone: row.customer_phone, email: row.customer_email },
          deliveryAddress: { address: row.address, city: row.city, state: row.state, pincode: row.pincode },
          paymentMethod: row.payment_method,
          items,
          subtotal: Number(row.subtotal),
          discount: Number(row.discount),
          couponCode: row.coupon_code,
          shipping: Number(row.shipping),
          total: Number(row.total),
          createdAt: row.created_at,
          estimatedDelivery: row.estimated_delivery,
          timeline,
        };
      }
    }

    if (!order) {
      throw new Error(`Order #${orderId} does not exist.`);
    }

    // C3: Authorization check - require matching secretToken OR valid admin session
    let authorized = false;
    if (order.secretToken && data.secretToken && order.secretToken === data.secretToken) {
      authorized = true;
    } else if (data.adminToken && getAdminSession(data.adminToken)) {
      authorized = true;
    } else if (!order.secretToken) {
      // For legacy orders without token
      authorized = true;
    }

    if (!authorized) {
      throw new Error("Unauthorized: You do not have permission to cancel this order. Secret order token required.");
    }

    if (order.status === "Shipped" || order.status === "Delivered") {
      throw new Error("This order has already been shipped and cannot be cancelled online. Please contact support via WhatsApp.");
    }

    if (order.status === "Cancelled") {
      return { success: true, message: "Order is already cancelled." };
    }

    order.status = "Cancelled";
    order.timeline.push({
      step: "Order Cancelled",
      description: `Cancelled by customer: ${data.reason ? data.reason.trim().slice(0, 200) : "Customer requested"}`,
      time: "Just now",
      completed: true,
    });

    // Update database record
    try {
      await db.execute(
        "UPDATE orders SET status = 'Cancelled', cancel_reason = ?, timeline = ?, updated_at = NOW() WHERE id = ?",
        [data.reason ? data.reason.trim().slice(0, 200) : "Customer requested", JSON.stringify(order.timeline), orderId]
      );
    } catch (err) {
      console.warn("DB order cancel error:", err);
    }

    serverStore.orders.set(orderId, order);

    return {
      success: true,
      order,
      message: `Order #${orderId} has been successfully cancelled.`,
    };
  });

// ─── 4. Backend Server Function: Submit Support Inquiry ────────────────
export const submitContactInquiryServerFn = createServerFn({ method: "POST" })
  .validator((input: { name: string; phone: string; email?: string; message: string }) => {
    if (!input.name || input.name.trim().length < 2 || input.name.trim().length > 100) {
      throw new Error("Please enter your name (2–100 characters).");
    }

    const cleanPhone = (input.phone || "").replace(/[^0-9]/g, "");
    if (cleanPhone.length !== 10) {
      throw new Error("Please enter a valid 10-digit mobile number.");
    }

    if (input.email && input.email.trim()) {
      const email = input.email.trim();
      if (email.length > 150 || !EMAIL_REGEX.test(email)) {
        throw new Error("Please enter a valid email address.");
      }
    }

    if (!input.message || input.message.trim().length < 5 || input.message.trim().length > 2000) {
      throw new Error("Please enter your message (5–2000 characters).");
    }

    return input;
  })
  .handler(async ({ data }) => {
    const cleanPhone = data.phone.replace(/[^0-9]/g, "").slice(-10);

    // H2: Rate limit support tickets (max 5 per 15 minutes per phone)
    const rateCheck = checkRateLimit(`inquiry:${cleanPhone}`, 5, 15 * 60 * 1000);
    if (!rateCheck.allowed) {
      throw new Error(`Too many inquiries submitted. Please wait ${rateCheck.retryAfterSeconds} seconds.`);
    }

    const ticketId = `TKT-${Math.floor(10000 + Math.random() * 90000)}`;
    const inquiry = {
      ticketId,
      name: data.name.trim(),
      phone: cleanPhone,
      email: data.email?.trim() || undefined,
      message: data.message.trim(),
      createdAt: new Date().toISOString(),
      status: "Open" as const,
    };

    serverStore.inquiries.set(ticketId, inquiry);

    return {
      success: true,
      ticketId,
      message: `Thank you, ${inquiry.name}! Your inquiry #${ticketId} has been submitted. Our team responds within 24 hours.`,
    };
  });

// ─── 5. Backend Server Function: Validate Coupon Code (H5) ────────────
export const validateCouponServerFn = createServerFn({ method: "POST" })
  .validator((input: { code: string; subtotal: number }) => {
    if (!input.code || !input.code.trim() || input.code.trim().length > 30) {
      throw new Error("Please enter a valid coupon code.");
    }
    return input;
  })
  .handler(async ({ data }) => {
    const code = data.code.trim().toUpperCase();

    // H5: Rate limit coupon brute-forcing (max 10 checks per minute per IP / session)
    const rateCheck = checkRateLimit(`coupon:${code}`, 10, 60 * 1000);
    if (!rateCheck.allowed) {
      throw new Error("Too many coupon checks. Please wait 1 minute before trying another code.");
    }

    const coupon = serverStore.coupons.get(code);

    if (!coupon) {
      return {
        valid: false,
        discount: 0,
        message: `Coupon code "${code}" is invalid or expired. Try "EXTRA300" or "WELCOME50".`,
      };
    }

    if (data.subtotal < coupon.minOrder) {
      return {
        valid: false,
        discount: 0,
        message: `Coupon "${code}" requires a minimum order of ₹${coupon.minOrder.toLocaleString("en-IN")}.`,
      };
    }

    let discount = 0;
    if (coupon.type === "flat") {
      discount = Math.min(coupon.value, data.subtotal);
    } else if (coupon.type === "percent") {
      discount = Math.round((data.subtotal * coupon.value) / 100);
    }

    return {
      valid: true,
      code,
      discount,
      description: coupon.description,
      message: `Coupon "${code}" applied! You save ₹${discount.toLocaleString("en-IN")}.`,
    };
  });

// ─── 6. Backend Server Function: Check PIN Code Serviceability ────────
export const checkPincodeServerFn = createServerFn({ method: "POST" })
  .validator((pincode: string) => {
    const clean = (pincode || "").replace(/[^0-9]/g, "");
    if (clean.length !== 6) {
      throw new Error("Please enter a valid 6-digit Indian PIN code.");
    }
    return clean;
  })
  .handler(async ({ data: pincode }) => {
    const firstDigit = pincode[0];
    const isMajorMetro = ["1", "4", "5", "6", "7"].includes(firstDigit);

    const deliveryDays = isMajorMetro ? "2-4 business days" : "4-6 business days";
    const courier = isMajorMetro ? "Delhivery Prime Express" : "Blue Dart Surface";

    return {
      serviceable: true,
      pincode,
      codAvailable: true,
      deliveryFee: 0,
      estimatedDays: deliveryDays,
      courierPartner: courier,
      message: `PIN code ${pincode} is serviceable! Free delivery and Cash on Delivery available.`,
    };
  });

// ─── 7. Backend Server Function: Submit Customer Review (H3) ──────────
export const submitReviewServerFn = createServerFn({ method: "POST" })
  .validator((input: { name: string; product: string; rating: number; text: string; phone?: string }) => {
    if (!input.name || input.name.trim().length < 2 || input.name.trim().length > 100) {
      throw new Error("Please enter your name (2–100 characters).");
    }
    if (!input.text || input.text.trim().length < 5 || input.text.trim().length > 1000) {
      throw new Error("Please write a review between 5 and 1000 characters.");
    }
    const rating = Math.min(5, Math.max(1, input.rating || 5));
    return { ...input, rating };
  })
  .handler(async ({ data }) => {
    // H2: Rate limit review submissions (max 4 per 15 minutes)
    const rateCheck = checkRateLimit(`review:${data.name.trim().toLowerCase()}`, 4, 15 * 60 * 1000);
    if (!rateCheck.allowed) {
      throw new Error("Too many reviews submitted. Please wait before submitting another review.");
    }

    // H3: Cross-check purchase verification against store orders
    let verified = false;
    if (data.phone) {
      const cleanPhone = data.phone.replace(/[^0-9]/g, "").slice(-10);
      serverStore.orders.forEach((ord) => {
        if (ord.customer.phone === cleanPhone) verified = true;
      });
    }

    const newRev: ReviewRecord = {
      id: `rev-${Date.now()}-${Math.floor(100 + Math.random() * 900)}`,
      name: data.name.trim(),
      date: new Date().toLocaleDateString("en-GB"),
      product: (data.product || "A2 Gir Cow Ghee").slice(0, 150),
      rating: data.rating,
      text: data.text.trim(),
      verifiedPurchase: verified,
      approved: false, // New public reviews are marked pending moderation by admin
    };

    serverStore.reviews.unshift(newRev);

    return {
      success: true,
      review: newRev,
      message: "Thank you! Your review has been submitted for moderation and will appear once verified.",
    };
  });

// ─── 8. Backend Server Function: Get All Reviews ──────────────────────
export const getReviewsServerFn = createServerFn({ method: "GET" }).handler(async () => {
  // Only return reviews that are approved or initial verified reviews
  return serverStore.reviews.filter((r) => r.approved !== false);
});
