import { buildMetadata } from "@/lib/seo";
import { homeTitle, site } from "@/lib/site.config";

// Placeholder: the full homepage is built in Phase 3.
export const metadata = buildMetadata({
  title: homeTitle,
  absoluteTitle: true,
  description: site.description,
  path: "/",
});

export default function Home() {
  return (
    <main id="main" className="mx-auto w-full max-w-3xl flex-1 px-4 py-16">
      <h1 className="text-4xl font-bold">{site.name} APK for Android</h1>
      <p className="mt-4 text-muted">{site.tagline}</p>
    </main>
  );
}
