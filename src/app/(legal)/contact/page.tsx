import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { buildMetadata } from "@/lib/seo";
import { publisher, site } from "@/lib/site.config";

const PATH = "/contact";

export const metadata = buildMetadata({
  title: `Contact ${publisher.name}`,
  description: `How to contact the ${publisher.name} team about corrections, copyright notices or website questions, and where to get help with your ${site.name} game account.`,
  path: PATH,
});

export default function ContactPage() {
  return (
    <LegalPage path={PATH} label="Contact" title={`Contact ${publisher.name}`} lead="Questions, corrections and notices.">
      <h2>Email us</h2>
      <p>
        The best way to reach us is by email:{" "}
        <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>. We usually reply within a few working days.
      </p>
      <p>Please include:</p>
      <ul>
        <li>the page address (URL) your message is about, if any;</li>
        <li>a clear description of the issue or question;</li>
        <li>for corrections, a source we can check.</li>
      </ul>

      <h2>What we can help with</h2>
      <ul>
        <li>Mistakes or outdated information on this website</li>
        <li>Broken download links or pages</li>
        <li>
          Copyright and trademark notices (see our <Link href="/dmca">DMCA policy</Link> for what to include)
        </li>
        <li>
          Privacy requests about this website (see our <Link href="/privacy-policy">privacy policy</Link>)
        </li>
      </ul>

      <h2>What we cannot help with</h2>
      <p>
        {publisher.name} is an independent guide and is not affiliated with {site.developer}. We cannot access game
        accounts, reset passwords, unlock accounts, or deal with deposits, withdrawals or bonuses. For those, use the
        customer support option inside the {site.name} app.
      </p>
      <p>
        <strong>We will never ask for your password or a verification code.</strong> Anyone who does is trying to steal
        your account.
      </p>
    </LegalPage>
  );
}
