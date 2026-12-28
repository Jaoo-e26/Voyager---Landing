"use client";

import { useEffect, useRef, useState } from "react";
import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { MobileNav } from "@/components/MobileNav";
import { NAV_LINKS } from "@/data/navigation";

function Harness() {
  return <><button type="button">Background action</button><MobileNav links={NAV_LINKS} /></>;
}

describe("MobileNav", () => {
  it("opens, focuses the first link, and closes by Escape restoring the trigger", async () => {
    render(<Harness />);
    const trigger = screen.getByRole("button", { name: "Open menu" });
    fireEvent.click(trigger);
    const dialog = screen.getByRole("dialog", { name: "Mobile navigation" });
    expect(within(dialog).getByRole("link", { name: "HOME" })).toHaveFocus();
    fireEvent.keyDown(document, { key: "Escape" });
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
    await waitFor(() => expect(screen.getByRole("button", { name: "Open menu" })).toHaveFocus());
  });

  it("keeps Tab and Shift+Tab inside the menu even if focus was moved outside", () => {
    render(<Harness />);
    fireEvent.click(screen.getByRole("button", { name: "Open menu" }));
    const dialog = screen.getByRole("dialog");
    const links = within(dialog).getAllByRole("link");
    const close = within(dialog).getByRole("button", { name: "CLOSE" });
    const background = screen.getByRole("button", { name: "Background action" });

    background.focus();
    fireEvent.keyDown(document, { key: "Tab" });
    expect(links[0]).toHaveFocus();

    background.focus();
    fireEvent.keyDown(document, { key: "Tab", shiftKey: true });
    expect(close).toHaveFocus();

    links[0].focus();
    fireEvent.keyDown(document, { key: "Tab", shiftKey: true });
    expect(close).toHaveFocus();
  });

  it("uses links with the expected real section anchors", () => {
    render(<Harness />);
    fireEvent.click(screen.getByRole("button", { name: "Open menu" }));
    expect(within(screen.getByRole("dialog")).getByRole("link", { name: "FEATURES" })).toHaveAttribute("href", "#features");
    expect(within(screen.getByRole("dialog")).getByRole("link", { name: "NEWSLETTER" })).toHaveAttribute("href", "#newsletter");
  });
});
