import type { QA } from "@/lib/schema";
import { publisher, site } from "@/lib/site.config";

/**
 * FAQ data shared by the visible accordion and FAQPage JSON-LD.
 * Answers must be plain, verifiable statements with NO {{TODO}} markers:
 * the schema cleaner drops TODO strings, which would leave invalid nodes.
 */
export const homeFaqs: QA[] = [
  {
    question: `Is ${site.name} free to download?`,
    answer: `Yes. The ${site.name} APK is free to download and install. Some games inside the app use real money, so only deposit what you can afford to lose.`,
  },
  {
    question: `Is ${site.name} available on the Google Play Store?`,
    answer: `${site.name} is distributed as an APK file for Android, so you install it directly instead of through the Play Store. Our download page explains each step.`,
  },
  {
    question: `Is ${publisher.name} the official ${site.name} website?`,
    answer: `No. ${publisher.name} is an independent guide and download site. It is not owned by or affiliated with ${site.developer}.`,
  },
  {
    question: `Can I play ${site.name} on iPhone or PC?`,
    answer: `The app is built for Android phones and tablets. iPhone and iPad cannot install APK files, and on a PC you would need a third-party Android emulator.`,
  },
  {
    question: "Why does my phone warn me when I install the APK?",
    answer:
      "Android shows a warning for any app installed outside the Play Store. It is a standard prompt, not proof the file is harmful, but you should only install APKs from a source you trust.",
  },
  {
    question: `How old do I have to be to play ${site.name}?`,
    answer: `You must be at least ${site.minAge} years old. Real-money games are for adults only, and you should check that online gaming is legal where you live.`,
  },
  {
    question: `How do I update ${site.name}?`,
    answer: `Download the newest APK and install it over the existing app. Your account stays the same because it is stored on the game's servers, not in the APK.`,
  },
];

/** Install troubleshooting, shown on /download and /faq. */
export const downloadFaqs: QA[] = [
  {
    question: "Why do I see “App not installed”?",
    answer:
      "Usually the download was incomplete, your phone is low on storage, or an older copy signed differently is already installed. Free up space, download the file again, and if it still fails, uninstall the old version first.",
  },
  {
    question: "What does “There was a problem parsing the package” mean?",
    answer:
      "The APK file is damaged or your Android version is too old for it. Re-download the file over a stable connection and check the minimum Android version listed on the download page.",
  },
  {
    question: "Google Play Protect blocked the install. What should I do?",
    answer:
      "Play Protect flags many apps that are not in the Play Store. Only continue if you downloaded the file from a source you trust and its details match the ones listed on our download page.",
  },
  {
    question: "Can I install an older version?",
    answer:
      "Yes. Every archived version has its own page with its release date and changes. Android will not install an older version over a newer one, so uninstall the current app first.",
  },
];

/** Account and gameplay questions for /faq. */
export const generalFaqs: QA[] = [
  {
    question: `Do I need an internet connection to play ${site.name}?`,
    answer: "Yes. Games, balances and results are handled online, so you need a stable mobile data or Wi-Fi connection.",
  },
  {
    question: "Can I use the same account on two phones?",
    answer:
      "Your account is tied to your login rather than to one device, so you can sign in on a new phone. For security, sign out of devices you no longer use.",
  },
  {
    question: "Someone asked for my verification code. Is that normal?",
    answer:
      "No. Never share one-time codes or your password with anyone, including people who claim to be support staff. Genuine support will never ask for them.",
  },
  {
    question: "How can I control how much I play?",
    answer:
      "Decide on a budget and a time limit before every session, never chase losses, and take regular breaks. If gaming stops being fun, stop playing and talk to someone you trust.",
  },
];
