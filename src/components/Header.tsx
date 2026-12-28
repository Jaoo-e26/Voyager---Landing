import type { NavLink } from "@/data/navigation";
import { LogoMark } from "@/components/icons";
import { MobileNav } from "@/components/MobileNav";

interface HeaderProps {
  links: readonly NavLink[];
}

export function Header({ links }: HeaderProps) {
  return (
    <header className="relative z-20 flex items-center justify-between gap-4 border-b border-ink/10 px-5 py-5 sm:px-8 lg:px-14 lg:py-6">
      <a
        href="#hero"
        className="flex items-center gap-2.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
        aria-label="Voyager home"
      >
        <LogoMark className="h-7 w-7 text-ink" />
        <span className="font-mono text-sm font-bold tracking-[0.18em]">
          VOYAGER
        </span>
      </a>

      <nav className="hidden items-center gap-8 md:flex" aria-label="Primary navigation">
        {links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className="group relative font-mono text-[11px] font-bold tracking-[0.16em] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
          >
            {link.label.toUpperCase()}
            <span className="absolute -bottom-1 left-0 h-[2px] w-0 bg-ink transition-all duration-300 group-hover:w-full" />
          </a>
        ))}
      </nav>

      <MobileNav links={links} />
    </header>
  );
}