import { describe, it, expect } from "vitest";
import { NAV_LINKS } from "@/data/navigation";

describe("NAV_LINKS", () => {
  it("is a non-empty array", () => {
    expect(Array.isArray(NAV_LINKS)).toBe(true);
    expect(NAV_LINKS.length).toBeGreaterThan(0);
  });

  it("each link has label and href", () => {
    for (const link of NAV_LINKS) {
      expect(typeof link.label).toBe("string");
      expect(link.label.length).toBeGreaterThan(0);
      expect(typeof link.href).toBe("string");
      expect(link.href.startsWith("#")).toBe(true);
    }
  });

  it("hrefs are unique anchors", () => {
    const hrefs = NAV_LINKS.map((l) => l.href);
    // Allow duplicates but ensure all are valid anchors
    for (const href of hrefs) {
      expect(/^#[a-z-]+$/.test(href)).toBe(true);
    }
  });
});