import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { buildMetadata } from "@/lib/seo";
import { publisher, site } from "@/lib/site.config";

const PATH = "/about";

export const metadata = buildMetadata({
  title: `About ${publisher.name}`,
  description: `${publisher.name} is an independent ${site.name} guide. Learn who runs the site, how we check APK files and updates, and how we keep our information accurate.`,
  path: PATH,
});

export default function AboutPage() {
  return (
    <LegalPage path={PATH} label="About" title={`About ${publisher.name}`} lead={`Who we are, what we do, and how we work.`}>
      <h2>Who we are</h2>
      <p>
        {publisher.name} is an independent website run by {site.legal.operatorName}. We write guides, track version
        updates and answer common questions about {site.name}, an Android gaming app developed by {site.developer}.
      </p>
      <p>
        <strong>We are not {site.developer}.</strong> We do not own, operate or have any business relationship with the
        developer, and we do not run any games, hold player balances or process payments. If you have a problem with
        your game account, deposits or withdrawals, you need to contact the app’s own support inside {site.name}.
      </p>

      <h2>What we do</h2>
      <ul>
        <li>Explain how to download, install and update the {site.name} APK safely.</li>
        <li>Keep a dated version history so you can see what changed in each release.</li>
        <li>Publish clear guides on how the different game types work.</li>
        <li>Answer common questions, including install errors and account security.</li>
      </ul>

      <h2>How we handle files and updates</h2>
      <p>
        Each version listed on our <Link href="/download">download page</Link> shows its release date, file size and
        minimum Android version. Where we can, we also publish the file’s SHA-256 checksum so you can confirm the file
        has not been altered. We never offer “modded”, cracked or hacked versions of the app.
      </p>

      <h2>Accuracy and corrections</h2>
      <p>
        Apps change often, and features or terms inside {site.name} can change without notice. We date our pages and
        update them when we learn something has changed. If you spot a mistake, please tell us through our{" "}
        <Link href="/contact">contact page</Link> and we will fix it.
      </p>

      <h2>Responsible gaming</h2>
      <p>
        {site.name} includes real-money games and is only for adults aged {site.minAge} and over. Gaming should be
        entertainment, never a way to make money or solve financial problems. Set a budget and a time limit before you
        play, never chase losses, and take breaks. Online gaming is restricted or illegal in some countries; it is your
        responsibility to check the law where you live.
      </p>

      <h2>Advertising and money</h2>
      <p>
        This site currently shows no adverts and uses no tracking. If that ever changes, we will update this page and our{" "}
        <Link href="/privacy-policy">privacy policy</Link> first.
      </p>
    </LegalPage>
  );
}
