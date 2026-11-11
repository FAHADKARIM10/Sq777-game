import { HubPage } from "@/components/content/HubPage";
import { buildMetadata } from "@/lib/seo";
import { site } from "@/lib/site.config";

export const metadata = buildMetadata({
  title: `${site.name} Guides`,
  description: `Step-by-step ${site.name} guides: installing and updating the APK, fixing install errors, and understanding how the games work before you play.`,
  path: "/guides",
});

export default function GuidesHub() {
  return <HubPage collection="guides" lead="Practical how-to guides for installing, updating and understanding the app." />;
}
