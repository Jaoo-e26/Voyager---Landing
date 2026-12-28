import { NAV_LINKS } from "@/data/navigation";
import { Header } from "@/components/Header";
import { HeroScene } from "@/components/HeroScene";
import { FeatureGrid } from "@/components/FeatureGrid";
import { LogoMark } from "@/components/icons";

export default function Home() {
  return (
    <>
      <div className="flex flex-1 items-center justify-center bg-background px-4 py-6 sm:px-6 sm:py-10 lg:px-12 lg:py-16">
        <main
          id="main-content"
          className="relative w-full max-w-[1400px] overflow-hidden rounded-[28px] border-4 border-ink bg-paper shadow-[0_30px_60px_-15px_rgba(0,0,0,0.35)]"
        >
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
            </div>
          </section>
        </main>
      </div>

      <section className="section section--dark">
        <div className="container text-center">
          <p className="section-kicker text-paper/70">Why Voyager</p>
          <h2 className="section-heading mt-4 text-4xl sm:text-5xl">BUILT FOR EXPLORERS</h2>
        </div>

        <FeatureGrid />
      </section>

      <footer className="section section--dark border-t border-paper/15">
        <div className="container flex flex-col items-center justify-between gap-8 md:flex-row md:items-start">
          <div className="flex items-center gap-2.5">
            <LogoMark className="h-6 w-6 text-paper" />
            <span className="font-mono text-sm font-bold tracking-[0.18em]">
              VOYAGER
            </span>
          </div>

          <nav className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3" aria-label="Footer navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link}
                href="#"
                className="font-mono text-[11px] font-bold tracking-[0.16em] text-paper/70 hover:text-paper"
              >
                {link.toUpperCase()}
              </a>
            ))}
          </nav>
        </div>

        <p className="mt-10 text-center font-mono text-[11px] text-paper/50">
          © {new Date().getFullYear()} VOYAGER. Built for explorers.
        </p>
      </footer>
    </>
  );
}
