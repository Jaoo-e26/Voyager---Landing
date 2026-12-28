export const NAV_LINKS = [
  { label: "Home", href: "#hero" },
  { label: "Features", href: "#features" },
  { label: "Newsletter", href: "#newsletter" },
  { label: "About", href: "#footer" },
] as const;

export type NavLink = (typeof NAV_LINKS)[number];