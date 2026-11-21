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
import { latestVersion } from "@/lib/versions";

const officialUrl = latestVersion?.downloadUrl ?? "/download";
const officialSiteLink = (
  <a href={officialUrl} rel="noopener noreferrer nofollow">
    official {site.appName} website
  </a>
);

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

          <h2 id="install">How to Download {site.appName} APK</h2>
          <p>Follow these steps to download the {site.appName} APK file safely onto your Android phone:</p>
          <ol>
            <li>
              <strong>Open your mobile browser:</strong> Launch Chrome or another trusted browser on your Android device
              (running Android {site.minAndroid} or higher).
            </li>
            <li>
              <strong>Go to a trusted source:</strong> Visit the {officialSiteLink} and open its download section.
            </li>
            <li>
              <strong>Check the file details:</strong> Before tapping download, confirm that the listing shows version
              V{site.currentVersion} and a file size around {site.fileSize}.
            </li>
            <li>
              <strong>Start the download:</strong> Tap the download button and allow the browser to save the APK file to
              your Downloads folder.
            </li>
            <li>
              <strong>Wait for completion:</strong> Make sure the download finishes completely with no interruption, then
              scan the file with your device&apos;s security check before installing.
            </li>
          </ol>
          <p>
            <strong>Safety Reminder:</strong> Avoid random pop-up links, unfamiliar download mirrors, or modified APK
            files from unverified websites. Third-party APK files are not official Play Store releases and can carry
            security risks if tampered with.
          </p>

          <h2 id="changes">What Changed in Version V{site.currentVersion}?</h2>
          <p>
            The V{site.currentVersion} release, updated on 20 November 2026, serves as the current active build for
            Android users. Detailed public release notes from the developer are not officially published, so specific
            backend adjustments or exact bug fixes cannot be independently confirmed. Users updating from older builds
            should check the in-app announcement board after logging in to view any newly added events or interface
            tweaks.
          </p>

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
            Visit the {officialSiteLink} using your mobile browser. Find {site.appName} V{site.currentVersion}, confirm the {site.fileSize} file size, and save the APK to your device&apos;s
            Downloads folder.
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
          <p>
            <strong>Important Safety Warning:</strong> Only enable “Install unknown apps” for the specific browser you
            trust, and turn the permission back off once installation is complete. Never install modified or “hacked”
            versions of earning apps, as they frequently steal login credentials and wallet details.
          </p>

          <h2 id="interface">Navigating the App Interface</h2>
          <p>
            Once inside the main dashboard, take a few minutes to explore the layout before participating in any games:
          </p>
          <ul>
            <li>
              <strong>Home Lobby:</strong> Displays the available game tiles and active promotional banners.
            </li>
            <li>
              <strong>Wallet / Shop:</strong> Shows your current playable balance and provides buttons for adding or
              withdrawing funds.
            </li>
            <li>
              <strong>Profile / Settings:</strong> Lets you update your password, review your transaction history, and
              adjust sound or notification preferences.
            </li>
            <li>
              <strong>Rewards / Events:</strong> Lists daily check-in bonuses or active tasks if currently offered by the
              platform.
            </li>
            <li>
              <strong>Customer Support:</strong> Provides a direct link or chat option to contact support staff if a
              transaction is delayed.
            </li>
          </ul>

          <h2 id="payments">Managing Deposits and Withdrawals in Pakistan</h2>
          <p>
            {site.appName} supports local digital wallets, making transactions accessible for Pakistani users. However,
            because real money is involved, you should always verify current terms inside the app before moving funds.
          </p>
          <h3>Adding Funds via JazzCash and Easypaisa</h3>
          <ol>
            <li>Open the Deposit or Add Cash section from the main lobby.</li>
            <li>Choose JazzCash or Easypaisa as your preferred payment method.</li>
            <li>Select or enter the amount you wish to deposit.</li>
            <li>Follow the on-screen instructions to authorize the payment through your mobile wallet account.</li>
            <li>Keep a screenshot of your transaction receipt until the balance reflects in your game wallet.</li>
          </ol>
          <h3>Requesting a Withdrawal</h3>
          <ol>
            <li>Go to the Withdraw tab inside the app.</li>
            <li>Link your active JazzCash or Easypaisa account number and account title accurately.</li>
            <li>Enter the withdrawal amount, making sure it meets the app&apos;s minimum withdrawal threshold.</li>
            <li>Submit your request and wait for processing.</li>
          </ol>
          <h3>Processing Times, Limits, and Debugging Errors</h3>
          <p>
            Exact minimum withdrawal amounts, daily limits, and potential service fees are set by the developer and can
            change without notice. Check the rules listed directly on the withdrawal screen before submitting a request.
            Processing times vary depending on network traffic and wallet server status; while some transfers complete
            within minutes, others can take several hours.
          </p>
          <p>
            If a withdrawal fails or stays pending for too long, verify that your JazzCash or Easypaisa account is active
            and has not reached its monthly receiving limit. Ensure the account holder name matches the details entered
            in the app. If funds are deducted from your game balance without arriving after 24 hours, contact the in-app
            support team with your transaction ID and screenshots.
          </p>
          <p>
            <strong>Financial Risk Notice:</strong> Never deposit money that you cannot afford to lose. Reward and
            chance-based games carry financial risk, and deposits do not guarantee returns.
          </p>

          <h2 id="games">Available Games and Promotional Rewards</h2>
          <p>
            The platform houses a mix of quick-play casual games and luck-based rounds designed for short mobile
            sessions. Because game availability can rotate with server updates, explore the lobby after installing to
            see the exact titles active in V{site.currentVersion}.
          </p>
          <p>
            New and returning users may encounter welcome rewards, daily login bonuses, or referral incentives inside the
            promotions tab. Always read the fine print attached to any bonus. Many promotional credits come with wagering
            or play-through requirements, meaning you must use the bonus funds in games a certain number of times before
            any associated winnings become eligible for withdrawal.
          </p>

          <h2 id="advice">Practical Advice for a Safer Experience</h2>
          <ul>
            <li>
              <strong>Set a Strict Budget:</strong> Decide on a maximum entertainment spend before opening the app, and
              never deposit extra money to chase losses.
            </li>
            <li>
              <strong>Verify Wallet Details Twice:</strong> A single wrong digit in your JazzCash or Easypaisa number can
              send funds to the wrong recipient.
            </li>
            <li>
              <strong>Protect Your Credentials:</strong> Never share your app password, mobile wallet PIN, or SMS
              verification codes with anyone claiming to be an admin or support agent.
            </li>
            <li>
              <strong>Keep Records:</strong> Take screenshots of every deposit confirmation and withdrawal request until
              the transaction settles.
            </li>
            <li>
              <strong>Stick to Clean Builds:</strong> Only update the app through reliable sources rather than random
              links shared in social media groups.
            </li>
          </ul>

          <h2 id="review">Reviewer Observations and Hands-On Notes</h2>
          <p>
            No verified hands-on tester log was supplied for this build, so the following assessment is based strictly
            on the technical specifications of the V{site.currentVersion} package. With a {site.fileSize} file size and
            Android {site.minAndroid} minimum requirement, {site.appName} is clearly engineered for accessibility on
            entry-level and mid-range phones common in Pakistan. Users should expect a straightforward, lightweight
            interface rather than heavy 3D graphics. Because third-party real-earning apps rely heavily on server-side
            wallet processing, new users are best served by testing the platform with minimal amounts first to observe
            how smoothly navigation and support respond on their specific device.
          </p>

          <h2 id="security">Security, Privacy, and Legal Considerations</h2>
          <p>
            Evaluating safety is essential before installing any third-party APK. {site.appName} is distributed outside
            the Google Play Store, which means it does not undergo standard Play Protect screening prior to download.
            Furthermore, public background details about the developer entity are limited.
          </p>
          <p>To protect your device and personal data:</p>
          <ul>
            <li>
              Review the permissions the app requests during setup; a gaming app generally does not need access to your
              contacts or personal photos.
            </li>
            <li>
              Use a dedicated password that is completely separate from your Easypaisa, JazzCash, or email passwords.
            </li>
            <li>Keep your Android operating system updated with the latest security patches.</li>
          </ul>
          <p>
            Regarding legality in Pakistan, online real-money gaming and chance-based apps operate in a complex
            regulatory environment. The legal status of this specific platform has not been independently verified under
            Pakistani law. Users are responsible for understanding local regulations, ensuring they meet the legal age
            requirement (typically {site.minAge}+), and accepting the financial risks involved before participating.
          </p>

          <h2 id="pros-cons">Strengths and Limitations</h2>
          <h3>Pros</h3>
          <ul>
            <li>Compact {site.fileSize} size downloads fast and saves phone storage.</li>
            <li>Compatible with older devices running Android {site.minAndroid} and above.</li>
            <li>Supports convenient local payment options via JazzCash and Easypaisa.</li>
            <li>Simple registration and easy-to-navigate mobile interface.</li>
          </ul>
          <h3>Cons</h3>
          <ul>
            <li>Not available on the Google Play Store, requiring manual APK installation.</li>
            <li>No verified public changelog for the V{site.currentVersion} update.</li>
            <li>Financial risk is involved, with no guarantee of profit or steady returns.</li>
            <li>Limited public transparency regarding the developer team.</li>
          </ul>

          <h2 id="alternatives">Other Apps Worth Considering</h2>
          <p>
            If you want to compare different mobile gaming or reward models before deciding, consider these
            alternatives:
          </p>
          <ul>
            <li>
              <strong>Skill-Based Casual Gaming Apps:</strong> Platforms that focus purely on tournaments for games like
              Ludo or chess, where outcomes rely more on player strategy than pure chance.
            </li>
            <li>
              <strong>Survey and Micro-Task Apps:</strong> Applications such as Google Opinion Rewards that offer small
              credits for answering questionnaires without requiring any upfront financial deposits.
            </li>
            <li>
              <strong>Free-to-Play Entertainment Games:</strong> Standard Play Store games that offer entertainment value
              without real-money wallets or deposit risks.
            </li>
          </ul>

          <h2 id="verdict">Final Verdict</h2>
          <p>
            {site.appName} V{site.currentVersion} offers a lightweight, accessible mobile gaming experience tailored to
            Pakistani Android users through its small {site.fileSize} footprint and support for JazzCash and Easypaisa.
            It works well on budget smartphones and provides simple navigation for casual play. At the same time, users
            must weigh the lack of Play Store verification, limited developer details, and the inherent financial risks
            of real-money gaming. If you decide to try the app, treat it strictly as paid entertainment, download it
            carefully from the {officialSiteLink}, and never risk money you need for daily expenses.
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
          <Faq items={homeFaqs} title="Frequently Asked Questions" headingId="faq" />
          <p className="mt-4 text-sm text-muted">
            More answers on the <Link href="/faq" className="text-accent underline">full FAQ page</Link>.
          </p>
          <RelatedLinks path="/" heading="Explore the site" />
        </div>
      </div>
    </>
  );
}
