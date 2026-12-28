"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { MouseEventHandler } from "react";
import type { NavLink } from "@/data/navigation";

export function MobileNav({ links }: { links: readonly NavLink[] }) {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const closeMenu = useCallback(() => {
    setOpen(false);
    requestAnimationFrame(() => buttonRef.current?.focus());
  }, []);

  useEffect(() => {
    if (!open) return;

    previousFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const backgroundRoots = Array.from(document.body.children).filter(
      (element): element is HTMLElement => element instanceof HTMLElement && !element.contains(panelRef.current) && !element.contains(buttonRef.current)
    );
    const previousInert = backgroundRoots.map((element) => element.inert);
    backgroundRoots.forEach((element) => { element.inert = true; });
    document.body.style.overflow = "hidden";

    const getFocusable = () => panelRef.current
      ? Array.from(panelRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'))
      : [];

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeMenu();
        return;
      }
      if (event.key !== "Tab") return;
      const focusable = getFocusable();
      if (!focusable.length) { event.preventDefault(); return; }
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;
      if (!panelRef.current?.contains(active)) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      } else if (event.shiftKey && active === first) {
        event.preventDefault(); last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault(); first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown, true);
    getFocusable()[0]?.focus();

    return () => {
      document.removeEventListener("keydown", onKeyDown, true);
      document.body.style.overflow = previousOverflow;
      backgroundRoots.forEach((element, index) => { element.inert = previousInert[index]; });
      requestAnimationFrame(() => {
        if (buttonRef.current?.isConnected) buttonRef.current.focus();
        else previousFocusRef.current?.focus();
      });
    };
  }, [open, closeMenu]);

  const handleBackdropClick: MouseEventHandler<HTMLDivElement> = (event) => {
    if (event.target === event.currentTarget) closeMenu();
  };

  return (
    <div className="md:hidden">
      <button ref={buttonRef} type="button" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-controls="mobile-navigation" aria-label={open ? "Close menu" : "Open menu"} className="relative z-30 flex h-9 w-9 items-center justify-center rounded-md border-2 border-ink bg-paper transition-colors hover:bg-ink hover:text-paper focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink">
        <span className="sr-only">Menu</span>
        <span aria-hidden="true" className={`block h-[2px] w-5 bg-current transition-transform duration-300 ${open ? "translate-y-[7px] rotate-45" : ""}`} />
        <span aria-hidden="true" className={`mt-1.5 block h-[2px] w-5 bg-current transition-opacity duration-300 ${open ? "opacity-0" : ""}`} />
        <span aria-hidden="true" className={`mt-1.5 block h-[2px] w-5 bg-current transition-transform duration-300 ${open ? "-translate-y-[7px] -rotate-45" : ""}`} />
      </button>
      {open && <div id="mobile-navigation" ref={panelRef} role="dialog" aria-modal="true" aria-label="Mobile navigation" onClick={handleBackdropClick} className="fixed inset-0 z-20 flex flex-col items-center justify-center gap-8 bg-paper/95 backdrop-blur-sm">
        {links.map((link) => <a key={link.label} href={link.href} onClick={closeMenu} className="font-mono text-lg font-bold tracking-[0.16em] text-ink transition-colors hover:text-ink/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink">{link.label.toUpperCase()}</a>)}
        <button type="button" onClick={closeMenu} className="absolute bottom-8 font-mono text-xs font-bold tracking-[0.16em] text-ink/60 hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink">CLOSE</button>
      </div>}
    </div>
  );
}
