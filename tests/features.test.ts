import { describe, it, expect } from "vitest";
import { FEATURE_ITEMS } from "@/data/features";

describe("FEATURE_ITEMS", () => {
  it("has exactly three features", () => {
    expect(FEATURE_ITEMS).toHaveLength(3);
  });

  it("each feature has icon, title and description", () => {
    for (const feature of FEATURE_ITEMS) {
      expect(feature.icon).toBeTruthy();
      expect(typeof feature.title).toBe("string");
      expect(feature.title.length).toBeGreaterThan(0);
      expect(typeof feature.description).toBe("string");
      expect(feature.description.length).toBeGreaterThan(0);
    }
  });

  it("titles are unique", () => {
    const titles = FEATURE_ITEMS.map((f) => f.title);
    expect(new Set(titles).size).toBe(titles.length);
  });
});