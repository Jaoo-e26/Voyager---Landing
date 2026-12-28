"use client";

import { useEffect, useRef, useState } from "react";
import type { MouseEventHandler } from "react";
import type { NavLink } from "@/data/navigation";

export function MobileNav({ links }: { links: readonly NavLink[] }) {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const getFocusable = () => {
      if (!panelRef.current) return [];
      return Array.from(
        panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      );
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        buttonRef.current?.focus();
        return;
      }

      if (event.key !== "Tab") return;

      const focusable = getFocusable();
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey) {
        if (document.activeElement === first) {
          event.preventDefault();
          last.focus();
        }
      } else {
        if (document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", onKeyDown);

    const firstLink = panelRef.current?.querySelector<HTMLAnchorElement>("a");
    firstLink?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const handleBackdropClick: MouseEventHandler<HTMLDivElement> = (event) => {
    if (event.target === event.currentTarget) {
      setOpen(false);
      buttonRef.current?.focus();
    }
  };

  return (
    <div className="md:hidden">
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls="mobile-navigation"
        aria-label={open ? "Close menu" : "Open menu"}
        className="relative z-30 flex h-9 w-9 items-center justify-center rounded-md border-2 border-ink bg-paper transition-colors hover:bg-ink hover:text-paper focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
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
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          onClick={handleBackdropClick}
          className="fixed inset-0 z-20 flex flex-col items-center justify-center gap-8 bg-paper/95 backdrop-blur-sm"
        >
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => {
                setOpen(false);
                buttonRef.current?.focus();
              }}
              className="font-mono text-lg font-bold tracking-[0.16em] text-ink transition-colors hover:text-ink/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
            >
              {link.label.toUpperCase()}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              buttonRef.current?.focus();
            }}
            className="absolute bottom-8 font-mono text-xs font-bold tracking-[0.16em] text-ink/60 hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            CLOSE
          </button>
        </div>
      )}
    </div>
  );
}