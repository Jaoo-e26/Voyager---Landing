"use client";

import { useState } from "react";
import type { NavLink } from "@/data/navigation";

export function MobileNav({ links }: { links: readonly NavLink[] }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls="mobile-navigation"
        aria-label={open ? "Close menu" : "Open menu"}
        className="relative z-30 flex h-9 w-9 items-center justify-center rounded-md border-2 border-ink bg-paper transition-colors hover:bg-ink hover:text-paper"
      >
        <span className="sr-only">Menu</span>
        <span
          aria-hidden="true"
          className={`block h-[2px] w-5 bg-current transition-transform duration-300 ${
            open ? "translate-y-[7px] rotate-45" : ""
          }`}
        />
        <span
          aria-hidden="true"
          className={`mt-1.5 block h-[2px] w-5 bg-current transition-opacity duration-300 ${
            open ? "opacity-0" : ""
          }`}
        />
        <span
          aria-hidden="true"
          className={`mt-1.5 block h-[2px] w-5 bg-current transition-transform duration-300 ${
            open ? "-translate-y-[7px] -rotate-45" : ""
          }`}
        />
      </button>

      {open && (
        <div
          id="mobile-navigation"
          className="fixed inset-0 z-20 flex flex-col items-center justify-center gap-8 bg-paper/95 backdrop-blur-sm"
        >
          {links.map((link) => (
            <a
              key={link}
              href="#"
              onClick={() => setOpen(false)}
              className="font-mono text-lg font-bold tracking-[0.16em] text-ink"
            >
              {link.toUpperCase()}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
