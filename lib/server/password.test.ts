import { describe, expect, it } from "vitest";
import { hashPassword, passwordProblem, verifyPassword } from "./password";

describe("password", () => {
  it("hashes and verifies", async () => {
    const h = await hashPassword("Correct-Horse-9");
    expect(h.startsWith("scrypt$")).toBe(true);
    expect(await verifyPassword("Correct-Horse-9", h)).toBe(true);
    expect(await verifyPassword("wrong", h)).toBe(false);
  });
  it("enforces strength", () => {
    expect(passwordProblem("short")).not.toBeNull();
    expect(passwordProblem("alllowercase123!")).not.toBeNull();
    expect(passwordProblem("Good-Password-42")).toBeNull();
  });
});
