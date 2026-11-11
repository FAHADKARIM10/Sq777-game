import { LegalPage } from "@/components/LegalPage";
import { buildMetadata } from "@/lib/seo";
import { publisher, site } from "@/lib/site.config";

const PATH = "/dmca";

export const metadata = buildMetadata({
  title: "DMCA & Copyright Policy",
  description: `How to send ${publisher.name} a copyright or trademark takedown notice, what it must include, how counter-notices work, and our repeat-infringer policy.`,
  path: PATH,
});

export default function DmcaPage() {
  return (
    <LegalPage
      path={PATH}
      label="DMCA"
      title="DMCA & Copyright Policy"
      lead="We respect intellectual property rights and respond promptly to valid notices."
    >
      <h2>Our position</h2>
      <p>
        {publisher.name} is an independent guide. We are not affiliated with {site.developer}. If you own the rights to
        content or files that appear on this site, including the {site.name} app, and you do not want them here, we
        will remove them after receiving a valid notice.
      </p>

      <h2>How to send a takedown notice</h2>
      <p>
        Email <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a> with the subject line “DMCA notice”. To
        be valid, your notice must include:
      </p>
      <ol>
        <li>Your name, address, phone number and email address.</li>
        <li>A description of the copyrighted work or trademark you believe is being infringed.</li>
        <li>The exact URL(s) on this site where the material appears.</li>
        <li>
          A statement that you have a good-faith belief that the use is not authorised by the owner, its agent or the
          law.
        </li>
        <li>
          A statement that the information in your notice is accurate and, under penalty of perjury, that you are the
          owner or are authorised to act on the owner’s behalf.
        </li>
        <li>Your physical or electronic signature.</li>
      </ol>

      <h2>What happens next</h2>
      <p>
        We review notices promptly, normally within a few working days. If the notice is complete and valid, we remove or
        disable access to the material and let you know. Incomplete notices may delay the process; we will tell you what
        is missing.
      </p>

      <h2>Counter-notices</h2>
      <p>
        If material you provided was removed and you believe this was a mistake or misidentification, you may send a
        counter-notice to the same address. It must include your contact details, identification of the removed
        material and where it appeared, a statement under penalty of perjury that you believe it was removed by mistake,
        your consent to the jurisdiction of the appropriate court, and your signature. We may forward the counter-notice
        to the original complainant.
      </p>

      <h2>Misuse</h2>
      <p>
        Sending a knowingly false notice or counter-notice may make you liable for damages. Please make sure you have
        the rights you claim before you contact us.
      </p>

      <h2>Repeat infringement</h2>
      <p>
        We will permanently remove content from any source that is the subject of repeated valid infringement notices.
      </p>
    </LegalPage>
  );
}
