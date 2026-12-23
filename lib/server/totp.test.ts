import { describe, expect, it } from "vitest";
import { base32Decode, base32Encode, hotp, verifyTotp } from "./totp";

describe("totp", () => {
  // RFC 6238 test secret "12345678901234567890"
  const secret = base32Encode(Buffer.from("12345678901234567890"));

  it("round-trips base32", () => {
    expect(base32Decode(secret).toString()).toBe("12345678901234567890");
  });

  it("matches RFC 4226 HOTP vectors", () => {
    expect(hotp(secret, 0)).toBe("755224");
    expect(hotp(secret, 1)).toBe("287082");
    expect(hotp(secret, 9)).toBe("520489");
  });

  it("matches RFC 6238 at T=59s and accepts one step of drift", () => {
    expect(hotp(secret, 1)).toBe("287082");
    expect(verifyTotp(secret, "287082", 59_000)).toBe(1);
    expect(verifyTotp(secret, "287082", 89_000)).toBe(1);
    expect(verifyTotp(secret, "287082", 200_000)).toBeNull();
    expect(verifyTotp(secret, "abc", 59_000)).toBeNull();
  });
});
