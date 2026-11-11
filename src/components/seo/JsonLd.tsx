import type { JsonLdObject } from "@/lib/schema";

/**
 * Server-rendered JSON-LD. `<` is escaped so content strings can never
 * close the <script> tag early.
 */
export function JsonLd({ data }: { data: JsonLdObject | JsonLdObject[] }) {
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
