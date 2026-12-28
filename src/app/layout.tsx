import type { Metadata } from "next";
import { Anton, Space_Mono, Work_Sans } from "next/font/google";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import "./globals.css";

const SITE_URL = "https://voyager-landing-three.vercel.app";
const SITE_TITLE = "Voyager — Explore the Space";
const SITE_DESCRIPTION = "Discover the wonders of the universe. Explore distant planets, track celestial objects, and begin your journey through the stars.";

const anton = Anton({ variable: "--font-display", weight: "400", subsets: ["latin"], display: "swap" });
const spaceMono = Space_Mono({ variable: "--font-mono", weight: ["400", "700"], subsets: ["latin"], display: "swap" });
const workSans = Work_Sans({ variable: "--font-body", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    type: "website",
    url: SITE_URL,
    siteName: "Voyager",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Voyager — Explore the Space" }],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ["/opengraph-image"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return <html lang="en" className={`${anton.variable} ${spaceMono.variable} ${workSans.variable} h-full antialiased`}>
    <body className="min-h-full flex flex-col bg-background text-foreground">
      <a href="#main-content" className="skip-link">Skip to main content</a>
      <ErrorBoundary>{children}</ErrorBoundary>
    </body>
  </html>;
}
