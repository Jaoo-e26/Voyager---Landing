import { describe, expect, it } from "vitest";
import { NAV_LINKS } from "@/data/navigation";

describe("NAV_LINKS", () => {
  it("has the expected labels and matching section anchors", () => {
    expect(NAV_LINKS).toEqual([
      { label: "Home", href: "#hero" },
      { label: "Features", href: "#features" },
      { label: "Newsletter", href: "#newsletter" },
      { label: "About", href: "#footer" },
    ]);
  });
});
