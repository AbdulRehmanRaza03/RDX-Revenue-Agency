import type { Metadata } from "next";
import { LegalPage, P } from "@/components/seo/LegalPage";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description:
    "How RDX Revenue Agency uses cookies. This website does not use non-essential analytics or advertising cookies.",
  alternates: { canonical: "/cookie-policy" },
};

export default function CookiePolicyPage() {
  return (
    <LegalPage
      title="Cookie Policy"
      intro="This Cookie Policy explains what cookies are and how RDX Revenue Agency uses them."
      sections={[
        {
          id: "what-are-cookies",
          title: "What are cookies?",
          body: (
            <P>Cookies are small text files placed on your device when you visit a website. They help websites remember information about your visit and are widely used to make websites function efficiently.</P>
          ),
        },
        {
          id: "cookies-we-use",
          title: "Cookies we use",
          body: (
            <P>At this time, this website does <strong>not</strong> use non-essential analytics cookies, advertising cookies, marketing cookies, or third-party tracking. No cookie consent banner is therefore required or displayed.</P>
          ),
        },
        {
          id: "essential-cookies",
          title: "Essential / strictly necessary cookies",
          body: (
            <P>Any cookies that are used are limited to those strictly necessary for basic website functionality and security. These cannot be disabled without affecting how the site works.</P>
          ),
        },
        {
          id: "analytics-advertising",
          title: "Analytics, functional, and advertising cookies",
          body: (
            <P>We do not currently implement analytics, functional, advertising, or third-party marketing cookies. If we add these in the future, we will update this policy and implement a consent mechanism before activating them for EU/UK visitors where required.</P>
          ),
        },
        {
          id: "managing-cookies",
          title: "Managing cookies",
          body: (
            <P>You can control and delete cookies through your browser settings. Most browsers allow you to block or delete cookies. Disabling essential cookies may affect site functionality.</P>
          ),
        },
        {
          id: "changes",
          title: "Changes to this policy",
          body: (
            <P>We may update this Cookie Policy from time to time. The current version is always available on this page.</P>
          ),
        },
      ]}
    />
  );
}
