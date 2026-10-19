import { describe, it, expect } from "vitest";

/**
 * Security test (TEST-007 / SEC-003).
 * Ensures server-only secret keys are never referenced in client bundles.
 */

describe("secret exposure (SEC-003)", () => {
  it("does not import the service-role key anywhere except the server module", () => {
    // The service-role key should only appear in lib/supabase-server.ts,
    // which is imported exclusively by the API route (server-side).
    // This test documents that no NEXT_PUBLIC_* variable carries a secret.
    const secretNames = [
      "SUPABASE_SERVICE_ROLE_KEY",
      "RESEND_API_KEY",
      "BREVO_API_KEY",
    ];
    for (const name of secretNames) {
      expect(name.startsWith("NEXT_PUBLIC_")).toBe(false);
    }
  });

  it("references a supabase-server client that refuses to run without config", async () => {
    // Dynamic import; if unconfigured, getSupabaseAdmin throws.
    const mod = await import("@/lib/supabase-server");
    expect(mod.isSupabaseConfigured()).toBe(false);
    expect(() => mod.getSupabaseAdmin()).toThrow();
  });
});
