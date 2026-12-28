import dynamic from "next/dynamic";
import { NAV_LINKS } from "@/data/navigation";
import { Header } from "@/components/Header";
import { HeroScene } from "@/components/HeroScene";
import { FeatureGrid } from "@/components/FeatureGrid";
import { LogoMark } from "@/components/icons";

const NewsletterForm = dynamic(
  () => import("@/components/NewsletterForm").then((m) => m.NewsletterForm),
  {
    loading: () => (
      <div className="mx-auto mt-8 h-12 w-full max-w-md animate-pulse rounded-md bg-ink/10" />
    ),
  }
);

export default function Home() {
  return (
    <>
      <main id="main-content" className="flex flex-1 flex-col">
        <div
          id="hero"
          className="flex items-center justify-center bg-background px-4 py-6 sm:px-6 sm:py-10 lg:px-12 lg:py-16"
        >
          <div className="relative w-full max-w-[1400px] overflow-hidden rounded-[28px] border-4 border-ink bg-paper shadow-[0_30px_60px_-15px_rgba(0,0,0,0.35)]">
            <Header links={NAV_LINKS} />

            <section className="relative min-h-[520px] overflow-hidden px-5 pb-14 pt-6 sm:px-8 lg:min-h-[640px] lg:px-14 lg:pb-16 lg:pt-8">
              <HeroScene />

              <div className="relative z-10 mx-auto max-w-md pt-12 text-center sm:pt-16 lg:absolute lg:left-[28%] lg:top-[20%] lg:mx-0 lg:max-w-lg lg:pt-0 lg:text-left">
                <p className="section-kicker mb-5 text-ink/70">Mission Briefing</p>
                <h1 className="section-heading text-[16vw] sm:text-[11vw] lg:text-[80px]">
                  EXPLORE
                  <br />
                  THE SPACE
                </h1>
                <p className="body-copy mx-auto mt-6 max-w-md text-sm sm:text-base lg:mx-0">
                  Many people sign up for affiliate programs with the hopes of
                  making some serious money.
                </p>
                <p className="mt-4 font-mono text-[11px] font-bold tracking-[0.16em] text-ink/80">
                  — JAMES SINGLETON
                </p>
                <a
                  href="#features"
                  className="mt-8 inline-flex items-center gap-2 rounded-md border-2 border-ink bg-ink px-6 py-3 font-mono text-sm font-bold tracking-[0.12em] text-paper transition-colors hover:bg-ink/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                >
                  EXPLORE FEATURES ↓
                </a>
              </div>
            </section>
          </div>
        </div>

        <section id="features" className="section section--dark">
          <div className="container text-center">
            <p className="section-kicker text-paper/70">Why Voyager</p>
            <h2 className="section-heading mt-4 text-4xl sm:text-5xl">BUILT FOR EXPLORERS</h2>
          </div>

          <FeatureGrid />
        </section>

        <section id="newsletter" className="section">
          <div className="container text-center">
            <p className="section-kicker text-ink/70">Stay in orbit</p>
            <h2 className="section-heading mt-4 text-3xl sm:text-4xl">GET MISSION UPDATES</h2>
            <p className="body-copy mx-auto mt-4 max-w-md text-sm sm:text-base">
              Join the crew. One email per launch — no spam, unsubscribe anytime.
            </p>
            <NewsletterForm />
          </div>
        </section>
      </main>

      <footer id="footer" className="section section--dark border-t border-paper/15">
        <div className="container flex flex-col items-center justify-between gap-8 md:flex-row md:items-start">
          <div className="flex items-center gap-2.5">
            <a
              href="#hero"
              className="flex items-center gap-2.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paper"
              aria-label="Voyager home"
            >
              <LogoMark className="h-6 w-6 text-paper" />
              <span className="font-mono text-sm font-bold tracking-[0.18em]">
                VOYAGER
              </span>
            </a>
          </div>

          <nav className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3" aria-label="Footer navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="font-mono text-[11px] font-bold tracking-[0.16em] text-paper/70 transition-colors hover:text-paper focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paper"
              >
                {link.label.toUpperCase()}
              </a>
            ))}
          </nav>
        </div>

        <p className="mt-10 text-center font-mono text-[11px] text-paper/50">
          © {new Date().getFullYear()} VOYAGER. Built for explorers.
        </p>
        <p className="mt-2 text-center">
          <a
            href="#hero"
            className="font-mono text-[11px] text-paper/40 transition-colors hover:text-paper/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paper"
          >
            ↑ Back to top
          </a>
        </p>
      </footer>
    </>
  );
}