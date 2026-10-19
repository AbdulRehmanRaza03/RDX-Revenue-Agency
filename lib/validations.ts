import { z } from "zod";

/**
 * Validation schemas (Section 12.2 / 12.6).
 * Used on the client (React Hook Form + Zod) and the server (route handler).
 * Never trust the client — the server re-validates.
 */

export const challengeIdSchema = z.enum([
  "c1",
  "c2",
  "c3",
  "c4",
  "c5",
  "c6",
  "c7",
  "c8",
]);

export const revenueStageSchema = z.enum([
  "pre-revenue",
  "early",
  "growing",
  "scaling",
]);

export const salesMotionSchema = z.enum([
  "founder-led",
  "sales-team",
  "product-led",
  "agency-partner",
]);

export const leadSourceSchema = z.enum(["diagnostic_quiz", "contact_form"]);

/** Lead submission payload (Section 12.6). */
export const leadSchema = z
  .object({
    full_name: z.string().min(1, "Name is required").max(200),
    work_email: z.string().email("Enter a valid work email").max(254),
    company_name: z.string().max(200).optional().or(z.literal("")),
    company_website: z
      .string()
      .url("Enter a valid URL")
      .max(500)
      .optional()
      .or(z.literal("")),
    revenue_stage: revenueStageSchema.optional(),
    industry_sales_motion: salesMotionSchema.optional(),
    selected_challenges: z.array(challengeIdSchema).max(3),
    recommended_roadmap: z.array(z.string()).min(1),
    lead_source: leadSourceSchema,
    project_notes: z.string().max(2000).optional().or(z.literal("")),
    consent_given: z.literal(true, {
      errorMap: () => ({ message: "Consent is required" }),
    }),
  })
  .refine(
    (data) =>
      data.lead_source === "contact_form" ||
      data.selected_challenges.length >= 1,
    {
      message: "Select at least one challenge",
      path: ["selected_challenges"],
    }
  );

export type LeadPayload = z.infer<typeof leadSchema>;
