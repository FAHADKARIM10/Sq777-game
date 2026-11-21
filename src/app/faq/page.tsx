import { Faq } from "@/components/Faq";
import { PageIntro } from "@/components/PageIntro";
import { RelatedLinks } from "@/components/RelatedLinks";
import { JsonLd } from "@/components/seo/JsonLd";
import { downloadFaqs, generalFaqs, homeFaqs, moreFaqs } from "@/lib/faqs";
import { faqSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { site } from "@/lib/site.config";

const PATH = "/faq";

export const metadata = buildMetadata({
  title: `${site.name} FAQ – Download, Install & Account Questions`,
  description: `Answers to common ${site.name} questions: downloading and installing the APK, fixing install errors, accounts, security and playing responsibly.`,
  path: PATH,
});

const groups = [
  { id: "about", title: "About the app", items: [...homeFaqs, ...moreFaqs] },
  { id: "install-problems", title: "Download and install problems", items: downloadFaqs },
  { id: "account", title: "Account and safe play", items: generalFaqs },
];

export default function FaqPage() {
  return (
    <>
      {/* One FAQPage node for the whole page, built from the same data as the accordions. */}
      <JsonLd data={faqSchema(groups.flatMap((g) => g.items))} />
      <PageIntro
        crumbs={[{ name: "FAQ", path: PATH }]}
        title={`${site.name} FAQ`}
        lead="Quick answers about the app, installing the APK, and keeping your account safe."
      />
      <div className="mx-auto max-w-3xl space-y-12 px-4 py-12">
        {groups.map((g) => (
          <Faq key={g.id} items={g.items} title={g.title} headingId={g.id} schema={false} />
        ))}
        <RelatedLinks path={PATH} />
      </div>
    </>
  );
}
