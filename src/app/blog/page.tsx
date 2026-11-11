import { HubPage } from "@/components/content/HubPage";
import { buildMetadata } from "@/lib/seo";
import { site } from "@/lib/site.config";

export const metadata = buildMetadata({
  title: `${site.name} Blog`,
  description: `News and explainers about ${site.name}: what changed in new releases, safety and account tips, and practical advice on playing responsibly.`,
  path: "/blog",
});

export default function BlogHub() {
  return <HubPage collection="blog" lead="Release notes, explainers and tips." />;
}
