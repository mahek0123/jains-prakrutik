export type OrderItem = {
  slug: string;
  name: string;
  size: string;
  qty: number;
  price: number;
  image?: string;
};

export type OrderRecord = {
  id: string;
  trackingNumber: string;
  carrier: string;
  status: "Confirmed" | "Packed" | "Shipped" | "Out for Delivery" | "Delivered" | "Cancelled";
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
  paymentMethod: string;
  paymentStatus?: "Paid" | "Pending" | "Failed";
  razorpayOrderId?: string;
  razorpayPaymentId?: string;
  items: OrderItem[];
  subtotal: number;
  discount: number;
  couponCode?: string;
  shipping: number;
  total: number;
  secretToken?: string;
  createdAt: string;
  estimatedDelivery: string;
  timeline: {
    step: string;
    description: string;
    time: string;
    completed: boolean;
  }[];
};

export type SupportInquiry = {
  ticketId: string;
  name: string;
  phone: string;
  email?: string;
  message: string;
  createdAt: string;
  status: "Open" | "In Progress" | "Resolved";
};

export type ReviewRecord = {
  id: string;
  name: string;
  date: string;
  product: string;
  text: string;
  rating: number;
  verifiedPurchase: boolean;
  approved?: boolean;
};

// Global in-memory persistence store for server runtime
declare global {
  // eslint-disable-next-line no-var
  var __JP_STORE__:
    | {
        orders: Map<string, OrderRecord>;
        inquiries: Map<string, SupportInquiry>;
        reviews: ReviewRecord[];
        coupons: Map<string, { code: string; type: "flat" | "percent" | "shipping"; value: number; minOrder: number; description: string }>;
      }
    | undefined;
}

function initStore() {
  if (!globalThis.__JP_STORE__) {
    const orders = new Map<string, OrderRecord>();
    const inquiries = new Map<string, SupportInquiry>();

    // Clean stores without fake/placeholder data - orders and reviews accumulate from real customer activity
    const reviews: ReviewRecord[] = [];

    const coupons = new Map([
      [
        "EXTRA300",
        {
          code: "EXTRA300",
          type: "flat" as const,
          value: 300,
          minOrder: 800,
          description: "Extra ₹300 off on checkout orders above ₹800",
        },
      ],
      [
        "WELCOME50",
        {
          code: "WELCOME50",
          type: "percent" as const,
          value: 15,
          minOrder: 500,
          description: "Special 15% promotional discount on your cart",
        },
      ],
      [
        "FREESHIP",
        {
          code: "FREESHIP",
          type: "shipping" as const,
          value: 0,
          minOrder: 0,
          description: "100% Free Shipping nationwide",
        },
      ],
    ]);

    globalThis.__JP_STORE__ = { orders, inquiries, reviews, coupons };
  }

  return globalThis.__JP_STORE__;
}

export const serverStore = initStore();
