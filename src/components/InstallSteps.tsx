import { site } from "@/lib/site.config";

/** Numbered Android sideload instructions, shared by /download and version pages. */
export function InstallSteps({ headingId = "install" }: { headingId?: string }) {
  return (
    <section aria-labelledby={headingId} className="prose-content">
      <h2 id={headingId}>How to install the {site.name} APK</h2>
      <ol>
        <li>
          <strong>Download the APK.</strong> Tap the download button on this page using your Android phone’s browser.
          If Chrome warns that the file may be harmful, choose <em>Download anyway</em>. This warning appears for every
          APK downloaded outside the Play Store.
        </li>
        <li>
          <strong>Allow installs from your browser.</strong> Open <em>Settings → Apps → Special app access → Install
          unknown apps</em>, choose the browser you used, and switch on <em>Allow from this source</em>. The exact menu
          names vary a little between phone brands.
        </li>
        <li>
          <strong>Open the file.</strong> Tap the finished download in your notification shade, or open the{" "}
          <em>Files</em> app and look in <em>Downloads</em>.
        </li>
        <li>
          <strong>Install.</strong> Tap <em>Install</em> and wait a few seconds. If Google Play Protect asks to scan
          the app, let it.
        </li>
        <li>
          <strong>Open {site.name}.</strong> Launch the app from your home screen or app drawer and sign in or create
          an account.
        </li>
        <li>
          <strong>Lock things down again.</strong> Go back to <em>Install unknown apps</em> and switch the permission
          off for your browser.
        </li>
      </ol>
      <p>
        <strong>Updating?</strong> Install the new APK over the old one. Do not uninstall first, and your login will
        stay in place.
      </p>
    </section>
  );
}
