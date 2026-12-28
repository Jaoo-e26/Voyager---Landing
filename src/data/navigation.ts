export const NAV_LINKS = [
  { label: "News", href: "#hero" },
  { label: "Observing", href: "#features" },
  { label: "Resources & Education", href: "#newsletter" },
  { label: "About Us", href: "#footer" },
] as const;

export type NavLink = (typeof NAV_LINKS)[number];