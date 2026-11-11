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
