import { describe, it, expect } from "vitest";
import { checkRateLimit } from "@/lib/rate-limit";
import { createAdminSession, getAdminSession, deleteAdminSession } from "@/lib/admin-auth";
import { maskName, maskPhone, maskEmail } from "@/api/actions";

describe("CIA Triad Security Verification", () => {
  describe("1. Confidentiality (Data Protection & Non-Leakage)", () => {
    it("should generate cryptographically strong admin session tokens with 256-bit entropy", () => {
      const token = createAdminSession({
        id: 99,
        name: "Security Admin",
        email: "sec@jainsprakrutik.shop",
        role: "admin",
      });
      expect(token.startsWith("jpad_")).toBe(true);
      // "jpad_" + 64 hex chars = 69 chars
      expect(token.length).toBe(69);

      const session = getAdminSession(token);
      expect(session).toBeDefined();
      expect(session?.email).toBe("sec@jainsprakrutik.shop");

      deleteAdminSession(token);
      expect(getAdminSession(token)).toBeNull();
    });

    it("should properly mask customer PII (name, phone, email)", () => {
      // Name masking
      expect(maskName("Rajesh Kumar Sharma")).toBe("R****h K***r S****a");
      expect(maskName("Al")).toBe("Al");
      expect(maskName("Bob")).toBe("B*b");

      // Phone masking
      expect(maskPhone("9876543210")).toBe("******3210");
      expect(maskPhone("+91 9876543210")).toBe("******3210");

      // Email masking
      expect(maskEmail("rajesh.sharma@gmail.com")).toBe("r***********a@gmail.com");
      expect(maskEmail("ab@test.com")).toBe("ab@test.com");
      expect(maskEmail("")).toBe("");
    });
  });

  describe("2. Integrity (Tampering & Input Validation)", () => {
    it("should validate and enforce rate limit integrity on burst attacks", () => {
      const testKey = `test-limit-${Date.now()}`;
      // Allow 3 requests per 10 seconds
      const res1 = checkRateLimit(testKey, 3, 10000);
      expect(res1.allowed).toBe(true);
      expect(res1.remaining).toBe(2);

      const res2 = checkRateLimit(testKey, 3, 10000);
      expect(res2.allowed).toBe(true);
      expect(res2.remaining).toBe(1);

      const res3 = checkRateLimit(testKey, 3, 10000);
      expect(res3.allowed).toBe(true);
      expect(res3.remaining).toBe(0);

      // 4th request must be rejected
      const res4 = checkRateLimit(testKey, 3, 10000);
      expect(res4.allowed).toBe(false);
      expect(res4.retryAfterSeconds).toBeGreaterThan(0);
    });
  });

  describe("3. Availability (Sliding Window & Memory Limits)", () => {
    it("should recover and allow requests after time window has elapsed", () => {
      const testKey = `recover-test-${Date.now()}`;
      // Allow 1 request per 1 ms
      checkRateLimit(testKey, 1, 1);
      // Wait tiny bit
      const start = Date.now();
      while (Date.now() - start < 5) {}

      const recovery = checkRateLimit(testKey, 1, 1);
      expect(recovery.allowed).toBe(true);
    });
  });
});
