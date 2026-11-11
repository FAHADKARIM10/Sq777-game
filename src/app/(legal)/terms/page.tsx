import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { buildMetadata } from "@/lib/seo";
import { publisher, site } from "@/lib/site.config";

const PATH = "/terms";

export const metadata = buildMetadata({
  title: "Terms of Use",
  description: `The rules for using ${publisher.name}: age requirement, independent status, downloads at your own risk, intellectual property, liability and governing law.`,
  path: PATH,
});

export default function TermsPage() {
  return (
    <LegalPage
      path={PATH}
      label="Terms of Use"
      title="Terms of Use"
      lead={`By using ${publisher.name} you agree to these terms. If you do not agree, please do not use the site.`}
    >
      <h2>1. About this website</h2>
      <p>
        {publisher.name} (the “site”) is operated by {site.legal.operatorName}. It is an independent information and
        download guide for the {site.name} Android app. The site is <strong>not</strong> owned by, endorsed by or
        affiliated with {site.developer}, and we do not operate any games, accounts, wallets or payments.
      </p>

      <h2>2. Age and legality</h2>
      <p>
        You must be at least {site.minAge} years old to use this site. {site.name} includes real-money games. Online
        gaming is restricted or prohibited in some countries and regions. You are solely responsible for making sure
        that downloading and using the app is legal where you live. Nothing on this site is an invitation to gamble where
        it is not allowed.
      </p>

      <h2>3. Information only, no guarantees</h2>
      <p>
        Content on this site is general information. We try to keep it accurate and up to date, but apps change often
        and we do not guarantee that every detail (such as features, bonuses, limits or file details) is complete,
        current or correct. Nothing on this site is financial or legal advice. Gaming involves the risk of losing money.
      </p>

      <h2>4. Downloads</h2>
      <p>
        APK files are installed outside the Google Play Store, and you install them at your own risk. Before installing,
        check the file details we list and keep Google Play Protect enabled. We are not responsible for any damage to
        your device, loss of data, or loss of funds resulting from installing or using the app. The app is provided by its
        developer under the developer’s own terms.
      </p>

      <h2>5. Acceptable use</h2>
      <p>You agree not to:</p>
      <ul>
        <li>use the site for anything unlawful;</li>
        <li>attempt to disrupt, overload or gain unauthorised access to the site or its hosting;</li>
        <li>scrape or copy the site’s content in bulk for republication;</li>
        <li>misrepresent yourself as us, or as the developer, when referring to this site.</li>
      </ul>

      <h2>6. Intellectual property</h2>
      <p>
        The text and design of this site belong to us unless stated otherwise. {site.name}, its logo, game names and
        related trademarks belong to their respective owners and are used here only to identify the app being
        discussed. If you believe something on this site infringes your rights, see our <Link href="/dmca">DMCA
        policy</Link>.
      </p>

      <h2>7. Third-party links</h2>
      <p>
        The site links to third-party websites and file hosts. We do not control them and are not responsible for their
        content, availability or policies.
      </p>

      <h2>8. Limitation of liability</h2>
      <p>
        To the fullest extent permitted by law, the site is provided “as is” without warranties of any kind, and we are
        not liable for any indirect, incidental or consequential loss arising from your use of the site or the app.
        Nothing in these terms limits liability that cannot be limited by law.
      </p>

      <h2>9. Changes</h2>
      <p>
        We may update these terms from time to time. The date at the top of this page shows when they last changed.
        Continuing to use the site after a change means you accept the new terms.
      </p>

      <h2>10. Governing law</h2>
      <p>
        These terms are governed by the laws of {site.legal.country}. Questions about these terms can be sent to{" "}
        <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>.
      </p>
    </LegalPage>
  );
}
