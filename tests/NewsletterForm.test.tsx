import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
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

  it("shows inline error for invalid email on submit", async () => {
    render(<NewsletterForm />);
    const input = screen.getByPlaceholderText("you@example.com");
    const button = screen.getByRole("button", { name: /subscribe/i });

    await userEvent.type(input, "not-an-email");
    fireEvent.click(button);

    expect(screen.getByText(/please enter a valid email address/i)).toBeInTheDocument();
    expect(input).toHaveAttribute("aria-invalid", "true");
  });

  it("shows inline error for empty email on submit", async () => {
    render(<NewsletterForm />);
    const button = screen.getByRole("button", { name: /subscribe/i });

    fireEvent.click(button);

    expect(screen.getByText(/please enter a valid email address/i)).toBeInTheDocument();
  });

  it("shows loading state while submitting", async () => {
    render(<NewsletterForm />);
    const input = screen.getByPlaceholderText("you@example.com");
    const button = screen.getByRole("button", { name: /subscribe/i });

    await userEvent.type(input, "valid@example.com");
    fireEvent.click(button);

    expect(screen.getByRole("button", { name: /subscribing/i })).toBeDisabled();
    expect(screen.getByText(/subscribing/i)).toBeInTheDocument();
  });

  it("shows success feedback after valid submission", async () => {
    render(<NewsletterForm />);
    const input = screen.getByPlaceholderText("you@example.com");
    const button = screen.getByRole("button", { name: /subscribe/i });

    await userEvent.type(input, "valid@example.com");
    fireEvent.click(button);

    await waitFor(
      () => {
        expect(screen.getByText(/you're in/i)).toBeInTheDocument();
      },
      { timeout: 2000 }
    );

    // Input should be cleared after success
    expect(input).toHaveValue("");
  });

  it("shows demo notice", () => {
    render(<NewsletterForm />);
    expect(screen.getByText(/demo only/i)).toBeInTheDocument();
  });
});