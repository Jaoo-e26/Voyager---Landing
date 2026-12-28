export const NAV_LINKS = ["News", "Observing", "Resources & Education", "About Us"] as const;

export type NavLink = (typeof NAV_LINKS)[number];
