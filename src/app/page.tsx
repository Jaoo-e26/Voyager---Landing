import { Alien } from "@/components/icons/Alien";
import { Astronaut } from "@/components/icons/Astronaut";
import { CometIcon } from "@/components/icons/CometIcon";
import { CraterMoon } from "@/components/icons/CraterMoon";
import { LogoMark } from "@/components/icons/LogoMark";
import { MobileNav } from "@/components/MobileNav";
import { OrbitIcon } from "@/components/icons/OrbitIcon";
import { RingedPlanet } from "@/components/icons/RingedPlanet";
import { Sparkle } from "@/components/icons/Sparkle";
import { Telescope } from "@/components/icons/Telescope";
import { Ufo } from "@/components/icons/Ufo";

const NAV_LINKS = ["News", "Observing", "Resources & Education", "About Us"];

export default function Home() {
  return (
    <>
      <div className="flex flex-1 items-center justify-center bg-background p-4 sm:p-8 lg:p-12">
        <main className="relative w-full max-w-[1400px] overflow-hidden rounded-[28px] border-[3px] border-ink bg-paper shadow-[0_30px_60px_-15px_rgba(0,0,0,0.35)]">
          <header className="relative z-20 flex items-center justify-between px-6 py-6 sm:px-10 lg:px-14">
            <div className="flex items-center gap-2.5">
              <LogoMark className="h-7 w-7 text-ink" />
              <span className="font-mono text-sm font-bold tracking-widest">
                VOYAGER
              </span>
            </div>

            <nav className="hidden items-center gap-10 md:flex">
              {NAV_LINKS.map((link) => (
                
                <a  
                key={link}
                  href="#"
                  className="group relative font-mono text-[11px] font-bold tracking-widest"
                >
                  {link.toUpperCase()}
                  <span className="absolute -bottom-1 left-0 h-[2px] w-0 bg-ink transition-all duration-300 group-hover:w-full" />
                </a>
              ))}
            </nav>

            <MobileNav links={NAV_LINKS} />
          </header>

          <section className="relative min-h-[560px] overflow-hidden px-6 pb-16 pt-4 sm:px-10 lg:min-h-[640px] lg:px-14">
            <Sparkle className="pointer-events-none absolute left-[46%] top-[10%] hidden h-3 w-3 text-ink lg:block" />
            <Sparkle className="pointer-events-none absolute right-[10%] top-[6%] hidden h-3 w-3 text-ink lg:block" />

            <div className="pointer-events-none absolute left-[2%] top-[22%] hidden h-[34%] w-[19%] min-h-[150px] min-w-[130px] rounded-[48%_52%_55%_45%/58%_42%_58%_42%] bg-ink lg:block" />
            <Alien className="pointer-events-none absolute left-[4.5%] top-[27%] hidden h-[24%] min-h-[115px] w-auto lg:block" />

            <RingedPlanet className="pointer-events-none absolute -right-[4%] top-[4%] hidden h-[42%] min-h-[200px] w-auto lg:block" />

            <div className="relative z-10 mx-auto max-w-md pt-14 text-center sm:pt-16 lg:absolute lg:left-[28%] lg:top-[20%] lg:mx-0 lg:max-w-lg lg:pt-0 lg:text-left">
              <h1 className="text-[15vw] leading-[0.85] font-display sm:text-[9vw] lg:text-[80px]">
                EXPLORE
                <br />
                THE SPACE
              </h1>
              <p className="mx-auto mt-6 max-w-md font-mono text-[13px] leading-relaxed text-ink/80 lg:mx-0">
                Many people sign up for affiliate programs with the hopes of
                making some serious money.
              </p>
              <p className="mt-4 font-mono text-[11px] font-bold tracking-widest">
                — JAMES SINGLETON
              </p>
            </div>

            <CraterMoon className="pointer-events-none absolute -left-[4%] bottom-[2%] hidden h-[27%] min-h-[125px] w-auto lg:block" />

            <Ufo className="pointer-events-none absolute left-[26%] bottom-[15%] hidden h-[12%] min-h-[65px] w-auto lg:block" />

            <Telescope className="pointer-events-none absolute left-[49%] bottom-0 hidden h-[21%] min-h-[105px] w-auto lg:block" />

            <div className="pointer-events-none absolute -right-[3%] -bottom-[4%] hidden h-[40%] w-[28%] min-h-[190px] min-w-[170px] rounded-[52%_48%_46%_54%/56%_44%_56%_44%] bg-ink/90 lg:block" />
            <Astronaut className="pointer-events-none absolute right-[6%] bottom-0 z-10 hidden h-[46%] min-h-[230px] w-auto lg:block" />

            <CraterMoon className="pointer-events-none absolute right-[16%] bottom-[3%] hidden h-[9%] min-h-[42px] w-auto lg:block" />
          </section>
        </main>
      </div>

      <section className="bg-ink px-6 py-20 text-paper sm:px-10 lg:px-14">
        <div className="mx-auto max-w-5xl text-center">
          <p className="font-mono text-[11px] font-bold tracking-widest text-paper/70">
            WHY VOYAGER
          </p>
          <h2 className="mt-4 font-display text-4xl leading-none sm:text-5xl">
            BUILT FOR EXPLORERS
          </h2>
        </div>

        <div className="mx-auto mt-16 grid max-w-5xl grid-cols-1 gap-12 md:grid-cols-3">
          <div className="text-center">
            <OrbitIcon className="mx-auto h-12 w-12 text-paper" />
            <h3 className="mt-6 font-display text-xl">LIVE SKY TRACKING</h3>
            <p className="mt-3 font-mono text-[13px] leading-relaxed text-paper/70">
              Follow real-time positions of planets, satellites, and deep-sky
              objects as they move across your night sky.
            </p>
          </div>

          <div className="text-center">
            <Telescope className="mx-auto h-14 w-auto text-paper" />
            <h3 className="mt-6 font-display text-xl">GUIDED OBSERVING</h3>
            <p className="mt-3 font-mono text-[13px] leading-relaxed text-paper/70">
              Step-by-step guides help beginners point a telescope with
              confidence, from setup to first light.
            </p>
          </div>

          <div className="text-center">
            <CometIcon className="mx-auto h-12 w-12 text-paper" />
            <h3 className="mt-6 font-display text-xl">COMMUNITY REPORTS</h3>
            <p className="mt-3 font-mono text-[13px] leading-relaxed text-paper/70">
              Share sightings and discoveries with a growing network of
              amateur astronomers around the world.
            </p>
          </div>
        </div>
      </section>

      <footer className="border-t border-paper/15 bg-ink px-6 py-12 text-paper sm:px-10 lg:px-14">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-8 md:flex-row md:items-start">
          <div className="flex items-center gap-2.5">
            <LogoMark className="h-6 w-6 text-paper" />
            <span className="font-mono text-sm font-bold tracking-widest">
              VOYAGER
            </span>
          </div>

          <nav className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
            {NAV_LINKS.map((link) => (
              
              <a  
              key={link}
                href="#"
                className="font-mono text-[11px] font-bold tracking-widest text-paper/70 hover:text-paper"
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