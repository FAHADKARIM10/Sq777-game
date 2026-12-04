import { Faq } from "@/components/Faq";
import { PageIntro } from "@/components/PageIntro";
import { RelatedLinks } from "@/components/RelatedLinks";
import { JsonLd } from "@/components/seo/JsonLd";
import { downloadFaqs, generalFaqs, homeFaqs, moreFaqs } from "@/lib/faqs";
import { Icon, type IconName } from "@/components/ui/Icon";
import { faqSchema, type QA } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { site } from "@/lib/site.config";

const PATH = "/faq";

export const metadata = buildMetadata({
  title: `${site.name} FAQ – Download, Install & Account Questions`,
  description: `Answers to common ${site.name} questions: downloading and installing the APK, fixing install errors, accounts, security and playing responsibly.`,
  path: PATH,
});

const groups: { id: string; title: string; icon: IconName; items: QA[] }[] = [
  { id: "about", title: "About the app", icon: "info", items: [...homeFaqs, ...moreFaqs] },
  { id: "install-problems", title: "Download and install problems", icon: "download", items: downloadFaqs },
  { id: "account", title: "Account and safe play", icon: "shield", items: generalFaqs },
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
      >
        <nav aria-label="FAQ topics" className="mt-8">
          <ul className="flex flex-wrap gap-2">
            {groups.map((g) => (
              <li key={g.id}>
                <a
                  href={`#${g.id}`}
                  className="chip min-h-10 px-4! text-sm! transition-colors hover:text-gold-200 hover:shadow-[inset_0_0_0_1px_rgb(238_188_79/0.55)]"
                >
                  <Icon name={g.icon} size={15} className="text-gold-300" />
                  {g.title}
                  <span className="text-subtle">{g.items.length}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </PageIntro>
      <div className="shell py-14">
        <div className="max-w-3xl space-y-16">
          {groups.map((g) => (
            <Faq key={g.id} items={g.items} title={g.title} headingId={g.id} schema={false} />
          ))}
          <RelatedLinks path={PATH} />
        </div>
      </div>
    </>
  );
}
