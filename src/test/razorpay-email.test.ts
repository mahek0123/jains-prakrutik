import { describe, it, expect } from "vitest";
import crypto from "node:crypto";
import {
  isRazorpayConfigured,
  verifyRazorpayPaymentSignature,
} from "@/lib/razorpay";
import {
  isYahooEmailConfigured,
  generateOrderReceiptHtml,
} from "@/lib/email";
import type { OrderRecord } from "@/api/store";

describe("Razorpay & Yahoo Email Integration Verification", () => {
  const sampleOrder: OrderRecord = {
    id: "JP-TEST-1234",
    trackingNumber: "DELHIVERY-JP-TEST-1234",
    carrier: "Delhivery Express",
    status: "Confirmed",
    customer: {
      name: "Rohan Patel",
      phone: "9876543210",
      email: "rohan@yahoo.com",
    },
    deliveryAddress: {
      address: "B-402, Prakrutik Heights, Juhu",
      city: "Mumbai",
      state: "Maharashtra",
      pincode: "400049",
    },
    paymentMethod: "Razorpay (Online)",
    items: [
      {
        slug: "a2-gir-cow-ghee",
        name: "A2 Gir Cow Ghee (Bilona Churned)",
        size: "1000ml",
        qty: 2,
        price: 1850,
      },
    ],
    subtotal: 3700,
    discount: 300,
    couponCode: "EXTRA300",
    shipping: 0,
    total: 3400,
    createdAt: new Date().toISOString(),
    estimatedDelivery: "3-5 business days",
    timeline: [],
  };

  describe("1. Razorpay Security & Signature Verification", () => {
    it("should correctly verify HMAC SHA-256 signatures with live secret", () => {
      const secret = "test_secret_key_12345";
      process.env.RAZORPAY_KEY_ID = "rzp_live_testkey";
      process.env.RAZORPAY_KEY_SECRET = secret;

      expect(isRazorpayConfigured()).toBe(true);

      const orderId = "order_Oq7K0123456789";
      const paymentId = "pay_Pq8L9876543210";
      const validSignature = crypto
        .createHmac("sha256", secret)
        .update(`${orderId}|${paymentId}`)
        .digest("hex");

      // Valid signature must pass
      const isValid = verifyRazorpayPaymentSignature({
        orderId: "JP-TEST-1234",
        razorpayOrderId: orderId,
        razorpayPaymentId: paymentId,
        razorpaySignature: validSignature,
      });
      expect(isValid).toBe(true);

      // Tampered signature must be rejected
      const isTampered = verifyRazorpayPaymentSignature({
        orderId: "JP-TEST-1234",
        razorpayOrderId: orderId,
        razorpayPaymentId: paymentId,
        razorpaySignature: "invalid_tampered_signature_hex",
      });
      expect(isTampered).toBe(false);

      // Clean up test env
      delete process.env.RAZORPAY_KEY_ID;
      delete process.env.RAZORPAY_KEY_SECRET;
    });

    it("should gracefully handle placeholder mode in development", () => {
      process.env.RAZORPAY_KEY_ID = "rzp_test_placeholder_key_id";
      process.env.RAZORPAY_KEY_SECRET = "placeholder_secret_key_here";

      expect(isRazorpayConfigured()).toBe(false);

      const isMockValid = verifyRazorpayPaymentSignature({
        orderId: "JP-TEST-1234",
        razorpayOrderId: "order_sim_test123",
        razorpayPaymentId: "pay_sim_test456",
        razorpaySignature: "mock_sig_valid",
      });
      expect(isMockValid).toBe(true);
    });
  });

  describe("2. Yahoo Email Receipt Verification", () => {
    it("should recognize configured vs placeholder Yahoo credentials", () => {
      // Placeholder credentials
      process.env.YAHOO_EMAIL = "your_email@yahoo.com";
      process.env.YAHOO_APP_PASSWORD = "your_16_char_yahoo_app_password";
      expect(isYahooEmailConfigured()).toBe(false);

      // Live credentials
      process.env.YAHOO_EMAIL = "storeowner@yahoo.com";
      process.env.YAHOO_APP_PASSWORD = "abcd efgh ijkl mnop";
      expect(isYahooEmailConfigured()).toBe(true);

      // Clean up
      delete process.env.YAHOO_EMAIL;
      delete process.env.YAHOO_APP_PASSWORD;
    });

    it("should render a pixel-perfect, complete HTML email receipt containing all order details", () => {
      const html = generateOrderReceiptHtml(sampleOrder);

      expect(html).toContain("JAIN'S PRAKRUTIK");
      expect(html).toContain("JP-TEST-1234");
      expect(html).toContain("Rohan Patel");
      expect(html).toContain("A2 Gir Cow Ghee (Bilona Churned)");
      expect(html).toContain("₹3,400");
      expect(html).toContain("EXTRA300");
      expect(html).toContain("rohan@yahoo.com");
      expect(html).toContain("https://jainsprakrutik.shop/orders?q=JP-TEST-1234");
      expect(html).toContain("FSSAI Lic. No. 11521018000456");
    });
  });
});
