"use client";

import { useState } from "react";

type Status = "idle" | "loading" | "success" | "error";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const [touched, setTouched] = useState(false);

  const isValid = EMAIL_REGEX.test(email.trim());
  const showError = touched && !isValid && email.length > 0;

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setTouched(true);

    if (!isValid) {
      setStatus("error");
      setMessage("Please enter a valid email address.");
      return;
    }

    setStatus("loading");
    setMessage("");

    try {
      // Simulated submission. Replace with a real endpoint (fetch("/api/subscribe", ...))
      // and handle non-2xx responses / network errors below.
      await new Promise((resolve) => setTimeout(resolve, 900));

      // Simulate a successful response
      setStatus("success");
      setMessage("You're in! Check your inbox for the next mission briefing.");
      setEmail("");
      setTouched(false);
    } catch (error) {
      setStatus("error");
      setMessage(
        error instanceof Error
          ? `Something went wrong: ${error.message}`
          : "Something went wrong. Please try again."
      );
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="mx-auto mt-8 flex w-full max-w-md flex-col gap-3 sm:flex-row"
      aria-describedby="newsletter-status"
    >
      <div className="flex-1">
        <label htmlFor="newsletter-email" className="sr-only">
          Email address
        </label>
        <input
          id="newsletter-email"
          type="email"
          name="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          onBlur={() => setTouched(true)}
          placeholder="you@example.com"
          autoComplete="email"
          required
          aria-invalid={showError}
          aria-describedby={showError ? "newsletter-error" : undefined}
          className={`w-full rounded-md border-2 bg-paper px-4 py-3 font-mono text-sm text-ink placeholder:text-ink/40 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
            showError ? "border-red-600" : "border-ink"
          }`}
        />
        {showError && (
          <p id="newsletter-error" className="mt-2 font-mono text-xs text-red-600">
            Please enter a valid email address.
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={status === "loading"}
        className="inline-flex items-center justify-center gap-2 rounded-md border-2 border-ink bg-ink px-6 py-3 font-mono text-sm font-bold tracking-[0.12em] text-paper transition-colors hover:bg-ink/90 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
      >
        {status === "loading" && (
          <span
            aria-hidden="true"
            className="h-4 w-4 animate-spin rounded-full border-2 border-paper/40 border-t-paper"
          />
        )}
        {status === "loading" ? "SUBSCRIBING..." : "SUBSCRIBE"}
      </button>

      <div
        id="newsletter-status"
        role="status"
        aria-live="polite"
        className="sr-only"
      >
        {message}
      </div>

      {status === "success" && (
        <p className="w-full text-center font-mono text-sm font-bold text-green-700 sm:col-span-2">
          ✓ {message}
        </p>
      )}
      {status === "error" && message && !showError && (
        <p className="w-full text-center font-mono text-sm font-bold text-red-600 sm:col-span-2">
          {message}
        </p>
      )}
    </form>
  );
}