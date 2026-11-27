import { describe, it, expect } from "vitest";
import { products, categories, heroSlides, reviews, getProduct, getCategory, getCollection } from "@/data/catalog";
import fs from "node:fs";
import path from "node:path";

describe("Scraped Catalog & Media Verification", () => {
  it("should have all 8 live store categories", () => {
    expect(categories.length).toBe(8);
    const catSlugs = categories.map((c) => c.slug);
    expect(catSlugs).toContain("ghee");
    expect(catSlugs).toContain("wood-pressed-oil");
    expect(catSlugs).toContain("sea-buckthorn");
    expect(catSlugs).toContain("gir-cow-products");
    expect(catSlugs).toContain("food-supplements");
    expect(catSlugs).toContain("hair-skin-care");
    expect(catSlugs).toContain("jain-premix-gravy");
    expect(catSlugs).toContain("fruit-snacks");
  });

  it("should have all 39 scraped products with authentic details", () => {
    expect(products.length).toBe(39);
    for (const p of products) {
      expect(p.slug).toBeTruthy();
      expect(p.name).toBeTruthy();
      expect(p.price).toBeGreaterThan(0);
      expect(p.images.length).toBeGreaterThan(0);
      expect(p.category).toBeTruthy();
      expect(p.description).toBeTruthy();
      expect(p.descriptionPoints).toBeDefined();
      expect(p.descriptionPoints!.length).toBeGreaterThan(0);
      // Ensure local image paths start with /uploads/products/
      expect(p.images[0].startsWith("/uploads/products/")).toBe(true);
    }
  });

  it("should have zero fake/mock reviews seeded", () => {
    expect(reviews.length).toBe(0);
  });

  it("should verify hero banners exist on disk", () => {
    expect(heroSlides.length).toBe(4);
    for (const slide of heroSlides) {
      expect(slide.image.startsWith("/uploads/banners/")).toBe(true);
      const filePath = path.join(process.cwd(), "public", slide.image);
      expect(fs.existsSync(filePath)).toBe(true);
    }
  });

  it("should verify downloaded product images exist on disk in their dedicated folders", () => {
    const ghee = getProduct("a2-gir-cow-ghee");
    expect(ghee).toBeDefined();
    expect(ghee?.name).toContain("A2 Gir Cow Ghee");
    expect(ghee?.variants && ghee.variants.length > 0).toBe(true);

    for (const imgPath of ghee!.images) {
      const diskPath = path.join(process.cwd(), "public", imgPath);
      expect(fs.existsSync(diskPath)).toBe(true);
    }
  });

  it("should successfully fetch collections for all categories and all-products", () => {
    const all = getCollection("all-products");
    expect(all).toBeDefined();
    expect(all?.items.length).toBe(39);

    const oils = getCollection("wood-pressed-oil");
    expect(oils).toBeDefined();
    expect(oils?.items.length).toBeGreaterThanOrEqual(8);

    const supplements = getCollection("food-supplements");
    expect(supplements).toBeDefined();
    expect(supplements?.items.length).toBeGreaterThanOrEqual(10);
  });
});
