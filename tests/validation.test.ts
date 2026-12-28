import { describe, it, expect } from "vitest";
import { isValidEmail } from "@/lib/validation";

describe("isValidEmail", () => {
  it("accepts a valid email", () => {
    expect(isValidEmail("user@example.com")).toBe(true);
  });

  it("accepts email with subdomain", () => {
    expect(isValidEmail("user@mail.example.com")).toBe(true);
  });

  it("trims surrounding whitespace", () => {
    expect(isValidEmail("  user@example.com  ")).toBe(true);
  });

  it("rejects empty string", () => {
    expect(isValidEmail("")).toBe(false);
  });

  it("rejects string without @", () => {
    expect(isValidEmail("userexample.com")).toBe(false);
  });

  it("rejects string without domain", () => {
    expect(isValidEmail("user@")).toBe(false);
  });

  it("rejects string without TLD", () => {
    expect(isValidEmail("user@example")).toBe(false);
  });

  it("rejects string with spaces", () => {
    expect(isValidEmail("user @example.com")).toBe(false);
  });
});