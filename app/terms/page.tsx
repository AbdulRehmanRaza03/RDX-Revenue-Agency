import { redirect } from "next/navigation";

/**
 * Legacy /terms route — redirect to the canonical /terms-and-conditions.
 */
export default function TermsRedirect() {
  redirect("/terms-and-conditions");
}
