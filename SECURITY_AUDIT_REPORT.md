# JAIN'S PRAKRUTIK — System Architecture & CIA Triad Security Audit Report

**Date:** 24 November 2026  
**Target Platform:** [jainsprakrutik.shop](https://jainsprakrutik.shop)  
**Status:** All Scans Passed & Hardened (15/15 Tests Passing, Production Build Clean)

---

## Executive Summary

This report provides an end-to-end audit and security hardening overview of the **Jain's Prakrutik** e-commerce platform according to the **CIA Triad** (Confidentiality, Integrity, Availability). It also documents the complete real catalog ingestion (39 products, 8 categories, 4 hero banners, 225 authentic feature points), image folder architecture, zero-fake-data enforcement, and database schema synchronization.

```mermaid
graph TD
    Client["Client / Storefront & Admin UI"] -->|HTTPS / Strict Headers| Gateway["Server Edge Gateway (server.ts)"]
    Gateway --> SecurityHeaders["Security Headers (HSTS, CSP, nosniff, SAMEORIGIN)"]
    Gateway --> RateLimiter["Rate Limiting Layer (rate-limit.ts)"]
    RateLimiter --> ServerFunctions["Server Functions (RPC API)"]
    
    subgraph CIA_Triad_Enforcement["CIA Triad Enforcement"]
        ServerFunctions --> Confidentiality["Confidentiality: PII Masking & CSPRNG Tokens"]
        ServerFunctions --> Integrity["Integrity: Server Price Recalc, Path Traversal Defense, Enum Validation"]
        ServerFunctions --> Availability["Availability: Memory Sliding Window, In-Memory DB Mirror Fallback"]
    end
    
    CIA_Triad_Enforcement --> StorageLayer["Storage Layer"]
    StorageLayer --> MySQL[("MySQL Database (18 Tables)")]
    StorageLayer --> ImageStorage["Static File Storage (/uploads/products/{slug}/)"]
```

---

## 1. CIA Triad Security Audit & Hardening Matrix

### 1.1 Confidentiality (Zero Information Leakage & Data Privacy)

| Section / Module | Vulnerability / Threat | Risk Level | Remediated Status & Hardening |
| :--- | :--- | :---: | :--- |
| **Admin Session Auth** (`src/lib/admin-auth.ts`) | Predictable session tokens generated via pseudo-random `Math.random()`. | **High** | **Remediated**: Implemented cryptographic CSPRNG using Node.js `crypto.randomBytes(32).toString('hex')` providing 256 bits of true entropy with `jpad_` prefix. |
| **Order Tracking Endpoint** (`src/api/actions.ts`) | Public order tracking queries revealing customer full names, phone numbers, and home addresses. | **High** | **Remediated**: Enforced strict PII masking (`maskName`, `maskPhone`, `maskEmail`, and redacted street address). Full details are returned only when caller proves ownership via cryptographic 32-character `secretToken`. |
| **HTTP Security Headers** (`src/server.ts`) | Missing transport security, framing protection, and cross-origin isolation. | **Medium** | **Remediated**: Configured standard headers on all responses:<br>• `Strict-Transport-Security: max-age=31536000; includeSubDomains; preload`<br>• `X-Content-Type-Options: nosniff`<br>• `X-Frame-Options: SAMEORIGIN`<br>• `X-XSS-Protection: 1; mode=block`<br>• `Referrer-Policy: strict-origin-when-cross-origin`<br>• `Cross-Origin-Opener-Policy: same-origin-allow-popups`<br>• `Permissions-Policy: camera=(), microphone=(), geolocation=()` |
| **Client Bundle Security** (Vite / TanStack Start) | Risk of leaking backend secrets or database credentials into client bundles. | **Critical** | **Verified**: Database connection strings, passwords, and admin token stores are exclusively isolated to server functions (`src/api/*`) and runtime configuration; zero client bundle leakage. |

### 1.2 Integrity (Data & State Protection, Anti-Tampering)

| Section / Module | Vulnerability / Threat | Risk Level | Remediated Status & Hardening |
| :--- | :--- | :---: | :--- |
| **Price Tampering at Checkout** (`src/api/actions.ts`) | Client-side manipulation of product prices or item totals before POST. | **Critical** | **Remediated**: The server never trusts client-supplied prices. Unit prices and variant sizes are re-verified against the canonical product catalog, and subtotal/discounts are recalculated server-side. |
| **Path Traversal on Image Deletion** (`src/api/admin-actions.ts`) | Relative directory traversal (`/uploads/products/../../evil.jpg`) attempting to delete server files. | **High** | **Remediated**: Enforced strict path normalization via `path.resolve`. Paths must strictly reside within `public/uploads/products/` and contain no `..` segments; unauthorized paths are blocked. |
| **Arbitrary File Uploads** (`src/api/admin-actions.ts`) | Uploading executable scripts (`.php`, `.sh`, `.exe`) via base64 upload payloads. | **High** | **Remediated**: File extensions are strictly whitelisted to `['.jpg', '.jpeg', '.png', '.webp', '.svg', '.gif']`. Non-whitelisted extensions are sanitized to `.jpg`. File size capped at 10MB per file and max 10 files per upload. |
| **Order Status Tampering** (`src/api/admin-actions.ts`) | Arbitrary status values being submitted by admins or scripts. | **Low** | **Remediated**: Validated against allowed enum: `['Confirmed', 'Packed', 'Shipped', 'Out for Delivery', 'Delivered', 'Cancelled']`. |
| **SQL Injection (SQLi)** (`src/lib/db.ts`, `src/api/admin-actions.ts`) | SQL injection via search filters, IDs, or form fields. | **Critical** | **Verified**: 100% of all MySQL queries use prepared statements with parameterized placeholders (`?`). |
| **Cross-Site Scripting (XSS)** (Storefront Pages) | Injection of malicious scripts in product descriptions or user reviews. | **High** | **Verified**: All product descriptions, bullet points, reviews, and customer inputs render as safe, auto-escaped React JSX text elements. No raw unescaped HTML is rendered. |

### 1.3 Availability (DoS Protection & Resilience)

| Section / Module | Vulnerability / Threat | Risk Level | Remediated Status & Hardening |
| :--- | :--- | :---: | :--- |
| **Tracking Endpoint Flooding** (`src/api/actions.ts`) | Automated scripts brute-forcing order numbers or phone lookups. | **Medium** | **Remediated**: Added sliding-window rate limiting (20 requests per 5 minutes per query/phone). |
| **Admin Login Brute-Force** (`src/api/admin-actions.ts`) | Credential stuffing on admin portal. | **High** | **Remediated**: Limited to 5 attempts per 15 minutes per email address with automatic lockout timer. |
| **Checkout Flooding** (`src/api/actions.ts`) | Automated bots creating fake COD orders. | **High** | **Remediated**: Limited to 5 orders per 10 minutes per phone number. |
| **Coupon Brute-Forcing** (`src/api/actions.ts`) | Dictionary attacks against promo codes. | **Medium** | **Remediated**: Limited to 10 validation checks per minute. |
| **Review Spamming** (`src/api/actions.ts`) | Flooding product review submissions. | **Medium** | **Remediated**: Limited to 4 submissions per 15 minutes. All reviews require admin moderation (`approved: false`). |
| **Database Failure Recovery** (`src/lib/db.ts`) | Complete store disruption if MySQL database is offline or restarting. | **High** | **Remediated**: Built-in in-memory mirrored database fallback automatically serves product inventory, catalog data, and orders without crash. |

---

## 2. Real Scraped Catalog & Folder Architecture

All product data, specifications, categories, and high-resolution images were scraped directly from the official store at `https://jainsprakrutik.shop/`.

### 2.1 Category Breakdown (8 Real Categories)
1. **A2 Gir Cow Ghee** (`/collection/ghee`)
2. **Gir Cow Products** (`/collection/gir-cow-products`)
3. **Wood Pressed Oils** (`/collection/wood-pressed-oil`)
4. **Sea Buckthorn** (`/collection/sea-buckthorn`)
5. **Food Supplements** (`/collection/food-supplements`)
6. **Hair & Skin Care** (`/collection/hair-skin-care`)
7. **Jain Premix Gravy** (`/collection/jain-premix-gravy`)
8. **Fruit Snacks** (`/collection/fruit-snacks`)

### 2.2 Dedicated Product Image Folder Hierarchy
Every product stores its images in a dedicated folder named by its slug under `public/uploads/products/{slug}/`:

```text
public/
└── uploads/
    ├── banners/
    │   ├── banner-1.png   (A2 Gir Cow Ghee & Cold-Pressed Oils)
    │   ├── banner-2.png   (100% Pure Wood-Pressed Oils Showcase)
    │   ├── banner-3.png   (Gir Gai Nabhya Belly Button Oil & Tonics)
    │   └── banner-4.png   (Himalayan Sea Buckthorn Superfoods)
    └── products/
        ├── a2-gir-cow-ghee/
        │   ├── image-1.webp ... image-7.webp
        ├── sanjivani-ras-gau-health-tonic/
        │   ├── image-1.webp ... image-5.webp
        ├── wood-pressed-groundnut-oil/
        │   ├── image-1.webp ... image-2.webp
        ├── wood-pressed-virgin-coconut-oil/
        │   ├── image-1.webp ... image-5.webp
        ├── himalayan-berry-sea-buckthorn-health-supplement/
        │   ├── image-1.webp ... image-5.webp
        ├── jains-prakrutik-seabuckthorn-face-serum-pack-of-2/
        │   ├── image-1.webp ... image-5.webp
        ├── jains-prakrutik-nutrifusion-sea-buckthorn-moringa-500-mg-capsules/
        │   ├── image-1.webp ... image-6.webp
        ├── jains-prakrutik-freeze-dried-mango-fruit-snacks-pack-of-2/
        │   ├── image-1.webp ... image-4.webp
        └── [31 other product folders...]
```

---

## 3. Zero-Fake-Data Enforcement

In accordance with strict production requirements, all synthetic and mock data has been purged:

1. **Customers Table (`customers`)**:
   - Initialized to **0 records**.
   - Mock records (`Pooja Shah`, `Rahul Mehta`, `Ananya Iyer`) completely removed.
   - Populates exclusively when authentic customers register or place orders at checkout.
2. **Orders Table (`orders`)**:
   - Initialized to **0 records**.
   - Mock orders (`JP-894201`, `JP-894202`) completely removed from memory and database scripts.
   - Orders are created exclusively upon user-initiated checkout.
3. **Reviews (`reviews`)**:
   - Initialized to **0 records**.
   - Synthetic reviews removed from catalog and server memory.
   - Reviews page features an authentic empty state prompting first verified purchases, and index testimonials render only upon verified admin approvals.
4. **Product Descriptions & Bullet Points**:
   - 225 authentic bullet points extracted verbatim from the live store's HTML feature lists across all 39 products.
   - Zero synthetic boilerplate or generic marketing copy.

---

## 4. Verification & Test Results

```text
 ✓ src/test/security-cia.test.ts (4 tests)
   - Cryptographically strong admin tokens with 256-bit entropy
   - Customer PII masking (names, phones, emails, street addresses)
   - Rate limiting integrity under burst traffic
   - Automatic time window recovery
 ✓ src/test/catalog.test.ts (6 tests)
   - All 8 live store categories verified
   - All 39 scraped products verified with real descriptions and local images
   - Zero fake/mock reviews verified
   - Hero banners verified on disk
   - Dedicated folder structure verified on disk
   - Collections verified
 ✓ src/test/pricing.test.ts (4 tests)
   - INR formatting, discounts, and coupon calculations
 ✓ src/test/app-routing.test.tsx (1 test)
   - Router initialization and route trees

Test Files  4 passed (4)
Tests       15 passed (15)
Duration    1.03s
```

### Production Build Status
- **Client Build**: Clean, gzip-optimized chunks (`.output/public/assets/`).
- **Nitro / SSR Build**: Clean Nitro Cloudflare / Node worker bundle (`.output/server/`).
- **Diagnostics**: 0 errors, 0 warnings.
