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
    expect(screen.getByRole("button", { name: /subscribe/i })).not.toBeDisabled();
  });
  it("shows inline error and keeps the entered value after an invalid submission", () => {
    render(<NewsletterForm />);
    const input = screen.getByPlaceholderText("you@example.com");
    fireEvent.change(input, { target: { value: "not-an-email" } });
    fireEvent.click(screen.getByRole("button", { name: /subscribe/i }));
    expect(screen.getByText(/please enter a valid email address/i)).toBeInTheDocument();
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(input).toHaveValue("not-an-email");
  });
  it("shows inline error for empty email on submit", () => {
    render(<NewsletterForm />);
    fireEvent.click(screen.getByRole("button", { name: /subscribe/i }));
    expect(screen.getByRole("status")).toHaveTextContent(/please enter a valid email address/i);
  });
  it("shows loading state while submitting", () => {
    render(<NewsletterForm />);
    fireEvent.change(screen.getByPlaceholderText("you@example.com"), { target: { value: "valid@example.com" } });
    fireEvent.click(screen.getByRole("button", { name: /subscribe/i }));
    expect(screen.getByRole("button", { name: /subscribing/i })).toBeDisabled();
  });
  it("shows demo success feedback after valid submission", async () => {
    render(<NewsletterForm />);
    const input = screen.getByPlaceholderText("you@example.com");
    fireEvent.change(input, { target: { value: "valid@example.com" } });
    fireEvent.click(screen.getByRole("button", { name: /subscribe/i }));
    await screen.findByText(/demo: your email was accepted/i, {}, { timeout: 2000 });
    expect(input).toHaveValue("");
  });
  it("shows demo notice", () => {
    render(<NewsletterForm />);
    expect(screen.getByText(/demo only/i)).toBeInTheDocument();
  });
});
