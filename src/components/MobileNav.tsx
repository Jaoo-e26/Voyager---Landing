"use client";

import { useState } from "react";

export function MobileNav({ links }: { links: string[] }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden">
      <button
        onClick={() => setOpen(!open)}
        aria-label="Toggle menu"
        className="relative z-30 flex h-6 w-7 flex-col justify-between"
      >
        <span
          className={`h-[2px] w-full bg-ink transition-transform duration-300 ${
            open ? "translate-y-[10px] rotate-45" : ""
          }`}
        />
        <span
          className={`h-[2px] w-full bg-ink transition-opacity duration-300 ${
            open ? "opacity-0" : ""
          }`}
        />
        <span
          className={`h-[2px] w-full bg-ink transition-transform duration-300 ${
            open ? "-translate-y-[10px] -rotate-45" : ""
          }`}
        />
      </button>

      {open && (
        <div className="fixed inset-0 z-20 flex flex-col items-center justify-center gap-8 bg-paper">
          {links.map((link) => (
            
            <a  
            key={link}
              href="#"
              onClick={() => setOpen(false)}
              className="font-mono text-lg font-bold tracking-widest text-ink"
            >
              {link.toUpperCase()}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}