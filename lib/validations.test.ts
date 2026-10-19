import { describe, it, expect } from "vitest";
import { leadSchema } from "@/lib/validations";

/**
 * Validation tests (TEST-003, TEST-006).
 * Coverage: required fields, email, enum constraints, consent,
 * diagnostic vs contact challenge rules.
 */

const validDiagnosticLead = {
  full_name: "Jane Doe",
  work_email: "jane@company.com",
  company_name: "Acme",
  company_website: "",
  revenue_stage: "growing",
  industry_sales_motion: "founder-led",
  selected_challenges: ["c1", "c4"],
  recommended_roadmap: ["ICP framework", "Research expansion"],
  lead_source: "diagnostic_quiz",
  project_notes: "",
  consent_given: true,
};

describe("leadSchema", () => {
  it("accepts a valid diagnostic lead", () => {
    const result = leadSchema.safeParse(validDiagnosticLead);
    expect(result.success).toBe(true);
  });

  it("rejects a missing name", () => {
    const result = leadSchema.safeParse({
      ...validDiagnosticLead,
      full_name: "",
    });
    expect(result.success).toBe(false);
  });

  it("rejects an invalid email", () => {
    const result = leadSchema.safeParse({
      ...validDiagnosticLead,
      work_email: "not-an-email",
    });
    expect(result.success).toBe(false);
  });

  it("rejects a diagnostic lead with no challenges", () => {
    const result = leadSchema.safeParse({
      ...validDiagnosticLead,
      selected_challenges: [],
    });
    expect(result.success).toBe(false);
  });

  it("accepts a contact-form lead with empty challenges", () => {
    const result = leadSchema.safeParse({
      ...validDiagnosticLead,
      lead_source: "contact_form",
      selected_challenges: [],
      recommended_roadmap: ["Contact form inquiry"],
    });
    expect(result.success).toBe(true);
  });

  it("rejects missing consent", () => {
    const result = leadSchema.safeParse({
      ...validDiagnosticLead,
      consent_given: false,
    });
    expect(result.success).toBe(false);
  });

  it("rejects an invalid challenge id", () => {
    const result = leadSchema.safeParse({
      ...validDiagnosticLead,
      selected_challenges: ["c99"],
    });
    expect(result.success).toBe(false);
  });

  it("rejects more than 3 challenges", () => {
    const result = leadSchema.safeParse({
      ...validDiagnosticLead,
      selected_challenges: ["c1", "c2", "c3", "c4"],
    });
    expect(result.success).toBe(false);
  });

  it("rejects an invalid revenue stage", () => {
    const result = leadSchema.safeParse({
      ...validDiagnosticLead,
      revenue_stage: "huge-enterprise",
    });
    expect(result.success).toBe(false);
  });
});
