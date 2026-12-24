import type { Metadata } from "next";
import { LegalPage, P } from "@/components/seo/LegalPage";
import { legalConfig } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description:
    "How RDX Revenue Agency uses cookies and similar technologies: no advertising or tracking cookies, cookieless first-party visitor statistics, and security cookies for the private admin area only.",
  alternates: { canonical: "/cookie-policy" },
  robots: { index: false, follow: true },
};

export default function CookiePolicyPage() {
  const e = legalConfig;

  return (
    <LegalPage
      title="Cookie Policy"
      meta={{
        effectiveDate: e.cookieEffectiveDate,
        lastUpdated: e.cookieLastUpdated,
        website: e.websiteUrl,
        contact: e.contactEmail,
      }}
      intro={`${e.entityName} (“RDX”, “we”, “our”, or “us”) is committed to maintaining transparency regarding the technologies used on our website. This Cookie Policy explains how cookies, local storage, embedded content, and similar technologies may be used when visitors access or interact with our website.`}
      sections={[
        {
          id: "introduction",
          title: "Introduction",
          body: (
            <>
              <P>{e.entityName} (“RDX”, “we”, “our”, or “us”) is committed to maintaining transparency regarding the technologies used on our website.</P>
              <P>This Cookie Policy explains how cookies, local storage, embedded content, and similar technologies may be used when visitors access or interact with our website.</P>
              <P>It also explains how we handle website functionality, third-party integrations, and information collected through our lead-generation forms.</P>
              <P>Our objective is to provide a transparent, secure, and user-friendly browsing experience while respecting applicable privacy and data protection requirements.</P>
              <P>This policy should be read together with our <a href="/privacy-policy" className="text-accent underline">Privacy Policy</a> and <a href="/terms-and-conditions" className="text-accent underline">Terms &amp; Conditions</a>.</P>
            </>
          ),
        },
        {
          id: "what-are-cookies",
          title: "What Are Cookies?",
          body: (
            <>
              <P>Cookies are small text files that websites may store on a visitor’s device when they access a website.</P>
              <P>They are commonly used to support website functionality, remember preferences, maintain sessions, measure website performance, and support advertising or analytics activities.</P>
              <P>In addition to cookies, websites may use other technologies, including:</P>
              <ul className="list-disc pl-6 flex flex-col gap-1.5">
                <li>Local storage and session storage.</li>
                <li>Tracking pixels and web beacons.</li>
                <li>Embedded third-party content.</li>
                <li>Browser-based storage technologies.</li>
                <li>Other technologies that store or access information on a visitor’s device.</li>
              </ul>
              <P>These technologies may serve different purposes and are subject to applicable privacy and consent requirements.</P>
            </>
          ),
        },
        {
          id: "current-use",
          title: "Our Current Use of Cookies and Tracking Technologies",
          body: (
            <>
              <P>In short: <strong>public visitors receive no cookies from RDX.</strong> We do not use advertising cookies, tracking pixels or cross-site trackers.</P>
              <P>Our website does not include:</P>
              <ul className="list-disc pl-6 flex flex-col gap-1.5">
                <li>Google Analytics 4 or Google Tag Manager.</li>
                <li>Meta Pixel or LinkedIn Insight Tag.</li>
                <li>Microsoft Clarity, Hotjar or session-recording tools.</li>
                <li>Any other advertising or cross-site behavioural tracker.</li>
              </ul>
              <P>We do run our own privacy-friendly visitor statistics (explained in the “Website Analytics” section below). They work without cookies and without storing anything on your device.</P>
              <P>The only cookies our own code sets belong to the private admin area, which only the site owner uses (see “Admin Area Security Cookies”).</P>
            </>
          ),
        },
        {
          id: "local-storage",
          title: "Local Storage and Website Functionality",
          body: (
            <>
              <P>Our website uses a browser local storage mechanism identified as <code className="rounded bg-surface-light px-1.5 py-0.5 font-mono text-xs dark:bg-surface-dark">rdx_failed_lead</code>.</P>
              <P>This mechanism supports the retry process when a contact-form submission fails.</P>
              <P>Its purpose is limited to helping recover a failed lead submission. It is not used for advertising, visitor profiling, behavioural analytics, or cross-site tracking.</P>
              <P>Local storage is technically different from cookies, although privacy laws may regulate certain device-storage technologies in similar ways.</P>
              <P>The retention period and exact contents of this temporary retry information depend on the application’s implementation. Visitors may also clear browser storage through their browser settings.</P>
            </>
          ),
        },
        {
          id: "third-party-embeds",
          title: "Third-Party Embedded Content",
          body: (
            <>
              <P>Our website may display content provided by external platforms.</P>
              <P><strong>5.1 YouTube Privacy-Enhanced Embeds</strong></P>
              <P>Certain blog pages may contain embedded YouTube videos through the privacy-enhanced domain:</P>
              <P><code className="rounded bg-surface-light px-1.5 py-0.5 font-mono text-xs dark:bg-surface-dark">youtube-nocookie.com</code></P>
              <P>This integration is intended to reduce the use of cookies before visitors interact with embedded video content.</P>
              <P>When a visitor interacts with or plays an embedded video, YouTube or Google may process technical information and may place cookies or use similar technologies on the visitor’s device.</P>
              <P>Such activity is governed by the relevant third party’s privacy and cookie practices.</P>
              <P>RDX does not independently control cookies placed by YouTube or Google.</P>
              <P>For additional information, visitors may review:</P>
              <ul className="list-disc pl-6 flex flex-col gap-1.5">
                <li>Google’s Privacy Policy: <a href="https://policies.google.com/privacy" className="text-accent underline" rel="noopener noreferrer">https://policies.google.com/privacy</a></li>
                <li>Google’s advertising and privacy information: <a href="https://policies.google.com/technologies/ads" className="text-accent underline" rel="noopener noreferrer">https://policies.google.com/technologies/ads</a></li>
              </ul>
              <P>The exact cookies and their behaviour may change depending on Google’s implementation and the visitor’s interaction with the embedded content.</P>
              <P><strong>5.2 External Images and Media</strong></P>
              <P>Our website may display images and media hosted by external content delivery services.</P>
              <P>When a browser requests externally hosted content, the relevant provider may receive technical information such as the visitor’s IP address, browser information, or request metadata.</P>
              <P>The handling of this information is subject to the provider’s own privacy practices.</P>
            </>
          ),
        },
        {
          id: "analytics-monitoring",
          title: "Website Analytics and Performance Monitoring",
          body: (
            <>
              <P>We measure how our website is used with a simple first-party statistics system that we built and host ourselves. No third-party analytics company receives this data.</P>
              <P><strong>What is recorded for each page view:</strong> the page address and title, the referring website, campaign tags in the link (UTM), the approximate country, region and city (worked out by our hosting provider, Vercel, from the connection), the device type, browser and operating system, screen width, and how long the page was open. Clicks on key buttons, such as booking a call, are counted as events.</P>
              <P><strong>How we count visitors without cookies:</strong> to tell unique visitors apart, our server creates a one-way scrambled code (a “hash”) from the connection address, the browser description and a secret value that changes every day. The code cannot be turned back into an IP address, and because the secret changes daily, the same visitor cannot be followed from one day to the next. <strong>We do not store visitors’ IP addresses.</strong></P>
              <P><strong>Nothing is saved on your device.</strong> A temporary session number is kept only in the page’s memory and disappears when you reload or close the tab.</P>
              <P><strong>Your choice is respected:</strong> if your browser sends a “Do Not Track” signal, no statistics are recorded. Known bots and crawlers are ignored.</P>
              <P>We also use Vercel Web Analytics from our hosting provider. It works the same way: no cookies, no IP addresses stored, only aggregated page counts.</P>
              <P>Because this system does not store or read information on your device and cannot identify you, it does not require a cookie banner. We use the statistics only to understand which pages are useful and to improve the website. They are never sold or used for advertising.</P>
            </>
          ),
        },
        {
          id: "admin-cookies",
          title: "Admin Area Security Cookies",
          body: (
            <>
              <P>Our website has a private admin dashboard used only by the site owner to read form submissions and visitor statistics. It is protected by a password and an authenticator-app code.</P>
              <P>When the owner signs in, two security cookies are set: one that holds a random sign-in token and one that briefly connects the two sign-in steps. They are HttpOnly (scripts cannot read them), Secure (sent only over HTTPS) and SameSite=Strict (never sent by other websites). They are never set for public visitors.</P>
            </>
          ),
        },
        {
          id: "lead-generation",
          title: "Lead Generation and Contact Forms",
          body: (
            <>
              <P>RDX provides business-to-business services and uses website forms to receive inquiries from potential clients, business partners, and other interested visitors.</P>
              <P>Our contact form may collect the following information:</P>
              <ul className="list-disc pl-6 flex flex-col gap-1.5">
                <li>Full name.</li>
                <li>Work email address.</li>
                <li>Company name, where provided.</li>
                <li>Professional role, where provided.</li>
                <li>Selected service or pricing option.</li>
                <li>Message or business inquiry.</li>
                <li>Confirmation of the applicable form consent.</li>
              </ul>
              <P>Our forms may also process certain technical information, including IP address, browser User-Agent, and referral information, for submission validation, rate limiting, and abuse prevention.</P>
              <P><strong>How Lead Information Is Processed</strong></P>
              <P>Based on our current website implementation, contact-form submissions are processed through the following systems:</P>
              <ol className="list-decimal pl-6 flex flex-col gap-1.5">
                <li>Our website’s lead submission API.</li>
                <li>Web3Forms for delivering lead submissions by email.</li>
              </ol>
              <P>These services may process information submitted through our forms to support business communication and lead management.</P>
              <P>Information submitted through a form is not automatically considered cookie data.</P>
              <P>The collection, use, sharing, security, and retention of submitted information are explained in greater detail in our <a href="/privacy-policy" className="text-accent underline">Privacy Policy</a>.</P>
              <P><strong>Form Consent</strong></P>
              <P>Where a form requires confirmation of our applicable terms and privacy information, visitors must complete the relevant consent step before submitting their inquiry.</P>
              <P>This form consent is separate from consent for optional cookies or analytics technologies.</P>
            </>
          ),
        },
        {
          id: "categories",
          title: "Categories of Cookies and Similar Technologies",
          body: (
            <>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-border-light dark:border-border-dark">
                      <th className="py-2 pr-4 font-semibold text-foreground">Name</th>
                      <th className="py-2 pr-4 font-semibold text-foreground">Type and who receives it</th>
                      <th className="py-2 pr-4 font-semibold text-foreground">Purpose</th>
                      <th className="py-2 font-semibold text-foreground">Duration</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border-light dark:divide-border-dark">
                    <tr>
                      <td className="py-2 pr-4"><code className="rounded bg-surface-light px-1.5 py-0.5 font-mono text-xs dark:bg-surface-dark">__Host-rdx_admin</code></td>
                      <td className="py-2 pr-4 text-foreground/70">Strictly necessary cookie, admin only</td>
                      <td className="py-2 pr-4 text-foreground/70">Keeps the site owner signed in to the private dashboard</td>
                      <td className="py-2 text-foreground/70">12 hours or until sign-out</td>
                    </tr>
                    <tr>
                      <td className="py-2 pr-4"><code className="rounded bg-surface-light px-1.5 py-0.5 font-mono text-xs dark:bg-surface-dark">__Host-rdx_pending</code></td>
                      <td className="py-2 pr-4 text-foreground/70">Strictly necessary cookie, admin only</td>
                      <td className="py-2 pr-4 text-foreground/70">Links the password step to the authenticator-code step during sign-in</td>
                      <td className="py-2 text-foreground/70">A few minutes</td>
                    </tr>
                    <tr>
                      <td className="py-2 pr-4"><code className="rounded bg-surface-light px-1.5 py-0.5 font-mono text-xs dark:bg-surface-dark">rdx_failed_lead</code></td>
                      <td className="py-2 pr-4 text-foreground/70">Local storage, only after a failed form submission</td>
                      <td className="py-2 pr-4 text-foreground/70">Keeps your message so it can be sent again and is not lost</td>
                      <td className="py-2 text-foreground/70">Until it is sent or you clear your browser storage</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <P>Public visitors normally receive none of these. There are no analytics, functional preference or marketing cookies on this website.</P>
            </>
          ),
        },
        {
          id: "consent",
          title: "Cookie Consent and User Choices",
          body: (
            <>
              <P>Because public visitors receive no non-essential cookies, we do not show a cookie banner. The admin cookies above are strictly necessary for a service the site owner requests (signing in), so they are allowed without consent under the UK PECR, the EU ePrivacy rules and similar laws.</P>
              <P>If we ever add analytics, advertising or other non-essential cookies, we will ask for your consent first and update this policy before switching them on. Continued browsing will never be treated as consent.</P>
            </>
          ),
        },
        {
          id: "managing-cookies",
          title: "Managing Cookies and Browser Storage",
          body: (
            <>
              <P>Visitors can manage cookies and certain storage technologies through their browser settings.</P>
              <P>Most modern browsers allow users to:</P>
              <ul className="list-disc pl-6 flex flex-col gap-1.5">
                <li>View stored cookies.</li>
                <li>Delete existing cookies.</li>
                <li>Block cookies from selected websites.</li>
                <li>Restrict third-party cookies.</li>
                <li>Clear local storage and other website data.</li>
                <li>Configure browser privacy settings.</li>
              </ul>
              <P>Please note that disabling or clearing certain website storage may affect specific website features, including the recovery of an unsuccessful form submission.</P>
              <P>Instructions for managing browser storage are available through the relevant browser provider.</P>
            </>
          ),
        },
        {
          id: "service-providers",
          title: "Third-Party Service Providers",
          body: (
            <>
              <P>Our website relies on certain third-party services to support its operations.</P>
              <P>Depending on the feature being used, these may include:</P>
              <ul className="list-disc pl-6 flex flex-col gap-1.5">
                <li>Vercel — website hosting and deployment infrastructure.</li>
                <li>Web3Forms — lead submission email delivery.</li>
                <li>YouTube — embedded video content.</li>
                <li>External image and media delivery providers.</li>
              </ul>
              <P>These providers may process technical or business-related information when their services are used.</P>
              <P>Their use of cookies, logs, or other technologies is subject to their respective policies and service configurations.</P>
              <P>We do not claim that every listed provider places cookies on visitors’ devices.</P>
            </>
          ),
        },
        {
          id: "data-retention",
          title: "Data Retention",
          body: (
            <>
              <P>Admin cookies expire after 12 hours or at sign-out. The failed-form copy in local storage stays until it is sent or you clear your browser storage.</P>
              <P>Our cookieless visitor statistics are kept for up to 13 months so we can compare seasons, and are then deleted.</P>
              <P>Third-party providers may keep their own technical logs under their own policies. For how long we keep form submissions and other personal information, see our <a href="/privacy-policy" className="text-accent underline">Privacy Policy</a>.</P>
            </>
          ),
        },
        {
          id: "international",
          title: "International Data Processing",
          body: (
            <>
              <P>Certain third-party providers used by our website may process technical or business-related information through infrastructure located in different countries.</P>
              <P>Where personal information is transferred internationally, RDX aims to apply appropriate safeguards where required by applicable data protection laws.</P>
              <P>Additional information about our data processing practices is available in our <a href="/privacy-policy" className="text-accent underline">Privacy Policy</a>.</P>
            </>
          ),
        },
        {
          id: "external-links",
          title: "External Websites and Links",
          body: (
            <>
              <P>Our website may contain links to external websites, social media platforms, or third-party services.</P>
              <P>When visitors access those external platforms, their cookie and privacy practices may differ from ours.</P>
              <P>RDX does not control the privacy practices, cookies, or tracking technologies of external websites.</P>
              <P>We encourage visitors to review the applicable privacy and cookie policies of third-party platforms before using their services.</P>
            </>
          ),
        },
        {
          id: "children",
          title: "Children’s Privacy",
          body: (
            <>
              <P>RDX provides business-to-business services and does not intentionally design its website or lead-generation activities to collect information from children.</P>
              <P>We do not knowingly use cookies or similar technologies to target children.</P>
              <P>If we become aware that information has been collected from a child in circumstances where it should not have been, we will take appropriate steps in accordance with applicable law.</P>
            </>
          ),
        },
        {
          id: "changes",
          title: "Changes to This Cookie Policy",
          body: (
            <>
              <P>We may revise this Cookie Policy from time to time to reflect:</P>
              <ul className="list-disc pl-6 flex flex-col gap-1.5">
                <li>Changes to website functionality.</li>
                <li>New cookies or browser-storage technologies.</li>
                <li>Introduction of analytics or marketing platforms.</li>
                <li>Changes to third-party service providers.</li>
                <li>Updates to our data processing practices.</li>
                <li>Changes in applicable privacy or data protection requirements.</li>
              </ul>
              <P>Any revised version will be published on this page with an updated “Last Updated” date.</P>
              <P>Visitors are encouraged to review this page periodically.</P>
            </>
          ),
        },
        {
          id: "contact",
          title: "Contact Information",
          body: (
            <>
              <P>For questions, concerns, or requests regarding this Cookie Policy or our use of cookies and similar technologies, please contact:</P>
              <P>
                <strong>{e.entityName}</strong>
                <br />
                Email: <a href={`mailto:${e.contactEmail}`} className="text-accent underline">{e.contactEmail}</a>
                <br />
                Website: <a href={e.websiteUrl} className="text-accent underline" rel="noopener noreferrer">{e.websiteUrl}</a>
              </P>
            </>
          ),
        },
      ]}
    />
  );
}
