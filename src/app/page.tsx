import Link from "next/link";
import type { ReactNode } from "react";
import { ScreenshotPair, ScreenshotSpotlight, type AppShot } from "@/components/AppScreenshot";
import { CtaPanel } from "@/components/CtaPanel";
import { DownloadButton } from "@/components/DownloadButton";
import { Faq } from "@/components/Faq";
import { HeroShowcase } from "@/components/HeroShowcase";
import { RelatedLinks } from "@/components/RelatedLinks";
import { JsonLd } from "@/components/seo/JsonLd";
import { Specs } from "@/components/Specs";
import { Toc, type TocItem } from "@/components/Toc";
import { Backdrop } from "@/components/ui/Backdrop";
import { Callout } from "@/components/ui/Callout";
import { Icon, Suit, type IconName } from "@/components/ui/Icon";
import { homeFaqs } from "@/lib/faqs";
import { softwareApplicationSchema, videoGameSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { homeTitle, isTodo, publisher, site } from "@/lib/site.config";
import { formatDate, latestVersion } from "@/lib/versions";

const officialUrl = latestVersion?.downloadUrl ?? "/download";
const officialSiteLink = (
  <a href={officialUrl} rel="noopener noreferrer nofollow" className="link-gold">
    official {site.appName} website
  </a>
);

export const metadata = buildMetadata({
  title: homeTitle,
  absoluteTitle: true,
  description: site.description,
  path: "/",
});

/** Real screenshots, captured on the game's mobile site. Files: /public/images/screenshots. */
const shots = {
  login: {
    id: "login",
    src: "/images/screenshots/sq777-login.webp",
    alt: `${site.appName} login screen with Register and Login tabs, a +92 phone number field, password login and Google quick login`,
    kicker: "Login screen",
    icon: "key",
    title: "What you see when you sign in",
  },
  events: {
    id: "events",
    src: "/images/screenshots/sq777-events.webp",
    alt: `${site.appName} Promo page on the Event tab, showing lucky draw, daily share and weekly sharing banners above the bottom menu`,
    kicker: "Promo · Event tab",
    icon: "compass",
    title: "The menus, as they look on a phone",
  },
  deposit: {
    id: "deposit",
    src: "/images/screenshots/sq777-first-deposit-reward.webp",
    alt: `${site.appName} First Deposit Extra Reward pop-up listing bonus ranges for deposits of 300, 1,000, 3,000 and 10,000`,
    kicker: "First deposit pop-up",
    icon: "wallet",
    title: "Read the bonus ranges before you deposit",
  },
  missions: {
    id: "missions",
    src: "/images/screenshots/sq777-daily-missions.webp",
    alt: `${site.appName} Mission page with four reward chests, a daily reset timer and invite friends tasks`,
    kicker: "Mission tab",
    icon: "target",
    title: "Daily missions",
  },
  vip: {
    id: "vip",
    src: "/images/screenshots/sq777-vip-rewards.webp",
    alt: `${site.appName} VIP page showing VIP 0 progress and the VIP 1 reward list with weekly and monthly salary`,
    kicker: "VIP tab",
    icon: "trophy",
    title: "VIP rewards",
  },
} satisfies Record<string, AppShot>;

const shotNote = "Captured on the game's mobile website. The Android app may look slightly different, and offers can change.";

const toc: TocItem[] = [
  { id: "what-is", text: `What is ${site.name}?`, level: 2 },
  { id: "features", text: `Core Features That Define ${site.appName}`, level: 2 },
  { id: "install", text: `How to Download ${site.appName} APK`, level: 2 },
  { id: "changes", text: `What Changed in Version V${site.currentVersion}?`, level: 2 },
  { id: "account", text: "Account Creation and Login", level: 2 },
  { id: "install-walkthrough", text: "Android Installation Walkthrough", level: 2 },
  { id: "interface", text: "Navigating the App Interface", level: 2 },
  { id: "payments", text: "Deposits and Withdrawals in Pakistan", level: 2 },
  { id: "games", text: "Available Games and Rewards", level: 2 },
  { id: "advice", text: "Practical Advice", level: 2 },
  { id: "review", text: "Reviewer Observations", level: 2 },
  { id: "security", text: "Security, Privacy and Legal", level: 2 },
  { id: "pros-cons", text: "Strengths and Limitations", level: 2 },
  { id: "alternatives", text: "Other Apps Worth Considering", level: 2 },
  { id: "verdict", text: "Final Verdict", level: 2 },
  { id: "faq", text: "Frequently Asked Questions", level: 2 },
];

const versionNote = [
  isTodo(site.currentVersion) ? null : `v${site.currentVersion}`,
  isTodo(site.fileSize) ? null : site.fileSize,
  "Android",
]
  .filter(Boolean)
  .join(" · ");

/** Hero <h1>: same text as homeTitle, with the version token picked out in gold. */
const versionToken = `v${site.currentVersion}`;
const [titleBefore, titleAfter] = homeTitle.includes(versionToken)
  ? [homeTitle.slice(0, homeTitle.indexOf(versionToken)), homeTitle.slice(homeTitle.indexOf(versionToken) + versionToken.length)]
  : [homeTitle, null];

/** Key facts strip under the hero (unknown values are left out). */
const highlights = [
  { icon: "bolt", label: "APK size", value: isTodo(site.fileSize) ? null : site.fileSize },
  { icon: "phone", label: "Requires", value: isTodo(site.minAndroid) ? null : `Android ${site.minAndroid}+` },
  { icon: "wallet", label: "Payments", value: "JazzCash & Easypaisa" },
  { icon: "user", label: "Age rating", value: `${site.minAge}+ only` },
].filter((h): h is { icon: IconName; label: string; value: string } => h.value !== null);

const features: { icon: IconName; title: string; body: ReactNode }[] = [
  {
    icon: "bolt",
    title: "Lightweight Footprint and Broad Compatibility",
    body: (
      <>
        Weighing in at just {site.fileSize}, the app leaves plenty of storage space for other daily tools. It supports
        Android {site.minAndroid} and newer, making it accessible on budget smartphones commonly used across Pakistan.
      </>
    ),
  },
  {
    icon: "wallet",
    title: "Local Payment Integration",
    body: (
      <>
        One of the primary reasons the app attracts local attention is its support for Pakistani mobile wallets. Users
        can manage their balances using JazzCash and Easypaisa, avoiding the need for international credit cards or
        complex bank transfers.
      </>
    ),
  },
  {
    icon: "user-plus",
    title: "Straightforward Account Registration",
    body: (
      <>
        The onboarding process is designed to get players into the main lobby without unnecessary paperwork. New users
        can register quickly using basic mobile details.
      </>
    ),
  },
  {
    icon: "dice",
    title: "Multiple Game Categories",
    body: (
      <>
        Inside the lobby, players find a selection of casual, card, and quick-result games. Rather than focusing on a
        single title, the platform offers variety so users can switch between different play styles.
      </>
    ),
  },
  {
    icon: "compass",
    title: "Clean and Responsive Navigation",
    body: (
      <>
        The interface uses large icons and clear menus for deposits, withdrawals, game lobbies, and account settings.
        Even first-time APK users can locate essential functions without confusion.
      </>
    ),
  },
];

const interfaceItems: { icon: IconName; label: string; text: string }[] = [
  { icon: "home", label: "Home Lobby", text: "Displays the available game tiles and active promotional banners." },
  {
    icon: "wallet",
    label: "Wallet / Shop",
    text: "Shows your current playable balance and provides buttons for adding or withdrawing funds.",
  },
  {
    icon: "user",
    label: "Profile / Settings",
    text: "Lets you update your password, review your transaction history, and adjust sound or notification preferences.",
  },
  {
    icon: "gift",
    label: "Rewards / Events",
    text: "Lists daily check-in bonuses or active tasks if currently offered by the platform.",
  },
  {
    icon: "headset",
    label: "Customer Support",
    text: "Provides a direct link or chat option to contact support staff if a transaction is delayed.",
  },
];

const advice: { icon: IconName; label: string; text: string }[] = [
  {
    icon: "target",
    label: "Set a Strict Budget",
    text: "Decide on a maximum entertainment spend before opening the app, and never deposit extra money to chase losses.",
  },
  {
    icon: "check",
    label: "Verify Wallet Details Twice",
    text: "A single wrong digit in your JazzCash or Easypaisa number can send funds to the wrong recipient.",
  },
  {
    icon: "key",
    label: "Protect Your Credentials",
    text: "Never share your app password, mobile wallet PIN, or SMS verification codes with anyone claiming to be an admin or support agent.",
  },
  {
    icon: "receipt",
    label: "Keep Records",
    text: "Take screenshots of every deposit confirmation and withdrawal request until the transaction settles.",
  },
  {
    icon: "shield",
    label: "Stick to Clean Builds",
    text: "Only update the app through reliable sources rather than random links shared in social media groups.",
  },
];

const pros = [
  `Compact ${site.fileSize} size downloads fast and saves phone storage.`,
  `Compatible with older devices running Android ${site.minAndroid} and above.`,
  "Supports convenient local payment options via JazzCash and Easypaisa.",
  "Simple registration and easy-to-navigate mobile interface.",
];

const cons = [
  "Not available on the Google Play Store, requiring manual APK installation.",
  `No verified public changelog for the V${site.currentVersion} update.`,
  "Financial risk is involved, with no guarantee of profit or steady returns.",
  "Limited public transparency regarding the developer team.",
];

const alternatives: { icon: IconName; label: string; text: string }[] = [
  {
    icon: "trophy",
    label: "Skill-Based Casual Gaming Apps",
    text: "Platforms that focus purely on tournaments for games like Ludo or chess, where outcomes rely more on player strategy than pure chance.",
  },
  {
    icon: "file",
    label: "Survey and Micro-Task Apps",
    text: "Applications such as Google Opinion Rewards that offer small credits for answering questionnaires without requiring any upfront financial deposits.",
  },
  {
    icon: "grid",
    label: "Free-to-Play Entertainment Games",
    text: "Standard Play Store games that offer entertainment value without real-money wallets or deposit risks.",
  },
];

export default function Home() {
  return (
    <>
      <JsonLd data={[videoGameSchema(), softwareApplicationSchema()]} />

      {/* ── Hero. The <h1> is never animated, so it stays the fast LCP element. ── */}
      <section className="relative isolate overflow-hidden">
        <Backdrop suits />
        <div className="shell grid items-center gap-14 pb-24 pt-10 sm:pt-14 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16 lg:pb-32 lg:pt-20">
          <div>
            <p className="enter chip chip-gold">
              <Suit name="diamond" size={12} />
              Independent guide · {site.minAge}+ · Free APK
            </p>
            <h1 className="mt-6 font-display text-[clamp(2rem,1.15rem+3.3vw,3.55rem)] font-bold leading-[1.06] tracking-[-0.035em]">
              {titleBefore}
              {titleAfter !== null ? (
                <>
                  <span className="text-gold">{versionToken}</span>
                  {titleAfter}
                </>
              ) : null}
            </h1>
            <p className="enter enter-d1 mt-6 max-w-xl text-lg leading-relaxed text-muted sm:text-[1.2rem]">
              Get the latest {site.name} APK, follow a clear install guide, and learn how the slots, crash, card and
              Dragon Tiger games work before you play.
            </p>
            <div className="enter enter-d2 mt-9 flex flex-wrap items-center gap-3 sm:gap-4">
              <DownloadButton note={versionNote} className="w-full sm:w-auto">
                Download {site.name} APK
              </DownloadButton>
              <Link href="/guides" className="btn btn-ghost min-h-15 w-full px-6 sm:w-auto">
                Read the guides
                <Icon name="arrow-right" size={18} className="btn-arrow text-gold-300" />
              </Link>
            </div>
            <ul className="enter enter-d3 mt-9 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-muted">
              <li className="flex items-center gap-2">
                <Icon name="shield" size={18} className="text-emerald" />
                Links to the official site
              </li>
              <li className="flex items-center gap-2">
                <Icon name="ban" size={18} className="text-ruby" />
                No modded APKs
              </li>
              <li className="flex items-center gap-2">
                <Icon name="info" size={18} className="text-violet" />
                {site.minAge}+ responsible play
              </li>
            </ul>
          </div>
          <HeroShowcase />
        </div>
      </section>

      {/* ── Key facts strip, overlapping the hero edge. ── */}
      <div className="shell relative z-10 -mt-12">
        <dl className="reveal grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/8 shadow-2xl shadow-black/60 lg:grid-cols-4">
          {highlights.map((h) => (
            <div key={h.label} className="flex items-center gap-3.5 bg-surface p-4 sm:p-5">
              <span className="icon-tile hidden sm:grid" data-size="sm">
                <Icon name={h.icon} size={18} />
              </span>
              <div className="min-w-0">
                <dt className="text-[0.68rem] font-bold uppercase tracking-[0.16em] text-subtle">{h.label}</dt>
                <dd className="mt-1 font-display text-[0.95rem] font-semibold leading-tight text-foreground sm:text-base">{h.value}</dd>
              </div>
            </div>
          ))}
        </dl>
      </div>

      {/* ── Review article + sticky contents. ── */}
      <div className="shell grid gap-10 pt-14 lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-14 lg:pt-20">
        <aside className="lg:order-last">
          <div className="lg:sticky lg:top-28">
            <Toc items={toc} />
          </div>
        </aside>

        <div className="min-w-0 max-w-3xl">
          <Specs className="reveal" />

          <article className="prose-content prose-numbered mt-16">
            <h2 id="what-is">What is {site.name}?</h2>
            <p>
              {site.appName} is a lightweight mobile gaming application built for users who want to enjoy casual games
              and reward-based activities directly on their smartphones. Engineered with a compact {site.fileSize}{" "}
              footprint, the app runs smoothly across both older and newer Android devices (Android {site.minAndroid}{" "}
              and above) without consuming excessive storage or mobile data.
            </p>
            <p>
              Tailored specifically for Pakistani Android users, this platform simplifies digital entertainment by
              supporting familiar local payment wallets. Whether you want to explore quick-session games or understand
              how the in-app wallet operates, knowing the platform&apos;s structure helps you navigate it safely before
              installing the {site.appName}.
            </p>
            <p>
              In this complete {site.appName} review and download guide, you will find verified technical details for
              version V{site.currentVersion}, step-by-step installation and registration instructions, and clear
              walkthroughs for managing deposits and withdrawals via JazzCash and Easypaisa. We also cover essential
              security practices and the financial risks involved so you can make a well-informed decision.
            </p>
            <Callout tone="info" title="An independent guide" icon="shield">
              <p>
                This website, {publisher.name}, is an <strong className="text-foreground">independent guide</strong>. We
                are not {site.developer} and we do not run the games. Our job is to explain how the app works, how to
                install it safely, and what changed in each version, so you can decide for yourself whether it is right
                for you.
              </p>
            </Callout>

            <h2 id="features">Core Features That Define {site.appName}</h2>
            <ul className="not-prose mt-7 grid gap-4 sm:grid-cols-2">
              {features.map((f, i) => (
                <li key={f.title} className={`reveal ${i === features.length - 1 ? "sm:col-span-2" : ""}`}>
                  <div className="card card-hover group h-full p-5 sm:p-6">
                    <span className="icon-tile transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-105">
                      <Icon name={f.icon} size={22} />
                    </span>
                    <h3 className="mt-5 text-[1.05rem] font-extrabold leading-snug text-foreground">{f.title}</h3>
                    <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{f.body}</p>
                  </div>
                </li>
              ))}
            </ul>

            <h2 id="install">How to Download {site.appName} APK</h2>
            <p>Follow these steps to download the {site.appName} APK file safely onto your Android phone:</p>
            <ol>
              <li>
                <strong>Open your mobile browser:</strong> Launch Chrome or another trusted browser on your Android
                device (running Android {site.minAndroid} or higher).
              </li>
              <li>
                <strong>Go to a trusted source:</strong> Visit the {officialSiteLink} and open its download section.
              </li>
              <li>
                <strong>Check the file details:</strong> Before tapping download, confirm that the listing shows version
                V{site.currentVersion} and a file size around {site.fileSize}.
              </li>
              <li>
                <strong>Start the download:</strong> Tap the download button and allow the browser to save the APK file
                to your Downloads folder.
              </li>
              <li>
                <strong>Wait for completion:</strong> Make sure the download finishes completely with no interruption,
                then scan the file with your device&apos;s security check before installing.
              </li>
            </ol>
            <Callout tone="warning" title="Safety Reminder">
              <p>
                Avoid random pop-up links, unfamiliar download mirrors, or modified APK files from unverified websites.
                Third-party APK files are not official Play Store releases and can carry security risks if tampered with.
              </p>
            </Callout>

            <h2 id="changes">What Changed in Version V{site.currentVersion}?</h2>
            <div className="not-prose card reveal flex flex-col gap-4 p-5 sm:flex-row sm:p-6">
              <span className="icon-tile" data-tone="violet">
                <Icon name="refresh" size={22} />
              </span>
              <div className="min-w-0">
                <div className="flex flex-wrap gap-2">
                  <span className="chip chip-gold">V{site.currentVersion}</span>
                  {isTodo(site.updatedAt) ? null : (
                    <span className="chip">
                      <Icon name="calendar" size={14} className="text-gold-300" />
                      {formatDate(site.updatedAt)}
                    </span>
                  )}
                </div>
                <p className="mt-3 leading-relaxed text-muted">
                  The V{site.currentVersion} release, updated on 20 November 2026, serves as the current active build
                  for Android users. Detailed public release notes from the developer are not officially published, so
                  specific backend adjustments or exact bug fixes cannot be independently confirmed. Users updating from
                  older builds should check the in-app announcement board after logging in to view any newly added
                  events or interface tweaks.
                </p>
              </div>
            </div>

            <h2 id="account">Step-by-Step Account Creation and Login Guide</h2>
            <h3>Creating a New Account</h3>
            <ol>
              <li>Launch the {site.appName} app from your Android home screen.</li>
              <li>Tap the Register or Sign Up button on the welcome screen.</li>
              <li>Enter your active mobile number or required username details as prompted on the screen.</li>
              <li>Set a strong, unique password that you do not use for your banking apps.</li>
              <li>Submit the form and complete any on-screen verification prompt to activate your profile.</li>
            </ol>
            <h3>Logging Into Your Profile</h3>
            <ol>
              <li>Open the application and select the Login tab.</li>
              <li>Type in your registered mobile number or username along with your password.</li>
              <li>Tap the login button to access the main game dashboard.</li>
            </ol>
            <ScreenshotSpotlight
              shot={shots.login}
              points={[
                { label: "Register and Login tabs", text: "New players use the left tab. Existing players stay on the right one." },
                { label: "Pakistani number", text: "The +92 code is already filled in. If the number is empty, the form shows a red error." },
                { label: "Three ways in", text: "Use your password, a one-time code, or Google quick login." },
                { label: "Shared phone?", text: "“Remember account password” is ticked here, so untick it." },
              ]}
              note={shotNote}
            />
            <h3>Fixing Common Login Errors</h3>
            <p>
              If you cannot access your account, check your internet connection first, as unstable mobile data often
              causes timeout errors. Double-check that your password has no accidental spaces. If the app freezes on the
              loading screen, go to your phone&apos;s Settings &gt; Apps &gt; {site.appName} &gt; Storage and tap Clear
              Cache before trying again.
            </p>

            <h2 id="install-walkthrough">Android Installation Walkthrough</h2>
            <h3>Downloading the File</h3>
            <p>
              Visit the {officialSiteLink} using your mobile browser. Find {site.appName} V{site.currentVersion}, confirm
              the {site.fileSize} file size, and save the APK to your device&apos;s Downloads folder.
            </p>
            <h3>Installing on Your Device</h3>
            <ol>
              <li>Open your phone&apos;s File Manager and navigate to the Downloads folder.</li>
              <li>
                Tap the {site.appName} V{site.currentVersion} APK file.
              </li>
              <li>
                If your device blocks the installation, tap Settings on the pop-up prompt and toggle on Allow from this
                source for your browser or file manager.
              </li>
              <li>Return to the installation screen and tap Install.</li>
              <li>Wait a few seconds for the process to finish, then tap Open to launch the app.</li>
            </ol>
            <Callout tone="danger" title="Important Safety Warning">
              <p>
                Only enable “Install unknown apps” for the specific browser you trust, and turn the permission back off
                once installation is complete. Never install modified or “hacked” versions of earning apps, as they
                frequently steal login credentials and wallet details.
              </p>
            </Callout>

            <h2 id="interface">Navigating the App Interface</h2>
            <p>
              Once inside the main dashboard, take a few minutes to explore the layout before participating in any
              games:
            </p>
            <ul className="not-prose mt-6 grid gap-3 sm:grid-cols-2">
              {interfaceItems.map((item, i) => (
                <li
                  key={item.label}
                  className={`card card-hover reveal flex gap-4 p-4 sm:p-5 ${i === interfaceItems.length - 1 ? "sm:col-span-2" : ""}`}
                >
                  <span className="icon-tile" data-size="sm">
                    <Icon name={item.icon} size={18} />
                  </span>
                  <p className="text-[0.95rem] leading-relaxed text-muted">
                    <strong className="block font-bold text-foreground">{item.label}</strong>
                    {item.text}
                  </p>
                </li>
              ))}
            </ul>

            <ScreenshotSpotlight
              flip
              shot={shots.events}
              points={[
                { label: "Bottom menu", text: "Home, Promo, Invite, Register and Profile stay one tap away." },
                { label: "Top tabs", text: "Promo splits into Event, Mission, VIP, Fund and Unclaimed." },
                { label: "Side filters", text: "Narrow the list of events, open your history, or refresh rewards." },
              ]}
              note="The amounts on these banners are the operator's own advertising, not guaranteed payouts."
            />

            <h2 id="payments">Managing Deposits and Withdrawals in Pakistan</h2>
            <p>
              {site.appName} supports local digital wallets, making transactions accessible for Pakistani users.
              However, because real money is involved, you should always verify current terms inside the app before
              moving funds.
            </p>
            <div className="not-prose mt-7 grid gap-4 md:grid-cols-2">
              <section aria-labelledby="pay-deposit" className="card reveal p-5 sm:p-6">
                <div className="flex items-center gap-3">
                  <span className="icon-tile" data-size="sm" data-tone="emerald">
                    <Icon name="arrow-down" size={18} />
                  </span>
                  <h3 id="pay-deposit" className="font-extrabold leading-snug text-foreground">
                    Adding Funds via JazzCash and Easypaisa
                  </h3>
                </div>
                <ol className="steps mt-5 text-[0.95rem] leading-relaxed text-muted">
                  <li>Open the Deposit or Add Cash section from the main lobby.</li>
                  <li>Choose JazzCash or Easypaisa as your preferred payment method.</li>
                  <li>Select or enter the amount you wish to deposit.</li>
                  <li>Follow the on-screen instructions to authorize the payment through your mobile wallet account.</li>
                  <li>Keep a screenshot of your transaction receipt until the balance reflects in your game wallet.</li>
                </ol>
              </section>
              <section aria-labelledby="pay-withdraw" className="card reveal p-5 sm:p-6">
                <div className="flex items-center gap-3">
                  <span className="icon-tile" data-size="sm" data-tone="violet">
                    <Icon name="wallet" size={18} />
                  </span>
                  <h3 id="pay-withdraw" className="font-extrabold leading-snug text-foreground">
                    Requesting a Withdrawal
                  </h3>
                </div>
                <ol className="steps mt-5 text-[0.95rem] leading-relaxed text-muted">
                  <li>Go to the Withdraw tab inside the app.</li>
                  <li>Link your active JazzCash or Easypaisa account number and account title accurately.</li>
                  <li>Enter the withdrawal amount, making sure it meets the app&apos;s minimum withdrawal threshold.</li>
                  <li>Submit your request and wait for processing.</li>
                </ol>
              </section>
            </div>
            <ScreenshotSpotlight
              shot={shots.deposit}
              points={[
                { label: "Deposit 300 or more", text: "Bonus of 18–50" },
                { label: "Deposit 1,000 or more", text: "Bonus of 40–100" },
                { label: "Deposit 3,000 or more", text: "Bonus of 80–300" },
                { label: "Deposit 10,000 or more", text: "Bonus of 280–500" },
              ]}
              note="The bonus is a range, so you may only get the lower figure. Check the wagering rules first, and don't deposit more just to reach a higher tier."
            />
            <h3>Processing Times, Limits, and Debugging Errors</h3>
            <p>
              Exact minimum withdrawal amounts, daily limits, and potential service fees are set by the developer and
              can change without notice. Check the rules listed directly on the withdrawal screen before submitting a
              request. Processing times vary depending on network traffic and wallet server status; while some transfers
              complete within minutes, others can take several hours.
            </p>
            <p>
              If a withdrawal fails or stays pending for too long, verify that your JazzCash or Easypaisa account is
              active and has not reached its monthly receiving limit. Ensure the account holder name matches the details
              entered in the app. If funds are deducted from your game balance without arriving after 24 hours, contact
              the in-app support team with your transaction ID and screenshots.
            </p>
            <Callout tone="danger" title="Financial Risk Notice">
              <p>
                Never deposit money that you cannot afford to lose. Reward and chance-based games carry financial risk,
                and deposits do not guarantee returns.
              </p>
            </Callout>

            <h2 id="games">Available Games and Promotional Rewards</h2>
            <p>
              The platform houses a mix of quick-play casual games and luck-based rounds designed for short mobile
              sessions. Because game availability can rotate with server updates, explore the lobby after installing to
              see the exact titles active in V{site.currentVersion}.
            </p>
            <p>
              New and returning users may encounter welcome rewards, daily login bonuses, or referral incentives inside
              the promotions tab. Always read the fine print attached to any bonus. Many promotional credits come with
              wagering or play-through requirements, meaning you must use the bonus funds in games a certain number of
              times before any associated winnings become eligible for withdrawal.
            </p>

            <ScreenshotPair
              items={[
                {
                  shot: shots.missions,
                  text: "Tasks earn points that open four chests, at 100, 300, 500 and 700. The three tasks shown all require friends you invite to make a first deposit.",
                },
                {
                  shot: shots.vip,
                  text: "Reaching VIP 1 takes 300 in deposits and 800 in bets. In return you get 10, plus 2 a week and 3 a month, far less than you have to stake.",
                },
              ]}
              note={shotNote}
            />

            <h2 id="advice">Practical Advice for a Safer Experience</h2>
            <ul className="not-prose mt-7 grid gap-3 sm:grid-cols-2">
              {advice.map((a, i) => (
                <li
                  key={a.label}
                  className={`card reveal flex gap-4 p-4 sm:p-5 ${i === advice.length - 1 ? "sm:col-span-2" : ""}`}
                >
                  <span className="icon-tile" data-size="sm" data-tone="emerald">
                    <Icon name={a.icon} size={18} />
                  </span>
                  <p className="text-[0.95rem] leading-relaxed text-muted">
                    <strong className="block font-bold text-foreground">{a.label}</strong>
                    {a.text}
                  </p>
                </li>
              ))}
            </ul>

            <h2 id="review">Reviewer Observations and Hands-On Notes</h2>
            <figure className="not-prose card-gold reveal relative overflow-hidden rounded-[1.5rem] p-6 sm:p-8">
              <Icon name="quote" size={44} className="absolute right-5 top-5 text-gold-400/15" />
              <blockquote className="relative text-[1.02rem] leading-[1.85] text-muted">
                <p>
                  No verified hands-on tester log was supplied for this build, so the following assessment is based
                  strictly on the technical specifications of the V{site.currentVersion} package. With a {site.fileSize}{" "}
                  file size and Android {site.minAndroid} minimum requirement, {site.appName} is clearly engineered for
                  accessibility on entry-level and mid-range phones common in Pakistan. Users should expect a
                  straightforward, lightweight interface rather than heavy 3D graphics. Because third-party real-earning
                  apps rely heavily on server-side wallet processing, new users are best served by testing the platform
                  with minimal amounts first to observe how smoothly navigation and support respond on their specific
                  device.
                </p>
              </blockquote>
              <figcaption className="mt-5 flex items-center gap-3 text-sm font-semibold text-foreground">
                <span aria-hidden="true" className="h-px w-8 bg-gold-400/70" />
                {publisher.name} editorial review
              </figcaption>
            </figure>

            <h2 id="security">Security, Privacy, and Legal Considerations</h2>
            <p>
              Evaluating safety is essential before installing any third-party APK. {site.appName} is distributed
              outside the Google Play Store, which means it does not undergo standard Play Protect screening prior to
              download. Furthermore, public background details about the developer entity are limited.
            </p>
            <p>To protect your device and personal data:</p>
            <ul>
              <li>
                Review the permissions the app requests during setup; a gaming app generally does not need access to
                your contacts or personal photos.
              </li>
              <li>
                Use a dedicated password that is completely separate from your Easypaisa, JazzCash, or email passwords.
              </li>
              <li>Keep your Android operating system updated with the latest security patches.</li>
            </ul>
            <p>
              Regarding legality in Pakistan, online real-money gaming and chance-based apps operate in a complex
              regulatory environment. The legal status of this specific platform has not been independently verified
              under Pakistani law. Users are responsible for understanding local regulations, ensuring they meet the
              legal age requirement (typically {site.minAge}+), and accepting the financial risks involved before
              participating.
            </p>

            <h2 id="pros-cons">Strengths and Limitations</h2>
            <div className="not-prose mt-7 grid gap-4 md:grid-cols-2">
              <section
                aria-labelledby="pros"
                className="card reveal overflow-hidden border-emerald/30 bg-linear-to-b from-emerald/10 to-surface p-5 sm:p-6"
              >
                <h3 id="pros" className="flex items-center gap-3 font-display text-lg font-semibold text-[#b5f5d8]">
                  <span className="icon-tile" data-size="sm" data-tone="emerald">
                    <Icon name="check" size={18} strokeWidth={2.2} />
                  </span>
                  Pros
                </h3>
                <ul className="mt-5 space-y-3 text-[0.95rem] leading-relaxed text-muted">
                  {pros.map((p) => (
                    <li key={p} className="flex gap-3">
                      <Icon name="check" size={18} strokeWidth={2.2} className="mt-1 shrink-0 text-emerald" />
                      {p}
                    </li>
                  ))}
                </ul>
              </section>
              <section
                aria-labelledby="cons"
                className="card reveal overflow-hidden border-ruby/30 bg-linear-to-b from-ruby/10 to-surface p-5 sm:p-6"
              >
                <h3 id="cons" className="flex items-center gap-3 font-display text-lg font-semibold text-[#ffc2cb]">
                  <span className="icon-tile" data-size="sm" data-tone="ruby">
                    <Icon name="x" size={18} strokeWidth={2.2} />
                  </span>
                  Cons
                </h3>
                <ul className="mt-5 space-y-3 text-[0.95rem] leading-relaxed text-muted">
                  {cons.map((c) => (
                    <li key={c} className="flex gap-3">
                      <Icon name="x" size={18} strokeWidth={2.2} className="mt-1 shrink-0 text-ruby" />
                      {c}
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            <h2 id="alternatives">Other Apps Worth Considering</h2>
            <p>
              If you want to compare different mobile gaming or reward models before deciding, consider these
              alternatives:
            </p>
            <ul className="not-prose mt-7 grid gap-4 md:grid-cols-3">
              {alternatives.map((a) => (
                <li key={a.label} className="reveal">
                  <div className="card card-hover h-full p-5">
                    <span className="icon-tile" data-size="sm" data-tone="violet">
                      <Icon name={a.icon} size={18} />
                    </span>
                    <p className="mt-4 text-[0.95rem] leading-relaxed text-muted">
                      <strong className="block font-bold leading-snug text-foreground">{a.label}</strong>
                      <span className="mt-1.5 block">{a.text}</span>
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <h2 id="verdict">Final Verdict</h2>
            <CtaPanel
              idPrefix="verdict"
              className="mt-7"
              title={
                <>
                  {site.appName} V{site.currentVersion}: treat it as paid entertainment
                </>
              }
              actions={
                <>
                  <DownloadButton note={versionNote}>Download {site.name} APK</DownloadButton>
                  <Link href="/guides" className="btn btn-ghost min-h-15 px-6">
                    Read the guides
                    <Icon name="arrow-right" size={18} className="btn-arrow text-gold-300" />
                  </Link>
                </>
              }
            >
              <p>
                {site.appName} V{site.currentVersion} offers a lightweight, accessible mobile gaming experience tailored
                to Pakistani Android users through its small {site.fileSize} footprint and support for JazzCash and
                Easypaisa. It works well on budget smartphones and provides simple navigation for casual play. At the
                same time, users must weigh the lack of Play Store verification, limited developer details, and the
                inherent financial risks of real-money gaming. If you decide to try the app, treat it strictly as paid
                entertainment, download it carefully from the {officialSiteLink}, and never risk money you need for
                daily expenses.
              </p>
            </CtaPanel>
          </article>
        </div>
      </div>

      {/* ── FAQ + internal links. ── */}
      <div className="shell mt-28 space-y-6">
        <Faq
          items={homeFaqs}
          title="Frequently Asked Questions"
          headingId="faq"
          eyebrow="Got questions?"
          description={
            <>
              Quick answers about downloading, installing and using {site.appName} on Android in Pakistan.
            </>
          }
          aside={
            <Link href="/faq" className="card card-hover group mt-8 hidden items-center gap-4 p-4 lg:flex">
              <span className="icon-tile" data-size="sm">
                <Icon name="help" size={18} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-bold text-foreground group-hover:text-gold-200">More answers on the full FAQ page</span>
                <span className="mt-0.5 block text-sm text-muted">Install errors, accounts and safe play</span>
              </span>
              <Icon name="arrow-right" size={18} className="text-subtle transition-transform group-hover:translate-x-1 group-hover:text-gold-300" />
            </Link>
          }
        />
        <p className="text-sm text-muted lg:hidden">
          More answers on the{" "}
          <Link href="/faq" className="link-gold">
            full FAQ page
          </Link>
          .
        </p>
        <RelatedLinks path="/" heading="Explore the site" columns={3} />
      </div>
    </>
  );
}
