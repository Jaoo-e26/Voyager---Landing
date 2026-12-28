import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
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

  it("shows inline error for invalid email on submit", () => {
    render(<NewsletterForm />);
    const input = screen.getByPlaceholderText("you@example.com");
    const button = screen.getByRole("button", { name: /subscribe/i });

    fireEvent.change(input, { target: { value: "not-an-email" } });
    fireEvent.click(button);

    expect(screen.getByText(/please enter a valid email address/i)).toBeInTheDocument();
    expect(input).toHaveAttribute("aria-invalid", "true");
  });

  it("shows inline error for empty email on submit", () => {
    render(<NewsletterForm />);
    const button = screen.getByRole("button", { name: /subscribe/i });

    fireEvent.click(button);

    expect(screen.getByText(/please enter a valid email address/i)).toBeInTheDocument();
  });

  it("shows loading state while submitting", () => {
    render(<NewsletterForm />);
    const input = screen.getByPlaceholderText("you@example.com");
    const button = screen.getByRole("button", { name: /subscribe/i });

    fireEvent.change(input, { target: { value: "valid@example.com" } });
    fireEvent.click(button);

    expect(screen.getByRole("button", { name: /subscribing/i })).toBeDisabled();
    expect(screen.getByText(/subscribing/i)).toBeInTheDocument();
  });

  it("shows success feedback after valid submission", async () => {
    render(<NewsletterForm />);
    const input = screen.getByPlaceholderText("you@example.com");
    const button = screen.getByRole("button", { name: /subscribe/i });

    fireEvent.change(input, { target: { value: "valid@example.com" } });
    fireEvent.click(button);

    await screen.findByText(/demo: your email was accepted/i, {}, { timeout: 2000 });

    // Input should be cleared after success
    expect(input).toHaveValue("");
  });

  it("shows demo notice", () => {
    render(<NewsletterForm />);
    expect(screen.getByText(/demo only/i)).toBeInTheDocument();
  });
});