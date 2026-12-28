"use client";

import { useState } from "react";
import { isValidEmail } from "@/lib/validation";

type Status = "idle" | "loading" | "success" | "error";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const [touched, setTouched] = useState(false);

  const isValid = isValidEmail(email);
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
      // DEMO: simulates a network request. Replace with a real endpoint
      // (e.g. fetch("/api/subscribe", { method: "POST", body: ... }))
      // when the newsletter backend is available (see README roadmap).
      await new Promise((resolve) => setTimeout(resolve, 900));

      setStatus("success");
      setMessage("Demo: your email was accepted. (No real subscription created.)");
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

      <p className="w-full text-center font-mono text-[10px] text-ink/40 sm:col-span-2">
        Demo only — no real subscription is created.
      </p>
    </form>
  );
}