import Link from "next/link";
import { DownloadButton } from "@/components/DownloadButton";
import { Faq } from "@/components/Faq";
import { RelatedLinks } from "@/components/RelatedLinks";
import { Screenshots, type Screenshot } from "@/components/Screenshots";
import { JsonLd } from "@/components/seo/JsonLd";
import { Specs } from "@/components/Specs";
import { Toc, type TocItem } from "@/components/Toc";
import { homeFaqs } from "@/lib/faqs";
import { softwareApplicationSchema, videoGameSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { homeTitle, isTodo, publisher, site } from "@/lib/site.config";

export const metadata = buildMetadata({
  title: homeTitle,
  absoluteTitle: true,
  description: site.description,
  path: "/",
});

/** Add real in-game screenshots to /public/images/screenshots and list them here. */
const screenshots: Screenshot[] = [];

const toc: TocItem[] = [
  { id: "what-is", text: `What is ${site.name}?`, level: 2 },
  { id: "features", text: `Core Features That Define ${site.appName}`, level: 2 },
  { id: "games", text: "Games and features", level: 2 },
  { id: "install", text: "How to download and install", level: 2 },
  { id: "getting-started", text: "Getting started", level: 2 },
  { id: "controls", text: "Controls", level: 2 },
  { id: "tips", text: "Tips for new players", level: 2 },
  { id: "requirements", text: "System requirements", level: 2 },
  { id: "safety", text: `Is ${site.name} safe?`, level: 2 },
  { id: "faq", text: "FAQ", level: 2 },
];

const versionNote = [
  isTodo(site.currentVersion) ? null : `v${site.currentVersion}`,
  isTodo(site.fileSize) ? null : site.fileSize,
  "Android",
]
  .filter(Boolean)
  .join(" · ");

export default function Home() {
  return (
    <>
      <JsonLd data={[videoGameSchema(), softwareApplicationSchema()]} />

      {/* Hero: text-only, so LCP is the heading (no image to wait for). */}
      <section className="border-b border-border bg-linear-to-b from-surface to-background">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-[1fr_360px] md:py-16">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-accent">
              Independent guide · {site.minAge}+ · Free APK
            </p>
            <h1 className="mt-3 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
              {homeTitle}
            </h1>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted">
              Get the latest {site.name} APK, follow a clear install guide, and learn how the slots, crash, card and
              Dragon Tiger games work before you play.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <DownloadButton note={versionNote}>Download {site.name} APK</DownloadButton>
              <Link href="/guides" className="rounded-lg px-4 py-3 font-semibold text-foreground underline-offset-4 hover:underline">
                Read the guides →
              </Link>
            </div>
          </div>
          <Specs />
        </div>
      </section>

      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 lg:grid-cols-[1fr_260px]">
        <article className="prose-content min-w-0 max-w-3xl">
          <h2 id="what-is">What is {site.name}?</h2>
          <p>
            {site.appName} is a lightweight mobile gaming application built for users who want to enjoy casual games
            and reward-based activities directly on their smartphones. Engineered with a compact {site.fileSize}{" "}
            footprint, the app runs smoothly across both older and newer Android devices (Android {site.minAndroid} and
            above) without consuming excessive storage or mobile data.
          </p>
          <p>
            Tailored specifically for Pakistani Android users, this platform simplifies digital entertainment by
            supporting familiar local payment wallets. Whether you want to explore quick-session games or understand how
            the in-app wallet operates, knowing the platform&apos;s structure helps you navigate it safely before
            installing the {site.appName}.
          </p>
          <p>
            In this complete {site.appName} review and download guide, you will find verified technical details for
            version V{site.currentVersion}, step-by-step installation and registration instructions, and clear
            walkthroughs for managing deposits and withdrawals via JazzCash and Easypaisa. We also cover essential
            security practices and the financial risks involved so you can make a well-informed decision.
          </p>
          <p>
            This website, {publisher.name}, is an <strong>independent guide</strong>. We are not {site.developer} and we
            do not run the games. Our job is to explain how the app works, how to install it safely, and what changed in
            each version, so you can decide for yourself whether it is right for you.
          </p>

          <h2 id="features">Core Features That Define {site.appName}</h2>

          <h3>Lightweight Footprint and Broad Compatibility</h3>
          <p>
            Weighing in at just {site.fileSize}, the app leaves plenty of storage space for other daily tools. It
            supports Android {site.minAndroid} and newer, making it accessible on budget smartphones commonly used
            across Pakistan.
          </p>

          <h3>Local Payment Integration</h3>
          <p>
            One of the primary reasons the app attracts local attention is its support for Pakistani mobile wallets.
            Users can manage their balances using JazzCash and Easypaisa, avoiding the need for international credit
            cards or complex bank transfers.
          </p>

          <h3>Straightforward Account Registration</h3>
          <p>
            The onboarding process is designed to get players into the main lobby without unnecessary paperwork. New
            users can register quickly using basic mobile details.
          </p>

          <h3>Multiple Game Categories</h3>
          <p>
            Inside the lobby, players find a selection of casual, card, and quick-result games. Rather than focusing on
            a single title, the platform offers variety so users can switch between different play styles.
          </p>

          <h3>Clean and Responsive Navigation</h3>
          <p>
            The interface uses large icons and clear menus for deposits, withdrawals, game lobbies, and account
            settings. Even first-time APK users can locate essential functions without confusion.
          </p>

          <h2 id="games">Games and features</h2>
          <p>
            The lobby groups games into categories. The descriptions below explain how each type of game works in
            general. The exact titles available can change between versions.
          </p>

          <h3>Slots</h3>
          <p>
            Slot games are the largest category. You choose a bet size, spin the reels, and win when matching symbols
            land on a payline. Many slots add free-spin rounds, multipliers or bonus mini-games. Every slot has its own
            return-to-player (RTP) rate and volatility, which affect how often and how much it pays.
          </p>

          <h3>Fortune Gems</h3>
          <p>
            Fortune Gems is a gem-themed slot with a compact reel layout and a separate multiplier reel that can boost a
            winning spin. It is popular because each spin is quick and the rules are simple.
          </p>

          <h3>Crash games</h3>
          <p>
            In a crash game, a multiplier starts at 1.00x and climbs until it suddenly “crashes”. You place a bet before
            the round and must cash out before the crash to win your stake times the current multiplier. If you wait
            too long, you lose the bet. Crash games are fast and very swingy, so set a limit before you start.
          </p>

          <h3>Dragon Tiger</h3>
          <p>
            Dragon Tiger is one of the simplest card games there is. One card is dealt to the Dragon side and one to the
            Tiger side; you bet on which card will be higher, or on a tie. Rounds last only a few seconds, which makes it
            easy to learn but also easy to overplay.
          </p>

          <h3>Card and table games</h3>
          <p>
            Alongside Dragon Tiger, the card section can include other quick table games. Each table shows its own
            rules and minimum bet before you join.
          </p>

          <h3>Arcade games</h3>
          <p>
            Arcade titles such as fishing-style shooters and mini-games are skill-flavoured and more visual than slots.
            They are a good way to explore the app at low stakes.
          </p>

          <h2 id="install">How to download and install</h2>
          <p>
            {site.name} is installed from an APK file rather than the Google Play Store. The short version is below;
            the <Link href="/download">download page</Link> has the full walkthrough and the version history.
          </p>
          <ol>
            <li>
              Open the <Link href="/download">{site.name} download page</Link> on your Android phone and tap the download
              button.
            </li>
            <li>
              When Android asks, allow your browser to <strong>install unknown apps</strong> (Settings → Apps → your
              browser → Install unknown apps).
            </li>
            <li>Open the downloaded APK file from your notifications or Downloads folder and tap Install.</li>
            <li>Launch {site.name}, then turn the “install unknown apps” permission back off for extra safety.</li>
          </ol>

          <h2 id="getting-started">Getting started</h2>
          <p>
            After the first launch, you will be asked to create an account. Registration usually takes a phone number
            and a one-time verification code. Never share that code with anyone, including people claiming to be support staff.
          </p>
          <p>
            To play real-money games you need to add funds to your in-app wallet. Payments are handled through local mobile wallets such as JazzCash and Easypaisa. Minimum
            deposit and withdrawal limits, and processing times are set by the operator and can change.
          </p>
          <p>
            New accounts may be offered a welcome bonus. Bonuses always come with wagering requirements, so read the
            terms before you accept one.
          </p>

          <h2 id="controls">Controls</h2>
          <p>
            Everything is touch-based. Tap a game tile to open it, use the plus and minus buttons to set your bet, and
            tap the main button to spin, deal or place a bet. In crash games, the cash-out button replaces the bet button
            while a round is running, so keep your thumb near it. Most games run in portrait mode; a few slots and
            arcade titles switch to landscape automatically.
          </p>

          <h2 id="tips">Tips for new players</h2>
          <ul>
            <li>
              <strong>Set a budget first.</strong> Decide what you can afford to lose before you open the app, and stop
              when it is gone. Never chase losses.
            </li>
            <li>
              <strong>Start with the smallest bets.</strong> Learn how a game behaves at minimum stakes before raising
              them.
            </li>
            <li>
              <strong>Understand volatility.</strong> High-volatility slots and crash games can go long stretches without
              a win. That is normal, not a sign that a win is “due”.
            </li>
            <li>
              <strong>Read bonus terms.</strong> A large bonus with high wagering requirements can be harder to withdraw
              than a small one.
            </li>
            <li>
              <strong>Only install from a trusted source.</strong> Modified APKs that promise “unlimited coins” or
              guaranteed wins are scams and can steal your account.
            </li>
            <li>
              <strong>Take breaks.</strong> Fast games make time disappear. Set a timer and step away regularly.
            </li>
          </ul>

          <h2 id="requirements">System requirements</h2>
          <ul>
            <li>
              <strong>Operating system:</strong> Android {site.minAndroid} or newer
            </li>
            <li>
              <strong>Storage:</strong> {site.fileSize} for the APK, plus
              extra space for game data downloaded after install
            </li>
            <li>
              <strong>Internet:</strong> a stable mobile data or Wi-Fi connection is required; games are played online
            </li>
            <li>
              <strong>Not supported:</strong> iPhone and iPad (iOS cannot install APK files)
            </li>
          </ul>

          <h2 id="safety">Is {site.name} safe?</h2>
          <p>
            Installing any APK carries more risk than installing from the Play Store, because Google is not reviewing the
            file. You can lower that risk a lot by following a few rules:
          </p>
          <ul>
            <li>Download only from a source you trust, and avoid re-uploads on file-sharing sites.</li>
            <li>
              Compare the file’s checksum with the one listed on our <Link href="/download">download page</Link> when it
              is available.
            </li>
            <li>Keep Google Play Protect switched on so the APK is scanned during install.</li>
            <li>Check which permissions the app requests, and deny any that do not make sense for a game.</li>
            <li>Use a unique password and never share verification codes.</li>
          </ul>
          <p>
            Remember that safety is not only technical. Real-money games carry financial risk, and online gaming is
            restricted or illegal in some countries. It is your responsibility to check the law where you live. If
            gaming stops being fun, stop playing and talk to someone you trust.
          </p>
        </article>

        <aside className="hidden lg:block">
          <div className="sticky top-24">
            <Toc items={toc} />
          </div>
        </aside>
      </div>

      <div className="mx-auto max-w-3xl space-y-12 px-4 lg:max-w-6xl">
        <Screenshots images={screenshots} title={`${site.name} screenshots`} />
        <div className="lg:max-w-3xl">
          <Faq items={homeFaqs} title={`${site.name} FAQ`} headingId="faq" />
          <p className="mt-4 text-sm text-muted">
            More answers on the <Link href="/faq" className="text-accent underline">full FAQ page</Link>.
          </p>
          <RelatedLinks path="/" heading="Explore the site" />
        </div>
      </div>
    </>
  );
}
