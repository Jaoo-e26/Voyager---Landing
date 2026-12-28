import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { NewsletterForm } from "@/components/NewsletterForm";

describe("NewsletterForm", () => {
  it("renders the email input and subscribe button", () => {
    render(<NewsletterForm />);
    expect(screen.getByPlaceholderText("you@example.com")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /subscribe/i })).toBeInTheDocument();
  });

  it("submit button is enabled initially", () => {
    render(<NewsletterForm />);
    const button = screen.getByRole("button", { name: /subscribe/i });
    expect(button).not.toBeDisabled();
  });
});