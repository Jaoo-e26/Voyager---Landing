import type { Metadata } from "next";
import { Anton, Space_Mono, Work_Sans } from "next/font/google";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import "./globals.css";

const anton = Anton({
  variable: "--font-display",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

const spaceMono = Space_Mono({
  variable: "--font-mono",
  weight: ["400", "700"],
  subsets: ["latin"],
  display: "swap",
});

const workSans = Work_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Voyager — Explore the Space",
  description:
    "A space-themed landing page with hand-crafted SVG illustrations, responsive layout, and a poster-inspired black-and-white design system.",
  metadataBase: new URL("https://voyager-landing-three.vercel.app"),
  openGraph: {
    title: "Voyager — Explore the Space",
    description:
      "A space-themed landing page with hand-crafted SVG illustrations and responsive layout.",
    type: "website",
    url: "https://voyager-landing-three.vercel.app",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${anton.variable} ${spaceMono.variable} ${workSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <ErrorBoundary>{children}</ErrorBoundary>
      </body>
    </html>
  );
}