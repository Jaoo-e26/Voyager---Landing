import { Alien, Astronaut, CraterMoon, RingedPlanet, Sparkle, Telescope, Ufo } from "@/components/icons";

export function HeroScene() {
  return (
    <>
      <Sparkle className="pointer-events-none absolute left-[46%] top-[10%] hidden h-3 w-3 text-ink lg:block" />
      <Sparkle className="pointer-events-none absolute right-[10%] top-[6%] hidden h-3 w-3 text-ink lg:block" />

      <div className="pointer-events-none absolute left-[2%] top-[22%] hidden h-[34%] w-[19%] min-h-[150px] min-w-[130px] rounded-[48%_52%_55%_45%/58%_42%_58%_42%] bg-ink lg:block" />
      <Alien className="pointer-events-none absolute left-[4.5%] top-[27%] hidden h-[24%] min-h-[115px] w-auto lg:block" />

      <RingedPlanet className="pointer-events-none absolute -right-[4%] top-[4%] hidden h-[42%] min-h-[200px] w-auto lg:block" />

      <CraterMoon className="pointer-events-none absolute -left-[4%] bottom-[2%] hidden h-[27%] min-h-[125px] w-auto lg:block" />

      <Ufo className="pointer-events-none absolute left-[26%] bottom-[15%] hidden h-[12%] min-h-[65px] w-auto lg:block" />

      <Telescope className="pointer-events-none absolute left-[49%] bottom-0 hidden h-[21%] min-h-[105px] w-auto lg:block" />

      <div className="pointer-events-none absolute -right-[3%] -bottom-[4%] hidden h-[40%] w-[28%] min-h-[190px] min-w-[170px] rounded-[52%_48%_46%_54%/56%_44%_56%_44%] bg-ink/90 lg:block" />
      <Astronaut className="pointer-events-none absolute right-[6%] bottom-0 z-10 hidden h-[46%] min-h-[230px] w-auto lg:block" />

      <CraterMoon className="pointer-events-none absolute right-[16%] bottom-[3%] hidden h-[9%] min-h-[42px] w-auto lg:block" />
    </>
  );
}