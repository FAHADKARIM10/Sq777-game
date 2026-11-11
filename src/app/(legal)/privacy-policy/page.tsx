import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { buildMetadata } from "@/lib/seo";
import { publisher, site } from "@/lib/site.config";

const PATH = "/privacy-policy";

export const metadata = buildMetadata({
  title: "Privacy Policy",
  description: `How ${publisher.name} handles your data: no cookies, no analytics, no ads. What our hosting provider logs, what happens when you email us, and your rights.`,
  path: PATH,
});

export default function PrivacyPage() {
  return (
    <LegalPage
      path={PATH}
      label="Privacy Policy"
      title="Privacy Policy"
      lead={`This policy explains what information ${publisher.name} collects and how it is used.`}
    >
      <h2>Summary</h2>
      <ul>
        <li>We do not use cookies, analytics, advertising or tracking pixels.</li>
        <li>We do not ask you to create an account and we do not sell personal data.</li>
        <li>Our hosting provider keeps short-lived technical logs to run and secure the site.</li>
        <li>If you email us, we use your message only to reply.</li>
      </ul>

      <h2>Who is responsible</h2>
      <p>
        This website is operated by {site.legal.operatorName} (“we”, “us”). You can contact us about privacy at{" "}
        <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>.
      </p>

      <h2>Information collected automatically</h2>
      <p>
        When you visit any website, your browser sends technical information such as your IP address, browser type,
        the page requested and the time of the request. Our hosting provider records this in server logs to deliver the
        site, prevent abuse and diagnose errors. These logs are kept for a limited period set by the provider and are
        not used to build profiles of visitors.
      </p>

      <h2>Cookies and similar technologies</h2>
      <p>
        This site does not set cookies and does not use local storage to track you. We do not use Google Analytics,
        advertising networks, social media pixels or any other third-party tracking. Because of this, we do not show a
        cookie banner.
      </p>

      <h2>Information you give us</h2>
      <p>
        If you email us, we receive your email address and whatever you include in your message. We use it only to
        respond and keep it only as long as needed to deal with your request, or longer if the law requires it (for
        example, records of copyright notices).
      </p>

      <h2>Downloads and external links</h2>
      <p>
        Download buttons may take you to a file hosted by a third party, and some pages link to other websites. Those
        services have their own privacy policies, which we do not control. The {site.name} app itself is operated by{" "}
        {site.developer}, not by us. Any data you give inside the app (such as your phone number or payment details) is
        handled under the developer’s own privacy policy.
      </p>

      <h2>Children</h2>
      <p>
        This website is intended for adults aged {site.minAge} and over. We do not knowingly collect information from
        anyone under {site.minAge}. If you believe a minor has sent us personal information, contact us and we will
        delete it.
      </p>

      <h2>Your rights</h2>
      <p>
        Depending on where you live, you may have the right to ask what personal information we hold about you, to
        correct it, or to have it deleted. Email us and we will respond within a reasonable time. You also have the
        right to complain to your local data-protection authority.
      </p>

      <h2>Security</h2>
      <p>
        The site is served only over HTTPS. Because we collect very little information, there is very little that could
        be exposed. No method of transmission over the internet is completely secure, however.
      </p>

      <h2>Changes to this policy</h2>
      <p>
        If we add any feature that changes how data is handled (for example, analytics or adverts), we will update this
        policy first and change the date at the top of the page. See also our <Link href="/terms">Terms of Use</Link>.
      </p>
    </LegalPage>
  );
}
